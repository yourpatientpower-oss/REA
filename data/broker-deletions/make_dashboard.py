import sqlite3, json, pathlib
d = pathlib.Path(__file__).parent
c = sqlite3.connect(d / "brokers.db")
tags = {}
for i, tag, theme in c.execute("select distinct broker_id, tag, theme from broker_tags order by theme, tag"): tags.setdefault(i, []).append([tag, theme])
reg = {i for (i,) in c.execute("select broker_id from registry")}
rows = [dict(id=i, name=n, status=s, date=dt, reg=i in reg, tags=tags.get(i, []))
        for i, n, s, dt in c.execute("select broker_id,name,status,date_updated from brokers order by name")]
t = (d / "dashboard.template.html").read_text().replace("/*DATA*/[]", json.dumps(rows, separators=(",", ":")))
(d / "dashboard.html").write_text(t); print(len(rows), "rows,", len(t), "bytes")
