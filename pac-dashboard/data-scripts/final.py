import csv,json,re,collections,urllib.parse,shutil
R=lambda f:list(csv.DictReader(open(f)))
def w(fn,rows):
    with open(fn,'w',newline='') as f: d=csv.DictWriter(f,fieldnames=list(rows[0])); d.writeheader(); d.writerows(rows)
N={r['id']:r['name'] for r in R('pacs_fec.csv')}
import importlib.util,io,contextlib
src=open('build2.py').read().split('fin=[];fout=[]')[0]; ns={}; exec(src,ns); org=ns['org']
g=collections.defaultdict(lambda:[collections.Counter(),collections.Counter(),'' ])
onlist={re.sub(r'[^A-Z]','',(v or '').upper()) for r in R('profiles.csv') for v in(r['fec_name'],r['name'])}
for r in R('v2/money_in.csv'):
    if int(r['cycle'])<2020 or r['kind'] in('Refund or interest','Giving platform'): continue
    q=re.sub(r'[^A-Z]','',r['donor'].upper())
    if any(q==o or (len(q)>14 and o.startswith(q)) for o in onlist): continue
    st=r['place'][-2:] if r['kind']=='Person' else ''
    k=(re.sub(r'\b[A-Z]\b\.? ?','',r['donor'].upper()).strip(),st); e=g[k]; e[0][r['id']]+=float(r['amount']); e[1][r['donor']]+=float(r['amount']); e[2]=st
L=[]
for r in R('links.csv'):
    if r['kind']=='Shared donor': continue
    if r['kind'].startswith('Same '):
        v=r['value']
        if 'address' in r['kind']: v=re.sub(r' (\d{5})$',r', \1',org(v)); v=re.sub(r'\b(Nw|Ne|Sw|Se)\b',lambda m:m[1].upper(),v)
        else:
            t=v.split(); v=' '.join(t[1:]+t[:1])
        r['value']=v
    if r['kind']=='Shared vendor': r['value']=org(r['value'])
    L.append(r)
for (k,st),(p,nm,_) in g.items():
    if len(p)>1 and sum(p.values())>=5000: L.append({'kind':'Shared donor','value':nm.most_common(1)[0][0]+(f' ({st})' if st else ''),'pac_count':len(p),'pacs':' | '.join(N[i] for i in p),'ids':' '.join(sorted(p)),'amount':round(sum(p.values())),'generic':''})
for n,r in enumerate(L,1): r['key']=n
w('v2/links.csv',L)
for f in('profiles.csv','related.csv'): shutil.copy(f,'v2/'+f)
shutil.copy('pacs_fec.csv','v2/pacs.csv')
print(collections.Counter(r['kind'] for r in L if r['generic']!='yes'))
for r in L:
    if r['kind'].startswith('Same '): print(r['kind'],'|',r['value'],'|',r['pacs'])
for r in sorted([r for r in L if r['kind']=='Shared donor'],key=lambda r:-r['pac_count'])[:8]: print(r['value'],r['pac_count'],r['amount'])
FX={'C00113019':'Americans United in Support of Democracy','C00429571':'California Jewish Democrats','C00110585':'Citizens Organized Political Action Committee','C00141747':'Friends of Israel Political Action Committee (FIPAC)','C90018284':'Jewish Democratic Council of America','C00139659':'Joint Action Committee for Political Affairs','C00144170':'Louisianians for American Security PAC','C00195024':'Maryland Association for Concerned Citizens PAC','C00247403':'NorPAC','C00309781':'Phoenix Education Partners Governance Fund','C00878801':'Preserve America PAC (Miriam Adelson, 2024)','C00756882':'Preserve America PAC (Sheldon Adelson, 2020)','C00345132':'Republican Jewish Coalition PAC (RJC-PAC)','C00127811':'US Israel PAC','C00236596':'World Alliance for Israel PAC','C00797670':'AIPAC PAC (American Israel Public Affairs Committee)'}
for f in('v2/pacs.csv','v2/profiles.csv'):
    rs=R(f)
    for r in rs: r['name']=FX.get(r['id'],r['name'])
    w(f,rs)
NN={r['id']:r['name'] for r in R('v2/pacs.csv')}; ls=R('v2/links.csv')
for r in ls:
    r['pacs']=' | '.join(NN[i] for i in r['ids'].split())
    if r['kind'].startswith('Money'): r['value']=' gave to '.join(NN[i] for i in r['ids'].split())
w('v2/links.csv',ls)
rs=R('v2/related.csv')
for r in rs:
    r['why']=r['why'][:1].upper()+r['why'][1:]
    for i,o in N.items():
        if o.endswith('…'): r['why']=r['why'].replace(o,NN[i])
w('v2/related.csv',rs)
print([r['why'] for r in rs if '…' in r['why']][:5],[n for n in NN.values() if '…' in n])
