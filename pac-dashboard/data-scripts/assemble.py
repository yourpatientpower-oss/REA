import json,re,urllib.parse,sys
s=open('leopard.svg').read()
u="data:image/svg+xml,"+urllib.parse.quote(s,safe=" =:/'.,;-MQZ()")
css=open('src/style.css').read().replace('LEOPARD',u)
h='<meta name="dash-one-writer">\n<meta name="dash-form" content="dashboard">\n<style>\n'+css+'</style>\n'+open('src/body.html').read()+'<script>\n'+open('src/app.js').read()+'</script>\n'
open('index2.html','w').write(h); json.dump({'text':h},open('page2.json','w')); print(len(h))
T={'pacs':('PACs checked against the FEC','71 PACs: 66 from the original spreadsheet and 5 funded by United Democracy Project, with FEC status, type and dates.'),
'profiles':('Who runs each PAC','Treasurer, address, dates, activity pattern and where each PAC’s candidate money went, from FEC records.'),
'links':('Connections between PACs','Shared treasurers, addresses, companies and donors, money between PACs, and PACs that opened or closed within 45 days of each other.'),
'related':('PACs possibly missing from the list','Committees that got money from a tracked PAC, share a treasurer, or have a similar name.'),
'money_in':('Donors to each PAC','Up to 60 of the largest donors per PAC per cycle, from FEC itemized receipts, without duplicate records.'),
'money_out':('Payments by each PAC','Up to 60 of the largest payments per PAC per cycle, plus ad spending for or against each candidate, without duplicate records.'),
'year_totals':('Totals per PAC per cycle','What each PAC reported raising and spending in each two-year cycle.'),
'top_donors':('Biggest donors overall','The 15 largest people and 15 largest groups by total given across all the PACs. Refunds, bank interest and ActBlue totals are left out.')}
json.dump(T,open('titles.json','w'))
