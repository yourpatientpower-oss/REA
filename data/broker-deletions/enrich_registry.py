"""Match brokers.db to the CA 2025 registry CSV and add data-type tags.
Re-runnable: rebuilds the registry, match and broker_tags tables."""
import csv, re, sqlite3, difflib, pathlib
d = pathlib.Path(__file__).parent
rows = list(csv.reader(open(d / "registry_2025.csv", encoding="utf-8-sig")))
data = rows[2:]
clean = lambda s: s.replace("\xa0", " ").strip()
yes = lambda s: clean(s).lower() == "yes"

def norm(s):
    s = re.sub(r"[^a-z0-9 ]", " ", s.replace("\xa0", " ").lower())
    s = re.sub(r"\b(inc|llc|l l c|corp|corporation|co|company|ltd|limited|lp|l p|plc|pte|gmbh|sas|ab|oy|the|holdings?|group)\b", " ", s)
    return re.sub(r"\s+", " ", s).strip()

# free-text patterns -> (tag, theme). Text sources: types of data under FCRA/GLBA/IIPPA/CMIA/HIPAA, and both "additional info" fields.
TEXT_TAGS = [
    (r"social security|\bssn\b", "SSN", "Identity documents"),
    (r"driver'?s?[’' ]?s? licen[sc]e|\bdmv\b", "Driver's license", "Identity documents"),
    (r"passport", "Passport", "Identity documents"),
    (r"e-?mail", "Email", "Contact details"),
    (r"phone|telephone|mobile number", "Phone", "Contact details"),
    (r"employ|job title|occupation|resume|professional", "Employment", "Work & income"),
    (r"income|salary", "Income", "Work & income"),
    (r"credit|tradeline|loan|mortgage", "Credit / lending", "Financial"),
    (r"financial|bank|payment card|account number", "Financial accounts", "Financial"),
    (r"health|medical|patient|prescription|diagnos", "Health", "Health"),
    (r"vehicle|automotive|\bvin\b", "Vehicle", "Property & vehicles"),
    (r"property|real estate|home ?owner", "Property", "Property & vehicles"),
    (r"politic|voter|donor", "Political / donations", "Political & civic"),
    (r"gender", "Gender", "Demographics"),
    (r"children|minor|age of", "Age / children", "Demographics"),
    (r"purchase|shopping|retail", "Purchases", "Behavior & interests"),
    (r"browsing|web activity|online activity|cookie|device id|advertising id|ip address", "Online / device activity", "Behavior & interests"),
]
FLAG_TAGS = [  # (column index, tag, theme)
    (11, "Minors' data", "Sensitive categories"),
    (12, "Precise geolocation", "Location"),
    (13, "Reproductive health", "Sensitive categories"),
    (15, "Regulated: FCRA (credit reporting)", "Regulated sectors"),
    (19, "Regulated: GLBA (financial)", "Regulated sectors"),
    (23, "Regulated: IIPPA (insurance)", "Regulated sectors"),
    (27, "Regulated: CMIA (medical records)", "Regulated sectors"),
    (31, "Regulated: HIPAA (health)", "Regulated sectors"),
]
TEXT_COLS = [16, 20, 24, 28, 32, 65, 66]

con = sqlite3.connect(d / "brokers.db")
con.executescript("""
DROP TABLE IF EXISTS registry; DROP TABLE IF EXISTS broker_tags;
CREATE TABLE registry (reg_name TEXT, broker_id INTEGER, match_type TEXT, match_score REAL,
  dba TEXT, website TEXT, city TEXT, state TEXT, country TEXT);
CREATE TABLE broker_tags (broker_id INTEGER, tag TEXT, theme TEXT, source TEXT);
""")
mine = con.execute("select broker_id, name from brokers").fetchall()
by_norm = {}
for i, n in mine: by_norm.setdefault(norm(n), []).append((i, n))
used = set()
matched = []   # (registry row, broker_id, type, score)
pending_fuzzy = []
for r in data:
    k = norm(r[0])
    if k in by_norm:
        for i, _ in by_norm[k]: matched.append((r, i, "name", 1.0)); used.add(i)
    else: pending_fuzzy.append(r)
for r in pending_fuzzy:
    cand = [(difflib.SequenceMatcher(None, norm(r[0]), norm(n)).ratio(), i) for i, n in mine if i not in used]
    if cand:
        s, i = max(cand)
        if s >= 0.88: matched.append((r, i, "fuzzy", round(s, 2))); used.add(i)
for r, i, t, s in matched:
    con.execute("insert into registry values (?,?,?,?,?,?,?,?,?)", (clean(r[0]), i, t, s, clean(r[1]), clean(r[2]), clean(r[6]), clean(r[7]), clean(r[9])))
    tags = set()
    for col, tag, theme in FLAG_TAGS:
        if yes(r[col]): tags.add((tag, theme, "registry flag"))
    if clean(r[9]).upper() not in ("USA", "US", "UNITED STATES", ""): tags.add(("HQ outside US", "Location", "registry address"))
    text = " ".join(r[c] for c in TEXT_COLS).lower()
    for pat, tag, theme in TEXT_TAGS:
        if re.search(pat, text): tags.add((tag, theme, "free text (inferred)"))
    con.executemany("insert into broker_tags values (?,?,?,?)", [(i, *t) for t in tags])
con.commit()
print("registry rows", len(data), "| matched to my list:", len(matched), "| exact", sum(1 for m in matched if m[2]=="name"), "| fuzzy", sum(1 for m in matched if m[2]=="fuzzy"))
print("my brokers with no registry match:", len(mine) - len(used))
