import sqlite3, json, pathlib
d = pathlib.Path(__file__).parent
c = sqlite3.connect(d / "brokers.db")
tags = {}
for i, tag, theme in c.execute("select distinct broker_id, tag, theme from broker_tags order by theme, tag"): tags.setdefault(i, []).append([tag, theme])
reg = {i for (i,) in c.execute("select broker_id from registry")}
snaps = sorted(s for (s,) in c.execute("select distinct snapshot from snapshots"))
base, latest = snaps[0], snaps[-1]
prev = {i: s for i, s in c.execute("select broker_id,status from snapshots where snapshot=?", (base,))}
research = json.loads((d / "research.json").read_text())
regd = {i: dict(dba=a, web=w, loc=", ".join(x for x in (ci, st, co) if x)) for i, a, w, ci, st, co in c.execute("select broker_id,dba,website,city,state,country from registry")}
fcp = d / "federal_contracts.json"
fc = json.loads(fcp.read_text()) if fcp.exists() else {}
hist = {}
for sn, i, st in c.execute("select snapshot,broker_id,status from snapshots order by snapshot"): hist.setdefault(i, []).append([sn, st])
rows = [dict(id=i, name=n, status=s, date=dt, reg=i in reg, tags=tags.get(i, []), prev=prev.get(i, "New"), p=regd.get(i), h=hist.get(i, []), r=research.get(str(i)), fc=fc.get(str(i)))
        for i, n, s, dt in c.execute("select broker_id,name,status,date_updated from brokers order by name")]
removed = [n for i, n in c.execute("select broker_id,name from snapshots where snapshot=?", (base,)) if i not in {r["id"] for r in rows}]
base_counts = dict(c.execute("select status,count(*) from snapshots where snapshot=? group by 1", (base,)).fetchall())
meta = dict(base=base, latest=latest, removed=removed, baseCounts=base_counts)
t = (d / "dashboard.template.html").read_text().replace("/*DATA*/[]", json.dumps(rows, separators=(",", ":"))).replace("/*META*/{}", json.dumps(meta))
(d / "dashboard.html").write_text(t); print(len(rows), "rows,", len(t), "bytes")
