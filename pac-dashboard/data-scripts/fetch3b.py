import csv,json,os,time,urllib.request,urllib.parse,threading,collections
from concurrent.futures import ThreadPoolExecutor
K=os.environ['FEC_API_KEY']; lk=threading.Lock(); st=[]
def throttle():
    while True:
        with lk:
            n=time.time()
            while st and n-st[0]>60: st.pop(0)
            if len(st)<60: st.append(n); return
        time.sleep(.3)
def get(path,**p):
    p['api_key']=K; u='https://api.open.fec.gov/v1'+path+'?'+urllib.parse.urlencode(p,doseq=True); err=None
    for a in range(5):
        throttle()
        try: return json.load(urllib.request.urlopen(u,timeout=100))
        except Exception as e: err=str(e).replace(K,''); time.sleep(60 if '429' in err else 6*(a+1))
    return {'results':[],'err':err}
R=lambda f:list(csv.DictReader(open(f)))
yt={(r['id'],r['cycle']):r for r in R('year_totals.csv')}
P='api/fix.json'; out=json.load(open(P)) if os.path.exists(P) else {}
out={k:v for k,v in out.items() if not v.get('err')}
jobs=[]
for f,k,s in (('money_in.csv','raised','a'),('money_out.csv','spent','b')):
    t=collections.defaultdict(float)
    for r in R(f): t[(r['id'],r['cycle'])]+=float(r['amount'])
    for x,v in t.items():
        if v>float(yt[x][k])*1.005+50: jobs.append((s,)+x)
ie=json.load(open('api/ie.json'))
for i,v in ie.items():
    if v.get('rows'):
        ys={(r.get('expenditure_date') or r.get('dissemination_date') or '')[:4] for r in v['rows']}-{''}
        cs={str((int(y)+1)//2*2) for y in ys}|{c for (j,c),r in yt.items() if j==i and float(r['ads'])>0}
        for c in sorted(cs): jobs.append(('e',i,c))
jobs=[j for j in jobs if ':'.join(j) not in out]
print(len(jobs),collections.Counter(j[0] for j in jobs),flush=True)
def w(j):
    s,i,c=j
    if s=='a': d=get('/schedules/schedule_a/',committee_id=i,two_year_transaction_period=c,per_page=100,sort='-contribution_receipt_amount'); rows=d.get('results',[])
    elif s=='b': d=get('/schedules/schedule_b/',committee_id=i,two_year_transaction_period=c,per_page=100,sort='-disbursement_amount'); rows=d.get('results',[])
    else:
        rows=[];pg=1
        while pg<=12:
            d=get('/schedules/schedule_e/',committee_id=i,cycle=c,per_page=100,sort='-expenditure_amount',is_notice='false',most_recent='true',**({'last_index':li['last_index'],'last_expenditure_amount':li['last_expenditure_amount']} if pg>1 else {}))
            r=d.get('results',[]); rows+=r; li=(d.get('pagination') or {}).get('last_indexes') or {}
            if d.get('err') or len(r)<100 or 'last_expenditure_amount' not in li: break
            pg+=1
    rows=[{k:v for k,v in r.items() if not isinstance(v,(dict,list))} for r in rows]
    with lk:
        out[':'.join(j)]={'rows':rows,'count':(d.get('pagination') or {}).get('count'),'err':d.get('err')}
        if len(out)%10==0: json.dump(out,open(P,'w'))
with ThreadPoolExecutor(8) as ex: list(ex.map(w,jobs))
json.dump(out,open(P,'w')); print('FIXDONE',len(out),sum(1 for v in out.values() if v.get('err')),flush=True)
