import json,csv,re,collections,datetime as dt
det=json.load(open('api/detail_part.json')); act=json.load(open('api/activity.json'))
ven=json.load(open('api/vendors.json')); don=json.load(open('api/donors.json'))
rec=json.load(open('api/recips.json')); ie=json.load(open('api/ie_clean.json'))
base={r['id']:r for r in csv.DictReader(open('pacs_fec.csv'))}
def norm(s): return re.sub(r'[^A-Z0-9 ]','',re.sub(r'\b(INC|LLC|L L C|CORP|CO|THE|PLLC|LLP|LTD)\b','',(s or '').upper().replace('&',' AND '))).strip()
def nm(s): return re.sub(r'\s+',' ',norm(s))
GEN=re.compile(r'ACTBLUE|WINRED|DEMOCRACY ENGINE|ANEDOT|BANK|CHASE|WELLS FARGO|CITIBANK|CAPITAL ONE|AMERICAN EXPRESS|AMEX|PAYPAL|STRIPE|INTUIT|QUICKBOOKS|TREASURY|INTERNAL REVENUE|IRS|FEDERAL ELECTION|NGP VAN|CREDIT CARD|PAYCHEX|ADP|GUSTO|USPS|POSTMASTER|FEDEX|UPS|VERIZON|AT ?T|COMCAST|AMAZON|GOOGLE|FACEBOOK|META PLATFORMS|APPLE|MICROSOFT|ZOOM|DROPBOX|SALESFORCE|UNITED AIRLINES|DELTA|AMERICAN AIRLINES|UBER|LYFT|MARRIOTT|HILTON|HYATT|NATIONAL ADVISORY|ARMY|SQUARESPACE|WIX|GODADDY')
CM=re.compile(r'\bFOR\b|FRIENDS OF|COMMITTEE|\bPAC\b|VICTORY|\bFUND\b|CAMPAIGN|PARTY|DCCC|NRCC|DSCC|NRSC|CAUCUS|CONGRESS|SENATE|\bELECT\b|LEADERSHIP|DEMOCRAT|REPUBLICAN|ACTION|ASSOCIATION|COALITION|COUNCIL')
BUS=re.compile(r'\b(LLC|L\.L\.C|INC|CORP|CO\b|LLP|PLLC|LTD|GROUP|MEDIA|STRATEG|PARTNERS|CONSULT|COMMUNICATIONS|DIGITAL|RESEARCH|INTERACTIVE|MARKETING|ADVERTIS|PRINT|MAIL|ASSOCIATES|SOLUTIONS|INTERNATIONAL|LAW|FIRM|POLL|DATA|AGENCY|PRODUCTIONS|PLANNING|PLACEMENT|ANALYTICS|COMPLIANCE|ACCOUNTING|CPA|SERVICES|ENTERPRISES|TECHNOLOG|NETWORKS|WORKS|STUDIO|CREATIVE|INSIGHTS|CAMPAIGNS|BUYING|CONTROL|LISKER|KNICKERBOCKER|DIRECT)', re.I)
cmte_names={nm(v['name']) for v in rec.values()}
prof=[];timeline=[];areas={}
for i,b in base.items():
    c=det[i]['committee']; tot=sorted(act[i]['totals'],key=lambda t:t['cycle'])
    for t in tot: timeline.append({'id':i,'name':b['name'],'cycle':t['cycle'],'receipts':round(t.get('receipts') or 0),'disbursements':round(t.get('disbursements') or 0)})
    spend={t['cycle']:(t.get('disbursements') or 0) for t in tot}
    activec=[t['cycle'] for t in tot if (t.get('disbursements') or 0)>=1000 or (t.get('receipts') or 0)>=1000]
    reg=c.get('first_f1_date') or c.get('first_file_date') or ''
    ter=det[i]['ter']; close=''; csrc=''
    if b['status']=='Terminated':
        if ter: close=max(x['receipt_date'] for x in ter); csrc='Termination report filed'
        elif b['closed_through']: close=b['closed_through']; csrc='Last report period ends'
    # pattern
    iedates=[x.get('expenditure_date') or x.get('dissemination_date') or '' for x in ie.get(i,{}).get('rows',[])]
    for d in iedates:
        if d: 
            y=int(d[:4]); cy=y+(y%2)
            if cy not in activec: activec.append(cy)
    activec.sort()
    recent=max(spend.get(2026,0),spend.get(2024,0))
    if any(d[:4] in ('2023','2024','2025','2026') for d in iedates if d): recent=max(recent,5000)
    gaps=False
    if activec:
        allc=list(range(activec[0],activec[-1]+1,2)); gaps=any(x not in activec for x in allc)
    span=(activec[-1]-activec[0]+2) if activec else 0
    if b['status']=='Terminated' and activec and activec[-1]-activec[0]<=2: pat='One-election'
    elif b['status']=='Active' and recent<5000: pat='Dormant'
    elif gaps and b['status']=='Active': pat='Revived after a gap'
    elif b['status']=='Active' and span>=20: pat='Long-running'
    elif b['status']=='Terminated': pat='Closed'
    else: pat='Steady'
    # area
    st=collections.Counter(); races=collections.Counter()
    for x in act[i]['contrib']:
        r=rec.get(x.get('recipient_committee_id') or '')
        if not r: continue
        cid=(r.get('candidate_ids') or [None])[0]
        if r['committee_type'] in ('H','S') and cid: st[cid[2:4]]+=x['disbursement_amount'] or 0
        elif r['committee_type']=='P': st['US']+=x['disbursement_amount'] or 0
    for x in ie.get(i,{}).get('rows',[]):
        s=x.get('candidate_office_state') or ''
        if x.get('candidate_office')=='P' or s in ('US',''): s='US'
        st[s]+=x['expenditure_amount'] or 0
        lab=f"{(x.get('candidate_name') or '').title()} ({x.get('candidate_office') or '?'}-{x.get('candidate_office_state') or ''}{('-'+x['candidate_office_district']) if x.get('candidate_office_district') and x.get('candidate_office')=='H' else ''})"
        races[(lab,x.get('support_oppose_indicator'))]+=x['expenditure_amount'] or 0
    totst=sum(st.values())
    if totst>0:
        top,amt=st.most_common(1)[0]; share=amt/totst; nst=len([k for k,v in st.items() if v>0])
        area=f"{top}" if share>=0.5 and top!='US' else 'National'
        areadesc=f"{round(100*share)}% of candidate money to {top}" if area!='National' else f"spread across {nst} states"
    else:
        area='No candidate spending found'; areadesc=''; top=''
    topr='; '.join(f"{'Supported' if so=='S' else 'Opposed' if so=='O' else ''} {lab}".strip() for (lab,so),v in races.most_common(3))
    prof.append({'id':i,'name':b['name'],'fec_name':c.get('name',''),'status':b['status'],'fec_status':b['fec_status'],'sheet_status':b['sheet_status'],
      'committee_type':b['committee_type'],'home_city':(c.get('city') or '').title(),'home_state':c.get('state') or '',
      'treasurer':(c.get('treasurer_name') or '').title(),'custodian':(c.get('custodian_name_full') or '').title(),
      'address':' '.join(x for x in [c.get('street_1'),c.get('city'),c.get('state'),(c.get('zip') or '')[:5]] if x).title(),
      'connected_org':(c.get('affiliated_committee_name') or '').title() if (c.get('affiliated_committee_name') or 'NONE')!='NONE' else '',
      'registered':reg,'closed':close,'close_source':csrc,'first_cycle':activec[0] if activec else '','last_cycle':activec[-1] if activec else '',
      'active_cycles':len(activec),'pattern':pat,'area':area,'area_detail':areadesc,'spent_2025_26':round(spend.get(2026,0)),'spent_2023_24':round(spend.get(2024,0)),
      'top_races':topr,'fec_url':b['fec_url'],'registered_year':b['registered']})
