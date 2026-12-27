import csv,json,os,time,urllib.request,urllib.parse,threading
from concurrent.futures import ThreadPoolExecutor
K=os.environ['FEC_API_KEY']
lk=threading.Lock(); stamps=[]
def throttle():
    while True:
        with lk:
            now=time.time()
            while stamps and now-stamps[0]>60: stamps.pop(0)
            if len(stamps)<15: stamps.append(now); return
        time.sleep(0.5)
def get(path,**p):
    p['api_key']=K; u='https://api.open.fec.gov/v1'+path+'?'+urllib.parse.urlencode(p,doseq=True)
    err=None
    for a in range(4):
        throttle()
        try:
            d=json.load(urllib.request.urlopen(u,timeout=90))
            if 'error' in d: raise Exception(d['error'].get('code'))
            return d
        except Exception as e: err=e; time.sleep(90 if '429' in str(e) or 'RATE' in str(e) else 8*(a+1))
    return {'results':[],'err':str(err)}
act=json.load(open('api/activity.json')); det=json.load(open('api/detail_part.json'))
ids=[r['id'] for r in csv.DictReader(open('pacs_fec.csv'))]
FA=['contributor_name','contributor_city','contributor_state','contributor_employer','contributor_occupation','entity_type','contribution_receipt_amount','contribution_receipt_date','memo_text','conduit_committee_name','conduit_committee_id','pdf_url','is_individual','line_number']
FB=['recipient_name','recipient_city','recipient_state','recipient_committee_id','entity_type','disbursement_amount','disbursement_date','disbursement_description','memo_text','conduit_committee_name','pdf_url','line_number']
files={'a':'api/donors_v2.json','b':'api/recips_all.json'}
out={k:(json.load(open(f)) if os.path.exists(f) else {}) for k,f in files.items()}
for k in out: out[k]={a:b for a,b in out[k].items() if not b.get('err')}
def cycles(i,field):
    t=act[i]['totals']
    if t: return sorted({x['cycle'] for x in t if (x.get(field) or 0)>0})
    return sorted(det[i]['committee'].get('cycles') or [])
jobs=[]
for i in ids:
    for c in cycles(i,'receipts'):
        if f'{i}:{c}' not in out['a']: jobs.append(('a',i,c))
    for c in cycles(i,'disbursements'):
        if f'{i}:{c}' not in out['b']: jobs.append(('b',i,c))
old=json.load(open('api/donors_all.json'))
import re
CON=re.compile(r'ACT ?BLUE|WIN ?RED|DEMOCRACY ENGINE|ANEDOT',re.I)
def pri(j):
    k,i,c=j
    if k=='b': return 0
    rows=(old.get(f'{i}:{c}') or {}).get('rows',[])
    return 1 if any(CON.search(r.get('contributor_name') or '') for r in rows) else 2
jobs.sort(key=pri)
print(len(jobs),[sum(1 for j in jobs if pri(j)==x) for x in (0,1,2)],flush=True)
n=[0]
def w(job):
    k,i,c=job
    if k=='a': d=get('/schedules/schedule_a/',committee_id=i,two_year_transaction_period=c,per_page=100,sort='-contribution_receipt_amount'); F=FA
    else: d=get('/schedules/schedule_b/',committee_id=i,two_year_transaction_period=c,per_page=100,sort='-disbursement_amount'); F=FB
    rows=[{f:x.get(f) for f in F} for x in d.get('results',[])]
    with lk:
        out[k][f'{i}:{c}']={'rows':rows,'count':(d.get('pagination') or {}).get('count'),'err':d.get('err')}
        n[0]+=1
        if n[0]%25==0:
            for kk,f in files.items(): json.dump(out[kk],open(f,'w'))
            print(n[0],flush=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(w,jobs))
for kk,f in files.items(): json.dump(out[kk],open(f,'w'))
print('ALLDONE',{k:(len(v),sum(1 for x in v.values() if x.get('err'))) for k,v in out.items()},flush=True)
