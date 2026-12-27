import csv,json,re,collections,os
R=lambda f:list(csv.DictReader(open(f)))
pacs=R('pacs_fec.csv'); ids=[r['id'] for r in pacs]; NAME={r['id']:r['name'] for r in pacs}
A=json.load(open('api/donors_v2.json')); B=json.load(open('api/recips_all.json')); fix=json.load(open('api/fix.json'))
act=json.load(open('api/activity.json')); ieold=json.load(open('api/ie.json'))
CAP=60
t=lambda s:re.sub(r'\s+',' ',(s or '').strip())
https=lambda u:re.sub(r'^http://','https://',u or '')
ACR=set('PAC LLC LLP USA US UDP DMFI AIPAC RJC JDCA NJDC SD MN NY DC HMP SMP DCCC DSCC NRCC NRSC EDW DLGA ACN ECW MIQ CPA PC PLLC II III IV FEC GOP TV JP NJ TX FL CA PA IL VA NGP VAN LP DBA AFSCME SEIU BGR SKDK GPS USPS AT&T IRS ADP CBS NBC ABC MSL'.split())
LOW={'of','the','for','and','to','in','on','a','an','at','by'}
def cap(w):
    c=re.sub(r"[^A-Za-z&]",'',w).upper()
    if c in ACR: return w.upper()
    return '-'.join(re.sub(r"^(\W*)(\w)",lambda m:m[1]+m[2].upper(),p) for p in w.lower().split('-'))
def org(s):
    ws=[cap(w) for w in t(s).split()]
    ws=[w.lower() if k and w.lower() in LOW else w for k,w in enumerate(ws)]
    o=' '.join(ws).replace('Mc ','Mc ')
    return {'Actblue':'ActBlue','Winred':'WinRed','Anedot':'Anedot'}.get(o.rstrip('.'),o)
TIT=re.compile(r'\b(REP|SEN|MR|MRS|MS|DR|HON|ESQ|REV|RABBI|MD|M D|PHD|JR|SR|II|III|IV)\b\.?',re.I)
def flip(s):
    s=t(s)
    if ',' not in s: return org(s)
    l,f=[x.strip() for x in s.split(',',1)]
    suf=' '.join(m for m in re.findall(r'\b(JR|SR|II|III|IV)\b',s,re.I))
    f=t(re.sub(r'[.,]',' ',TIT.sub(' ',f))); l=t(TIT.sub(' ',l)).strip('. ')
    n=' '.join(cap(w) for w in (f+' '+l).split())
    n=re.sub(r"\bMc([a-z])",lambda m:'Mc'+m[1].upper(),n); n=re.sub(r"\bO'([a-z])",lambda m:"O'"+m[1].upper(),n)
    return n+(' '+(suf.title() if suf.upper() in('JR','SR') else suf.upper()) if suf else '')
PLAT=re.compile(r'^ACT ?BLUE|WIN ?RED|DEMOCRACY ENGINE|ANEDOT|WILD APRICOT',re.I)
BIZ=re.compile(r'\b(LLC|INC|CORP|CO|LP|LLP|LTD|FOUNDATION|FUND|PAC|COMMITTEE|TRUST|BANK|GROUP|ASSOCIATION|COALITION|ALLIANCE|COUNCIL|PARTNERS|COMPANY|UNION|CONGRESS|SENATE|FOR|ACTION)\b',re.I)
def nice_via(n): return re.sub(r',? Inc\.?$','',org(n)) if n else ''
def dkind(r):
    n=r.get('contributor_name') or ''; ln=r.get('line_number') or ''; memo=(r.get('memo_text') or '').upper()
    if PLAT.search(n): return 'Giving platform'
    if ln in('15','16') or (ln.startswith('17') and 'NON-CONTRIBUTION' not in memo and (re.search(r'\bBANK\b',n,re.I) or re.search('INTEREST|REFUND|DIVIDEND',memo))): return 'Refund or interest'
    et=r.get('entity_type')
    if et=='IND': return 'Person'
    if et in('PAC','COM','CCM','PTY','CAN'): return 'PAC or campaign'
    if et=='ORG': return 'Company or group'
    if ',' in n and not BIZ.search(n): return 'Person'
    return 'Company or group' if not re.search(r'\bPAC\b|COMMITTEE|FOR CONGRESS|FOR SENATE',n,re.I) else 'PAC or campaign'
