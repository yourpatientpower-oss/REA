"""Load every raw_status_YYYYMMDD.csv into SQLite.
snapshots = one row per broker per export; brokers = the latest export (with research columns)."""
import csv, sqlite3, datetime, pathlib
d = pathlib.Path(__file__).parent
con = sqlite3.connect(d / "brokers.db")
con.executescript("""
DROP TABLE IF EXISTS snapshots; DROP TABLE IF EXISTS brokers;
CREATE TABLE snapshots (snapshot TEXT, broker_id INTEGER, name TEXT, status TEXT, date_updated TEXT,
  PRIMARY KEY (snapshot, broker_id));
""")
for f in sorted(d.glob("raw_status_*.csv")):
    snap = datetime.datetime.strptime(f.stem.split("_")[-1], "%Y%m%d").date().isoformat()
    with open(f, newline="", encoding="utf-8-sig") as fh:
        for r in csv.DictReader(fh):
            dt = r["Date updated"].strip()
            iso = datetime.datetime.strptime(dt, "%m/%d/%y").date().isoformat() if dt else None
            con.execute("INSERT INTO snapshots VALUES (?,?,?,?,?)",
                        (snap, int(r["Data broker ID"]), r["Data Broker Name"].strip(), r["Deletion status"].strip(), iso))
    print(f.name, snap, con.execute("select count(*) from snapshots where snapshot=?", (snap,)).fetchone()[0], "rows")
con.executescript("""
CREATE TABLE brokers (
  broker_id INTEGER PRIMARY KEY, name TEXT, status TEXT, date_updated TEXT,
  -- research columns, filled in later
  website TEXT, hq_country TEXT, business_type TEXT, notes TEXT, researched_at TEXT);
INSERT INTO brokers (broker_id,name,status,date_updated)
  SELECT broker_id,name,status,date_updated FROM snapshots WHERE snapshot=(SELECT max(snapshot) FROM snapshots);
""")
con.commit()