P={p['id']:p for p in prof}
# links
links=[]
def group(kind,keyf,label,generic=lambda k:False,minn=2):
    g=collections.defaultdict(dict)
    for p in prof:
        for k,amt in keyf(p): 
            if k: g[k][p['id']]=g[k].get(p['id'],0)+amt
    for k,m in g.items():
        if len(m)>=minn:
            links.append({'kind':kind,'value':re.sub(r'\((\w\w)\)$',lambda m:'('+m.group(1).upper()+')',k.title()) if kind!='Launched together' and kind!='Closed together' else k,'pac_count':len(m),'pacs':' | '.join(sorted(P[x]['name'] for x in m)),'ids':' '.join(sorted(m)),'amount':round(sum(m.values())),'generic':'yes' if generic(k) else ''})
group('Same treasurer',lambda p:[(nm(det[p['id']]['committee'].get('treasurer_name')),0)],'')
group('Same records custodian',lambda p:[(nm(det[p['id']]['committee'].get('custodian_name_full')),0)],'')
group('Same mailing address',lambda p:[(nm((det[p['id']]['committee'].get('street_1') or '')+' '+(det[p['id']]['committee'].get('zip') or '')[:5]),0)],'')
def vend(p):
    out=collections.Counter()
    for v in ven[p['id']]:
        raw=(v['recipient_name'] or '').upper(); n=nm(raw)
        if n and n not in cmte_names and not CM.search(n) and BUS.search(raw): out[n]+=v['total'] or 0
    for x in ie.get(p['id'],{}).get('rows',[]):
        raw=(x.get('payee_name') or '').upper(); n=nm(raw)
        if n and BUS.search(raw): out[n]+=x['expenditure_amount'] or 0
    return out.items()
