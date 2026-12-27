import csv,json,os,time,urllib.request,urllib.parse,threading,sys
from concurrent.futures import ThreadPoolExecutor
K=os.environ['FEC_API_KEY']
def get(path,**p):
    p['api_key']=K
    u='https://api.open.fec.gov/v1'+path+'?'+urllib.parse.urlencode(p,doseq=True)
    err=None
    for a in range(3):
        try:
            with urllib.request.urlopen(u,timeout=60) as r: return json.load(r)
        except Exception as e:
            err=e; time.sleep(3*(a+1))
    return {'error':str(err),'results':[]}
rows=list(csv.DictReader(open('pacs_fec.csv')))
lock=threading.Lock()
def load(n):
    return json.load(open(n)) if os.path.exists(n) else {}
def put(n,d,k,v):
    with lock:
        d[k]=v; json.dump(d,open(n,'w'))
det=load('api/detail_part.json'); act=load('api/activity.json'); ven=load('api/vendors.json'); don=load('api/donors.json')
F=['recipient_name','recipient_state','disbursement_amount','disbursement_date','candidate_id','candidate_name','candidate_office_state','candidate_office','candidate_office_district','recipient_committee_id','line_number']
D=['contributor_name','contributor_city','contributor_state','contributor_employer','contributor_occupation','contribution_receipt_amount','contribution_receipt_date','entity_type','contributor_id']
def work(i):
    if i not in det:
        o={}
        o['committee']=(get(f'/committee/{i}/').get('results') or [{}])[0]
        o['ter']=get(f'/committee/{i}/reports/',report_type='TER',per_page=5).get('results',[])
        o['ie']=get('/schedules/schedule_e/by_candidate/',committee_id=i,per_page=100,sort='-total').get('results',[])
        put('api/detail_part.json',det,i,o)
    if i not in act:
        t=get(f'/committee/{i}/totals/',per_page=100,sort='-cycle')
        tot=[{k:x.get(k) for k in ['cycle','receipts','disbursements','last_cash_on_hand_end_period','coverage_start_date','coverage_end_date','contributions','independent_expenditures']} for x in t.get('results',[])]
        cyc=[x['cycle'] for x in tot if (x.get('disbursements') or 0)>0][:3]
        con=[];cnt={}
        for c in cyc:
            d=get('/schedules/schedule_b/',committee_id=i,two_year_transaction_period=c,per_page=100,line_number='F3X-23',sort='-disbursement_amount')
            cnt[c]=(d.get('pagination') or {}).get('count'); con+=[{k:x.get(k) for k in F}|{'cycle':c} for x in d.get('results',[])]
        put('api/activity.json',act,i,{'totals':tot,'contrib':con,'contrib_count':cnt})
    tot=act[i]['totals']
    if i not in ven:
        v=[]
        for c in [x['cycle'] for x in tot if (x.get('disbursements') or 0)>0][:3]:
            d=get('/schedules/schedule_b/by_recipient/',committee_id=i,cycle=c,per_page=100,sort='-total')
            v+=[{'recipient_name':x.get('recipient_name'),'total':x.get('total'),'count':x.get('count'),'cycle':c} for x in d.get('results',[])]
        put('api/vendors.json',ven,i,v)
    if i not in don:
        cyc=[x['cycle'] for x in tot if (x.get('receipts') or 0)>0]
        v=[]
        for c in sorted(set(cyc[:2]+cyc[-1:]),reverse=True):
            d=get('/schedules/schedule_a/',committee_id=i,two_year_transaction_period=c,per_page=100,sort='-contribution_receipt_amount')
            v+=[{k:x.get(k) for k in D}|{'cycle':c} for x in d.get('results',[])]
        put('api/donors.json',don,i,v)
    print(i,'done',flush=True)
with ThreadPoolExecutor(6) as ex: list(ex.map(work,[r['id'] for r in rows]))
print('ALLDONE',flush=True)