cyc_of=lambda d:(int(d[:4])+1)//2*2
# --- ads, one record per ad payment (regular reports only; fall back to de-duplicated notices)
ADS=collections.defaultdict(list); CLEAN={}
for i,v in ieold.items():
    by=collections.defaultdict(list)
    for k,f in fix.items():
        if k.startswith(f'e:{i}:'):
            for r in f['rows']:
                if not r.get('memoed_subtotal'): by[k.split(':')[2]].append(r)
    seen=set(); old=collections.defaultdict(list)
    for r in v.get('rows',[]):
        d=r.get('expenditure_date') or r.get('dissemination_date') or ''
        kk=(r.get('candidate_id') or r.get('candidate_name'),r.get('expenditure_amount'),d,r.get('support_oppose_indicator'))
        if not d or kk in seen: continue
        seen.add(kk); old[str(cyc_of(d))].append(r)
    # Itemized reports lag the 24/48-hour notices: add notices dated after the last itemized ad, only while the list is short of the FEC total
    ytot={str(x['cycle']):x for x in R('v2/year_totals.csv') if x['id']==i}
    for c in list(by):
        T=float((ytot.get(c) or {}).get('ads') or 0); got=sum(r.get('expenditure_amount') or 0 for r in by[c])
        dt=lambda r:(r.get('expenditure_date') or r.get('dissemination_date') or '')[:10]
        last=max(map(dt,by[c])); late=[r for r in old.get(c,[]) if dt(r)>last]; ls=sum(r.get('expenditure_amount') or 0 for r in late)
        if T-got>.02*T and late:
            ok=got+ls<=T*1.02
            print('LATE',NAME[i][:30],c,'total',round(T),'itemized',round(got),'through',last,'notices',round(ls),'ADDED' if ok else 'SKIPPED')
            if ok: by[c]+=late
    for c in set(by)|set(old): ADS[(i,c)]=by.get(c) or old.get(c)
    CLEAN[i]={'rows':[r for c in set(by)|set(old) for r in (by.get(c) or old.get(c))]}
json.dump(CLEAN,open('api/ie_clean.json','w'))
fin=[];fout=[];yt=[];D=collections.defaultdict(lambda:{'pacs':collections.Counter(),'names':collections.Counter(),'kind':collections.Counter(),'st':collections.Counter(),'emp':collections.Counter(),'cyc':set()})
raw={}
for i in ids:
    tot={str(x['cycle']):x for x in act[i]['totals']}
    cs=set(tot)|{k.split(':')[1] for k in list(A)+list(B) if k.startswith(i+':')}|{c for (j,c) in ADS if j==i}
    for c in sorted(cs):
        k=f'{i}:{c}'; x=tot.get(c,{})
        ar=(fix.get('a:'+k) or A.get(k) or {'rows':[]})['rows']; br=(fix.get('b:'+k) or B.get(k) or {'rows':[]})['rows']
        ar=[r for r in ar if (r.get('contribution_receipt_amount') or 0)>0 and not r.get('memoed_subtotal') and t(r.get('contributor_name'))]
        br=[r for r in br if (r.get('disbursement_amount') or 0)>0 and not r.get('memoed_subtotal') and t(r.get('recipient_name'))]
        g={}
        for r in ar:
            kd=dkind(r); nm=flip(r['contributor_name']) if kd=='Person' else org(r['contributor_name'])
            e=g.setdefault((nm.upper(),r.get('contributor_state') or ''),{'donor':nm,'kind':kd,'amount':0,'gifts':0,'big':-1})
            a=r['contribution_receipt_amount']; e['amount']+=a; e['gifts']+=1
            if a>e['big']: e['big']=a; e['r']=r
            if kd!='Refund or interest':
                key=re.sub(r'\b[A-Z]\b\.? ?','',nm.upper()) if kd=='Person' else re.sub(r'[^A-Z0-9 ]','',nm.upper())
                q=D[t(key)]; q['pacs'][i]+=a; q['names'][nm]+=a; q['kind'][kd]+=a; q['cyc'].add(c)
                q['st'][r.get('contributor_state') or '']+=a; q['emp'][t(r.get('contributor_employer'))]+=a
        for n,e in enumerate(sorted(g.values(),key=lambda e:-e['amount'])[:CAP],1):
            r=e['r']; job=' · '.join(dict.fromkeys(org(z) for z in (r.get('contributor_occupation'),r.get('contributor_employer')) if t(z) and t(z).upper() not in('NONE','N/A','NULL','INFORMATION REQUESTED')))
            fin.append({'id':i,'cycle':c,'donor':e['donor'],'kind':e['kind'],'via':nice_via(r.get('conduit_committee_name')),'place':', '.join(z for z in (org(r.get('contributor_city')),t(r.get('contributor_state'))) if z),'job':job[:90],'amount':round(e['amount'],2),'gifts':e['gifts'],'filing':https(r.get('pdf_url'))})
        g={}
        for r in br:
            nm=org(r['recipient_name']) if ',' not in r['recipient_name'] or BIZ.search(r['recipient_name']) else flip(r['recipient_name'])
            cid=r.get('recipient_committee_id'); ln=r.get('line_number') or ''
            kd='Candidate or committee' if cid or ln in('22','23') or r.get('entity_type') in('CCM','CAN','PAC','PTY','COM') else 'Business, group or person'
            e=g.setdefault((nm.upper(),kd),{'recipient':nm,'kind':kd,'purpose':'','amount':0,'payments':0,'big':-1})
            a=r['disbursement_amount']; e['amount']+=a; e['payments']+=1
            if a>e['big']: e['big']=a; e['purpose']=t(r.get('disbursement_description')).capitalize()[:90]; e['filing']=https(r.get('pdf_url'))
        ads=0
        for r in ADS.get((i,c)) or []:
            a=r.get('expenditure_amount') or 0; ads+=a
            so='Ads supporting' if r.get('support_oppose_indicator')=='S' else 'Ads opposing'
            off=r.get('candidate_office') or ''; seat='President' if off=='P' else '-'.join(z for z in((r.get('candidate_office_state') or ''),(r.get('candidate_office_district') or '') if off=='H' else 'Senate' if off=='S' else '') if z)
            nm=flip(r.get('candidate_name')) if ',' in (r.get('candidate_name') or '') else org(r.get('candidate_name') or 'Unnamed candidate')
            e=g.setdefault((r.get('candidate_id') or nm.upper(),so),{'recipient':nm+(f' ({seat})' if seat else ''),'kind':so,'purpose':'','amount':0,'payments':0,'filing':'','v':collections.Counter()})
            e['amount']+=a; e['payments']+=1; e['v'][org(r.get('payee_name') or '')]+=a
            if not e['filing']: e['filing']=https(r.get('pdf_url'))
        for n,e in enumerate(sorted(g.values(),key=lambda e:-e['amount'])[:CAP],1):
            if 'v' in e: e['purpose']='Paid to '+', '.join(v for v,_ in e['v'].most_common(3) if v)
            fout.append({'id':i,'cycle':c,**{z:e.get(z,'') for z in('recipient','kind','purpose')},'amount':round(e['amount'],2),'payments':e['payments'],'filing':e.get('filing','')})
        raised=x.get('receipts') or 0; spent=x.get('disbursements') or 0; adt=x.get('independent_expenditures') or ads
        if i.startswith('C9'): spent=max(spent,adt)
        vias=sorted({nice_via(r.get('conduit_committee_name')) for r in ar if r.get('conduit_committee_name')}|{org(r['contributor_name']) for r in ar if PLAT.search(r['contributor_name'])})
        if raised or spent or adt: yt.append({'id':i,'cycle':c,'raised':round(raised,2),'spent':round(spent,2),'ads':round(adt,2),'cash_end':round(x.get('last_cash_on_hand_end_period') or 0,2),'platforms':'; '.join(vias)})