group('Shared vendor',vend,'',lambda k:bool(GEN.search(k)))
def dons(p):
    out=collections.Counter()
    for d in don[p['id']]:
        n=nm(d['contributor_name'])
        if n and d.get('entity_type')=='IND' and d.get('contributor_state'): n=n+' ('+d['contributor_state']+')'
        if n: out[n]+=d['contribution_receipt_amount'] or 0
    return out.items()
group('Shared donor',dons,'',lambda k:bool(GEN.search(k)))
names={nm(det[p['id']]['committee'].get('name')):p['id'] for p in prof if det[p['id']]['committee'].get('name')}
mv=collections.Counter()
for p in prof:
    for d in don[p['id']]:
        g=names.get(nm(d['contributor_name']))
        if g and g!=p['id']: mv[(g,p['id'])]+=d['contribution_receipt_amount'] or 0
for (g,r),amt in mv.most_common():
    links.append({'kind':'Money between PACs on your list','value':f"{P[g]['name']} gave to {P[r]['name']}",'pac_count':2,'pacs':P[g]['name']+' | '+P[r]['name'],'ids':g+' '+r,'amount':round(amt),'generic':''})
# launch / close clusters within 45 days
def clusters(field,kind):
    xs=sorted([p for p in prof if p[field]],key=lambda p:p[field])
    i=0
    while i<len(xs):
        j=i
        while j+1<len(xs) and (dt.date.fromisoformat(xs[j+1][field][:10])-dt.date.fromisoformat(xs[i][field][:10])).days<=45: j+=1
        if j>i:
            grp=xs[i:j+1]
            links.append({'kind':kind,'value':f"{grp[0][field][:10]} to {grp[-1][field][:10]}",'pac_count':len(grp),'pacs':' | '.join(p['name'] for p in grp),'ids':' '.join(p['id'] for p in grp),'amount':'','generic':''})
        i=j+1
clusters('registered','Launched together'); clusters('closed','Closed together')
json.dump({'prof':prof,'timeline':timeline,'links':links},open('api/analysis.json','w'))
# print summary
print(collections.Counter(p['pattern'] for p in prof)); print(collections.Counter(p['area'] for p in prof))
for p in prof: print(p['pattern'][:12].ljust(12),p['area'][:10].ljust(10),p['home_state'],p['registered'],p['closed'],p['first_cycle'],p['last_cycle'],p['name'][:40],'|',p['area_detail'],'|',p['top_races'][:90])
for l in sorted(links,key=lambda l:(l['kind'],-l['pac_count'])):
    if l['generic']!='yes': print(l['kind'],'|',l['value'][:50],'|',l['pac_count'],'|',l['pacs'][:200],'|',l['amount'])

import csv as _c
def wcsv(n,rows):
    with open(n,'w',newline='') as f:
        w=_c.DictWriter(f,fieldnames=list(rows[0]),quoting=_c.QUOTE_ALL); w.writeheader(); w.writerows(rows)
for n,l in enumerate(links): l['key']=n+1
wcsv('profiles.csv',prof); wcsv('timeline.csv',timeline); wcsv('links.csv',links)
