import csv, sqlite3, datetime, pathlib
d = pathlib.Path(__file__).parent
con = sqlite3.connect(d / "brokers.db")
con.executescript("""
DROP TABLE IF EXISTS brokers;
CREATE TABLE brokers (
  broker_id INTEGER PRIMARY KEY, name TEXT, status TEXT, date_updated TEXT,
  -- research columns, filled in later
  website TEXT, hq_country TEXT, business_type TEXT, notes TEXT, researched_at TEXT);
""")
rows = []
with open(d / "raw_status.csv", newline="", encoding="utf-8-sig") as f:
    for r in csv.DictReader(f):
        dt = r["Date updated"].strip()
        iso = datetime.datetime.strptime(dt, "%m/%d/%y").date().isoformat() if dt else None
        rows.append((int(r["Data broker ID"]), r["Data Broker Name"].strip(), r["Deletion status"].strip(), iso))
con.executemany("INSERT INTO brokers(broker_id,name,status,date_updated) VALUES (?,?,?,?)", rows)
con.commit(); print(len(rows), "rows loaded")
