"""Look up each broker as a recipient of US federal contracts (USAspending.gov). Re-runnable; writes federal_contracts.json.
Matches only when the normalized recipient name equals the normalized broker name, so renamed/parent entities are missed."""
import sqlite3, json, re, time, urllib.request, pathlib
d = pathlib.Path(__file__).parent
SUF = r"\b(inc|llc|ltd|corp|corporation|co|company|lp|llp|plc|the|and|its|subsidiaries|affiliates)\b"
def norm(s): return " ".join(re.sub(SUF, " ", re.sub(r"[^a-z0-9 ]", " ", s.lower())).split())
def post(payload):
    req = urllib.request.Request("https://api.usaspending.gov/api/v2/search/spending_by_award/", json.dumps(payload).encode(), {"Content-Type": "application/json"})
    for t in range(3):
        try: return json.load(urllib.request.urlopen(req, timeout=40))
        except Exception: time.sleep(2 + 3 * t)
    return None
c = sqlite3.connect(d / "brokers.db")
out = {}
for bid, name in c.execute("select broker_id,name from brokers"):
    key = norm(name); q = " ".join(key.split()[:4])
    if len(key) < 4: continue
    awards = []
    for page in (1, 2, 3):
        r = post({"filters": {"recipient_search_text": [q], "award_type_codes": ["A", "B", "C", "D"]},
                  "fields": ["Recipient Name", "Award Amount", "Awarding Agency", "Awarding Sub Agency", "Start Date", "Description"], "limit": 100, "page": page, "sort": "Award Amount", "order": "desc"})
        if not r: break
        awards += [a for a in r["results"] if norm(a["Recipient Name"] or "") == key]
        if not r.get("page_metadata", {}).get("hasNext"): break
        time.sleep(0.2)
    if awards:
        agg = {}
        for a in awards:
            k = (a["Awarding Agency"], a["Awarding Sub Agency"]); e = agg.setdefault(k, [0, 0, "9999"])
            e[0] += a["Award Amount"] or 0; e[1] += 1; e[2] = min(e[2], a["Start Date"] or "9999")
        out[str(bid)] = [dict(agency=k[0], sub=k[1], total=round(v[0]), n=v[1], first=v[2]) for k, v in sorted(agg.items(), key=lambda x: -x[1][0])]
    time.sleep(0.2)
(d / "federal_contracts.json").write_text(json.dumps(out, indent=1)); print(len(out), "brokers with matches")