def w(fn,rows):
    with open(fn,'w',newline='') as f: d=csv.DictWriter(f,fieldnames=list(rows[0])); d.writeheader(); d.writerows(rows)
os.makedirs('v2',exist_ok=True)
w('v2/money_in.csv',fin); w('v2/money_out.csv',fout); w('v2/year_totals.csv',yt)
top=[]
for grp,ks in(('People',('Person',)),('Groups',('Company or group','PAC or campaign'))):
    L=[(sum(q['pacs'].values()),q) for q in D.values() if q['kind'].most_common(1)[0][0] in ks]
    for n,(a,q) in enumerate(sorted(L,key=lambda z:-z[0])[:15],1):
        top.append({'rank':n,'group':grp,'donor':q['names'].most_common(1)[0][0],'amount':round(a,2),'state':q['st'].most_common(1)[0][0],'pac_count':len(q['pacs']),'first':int(min(q['cyc']))-1,'last':min(int(max(q['cyc'])),2026),'pacs':json.dumps([[p,round(v)] for p,v in q['pacs'].most_common()])})
w('v2/top_donors.csv',top)
print(len(fin),len(fout),len(yt)); print(sum(r['raised'] for r in yt),sum(r['spent'] for r in yt),sum(r['ads'] for r in yt))
Y={(r['id'],r['cycle']):r for r in yt}
for rows,k in((fin,'raised'),(fout,'spent')):
    s=collections.defaultdict(float)
    for r in rows: s[(r['id'],r['cycle'])]+=r['amount']
    bad=sorted([(round(v),round(Y[x][k]),NAME[x[0]],x[1]) for x,v in s.items() if x in Y and v>Y[x][k]*1.05+500],key=lambda b:b[1]-b[0]); print(k,len(bad),bad[:14])
for r in top: print(r['group'],r['donor'],r['amount'],r['pac_count'],r['state'],r['first'],r['last'])
