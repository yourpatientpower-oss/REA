"""Build the briefing: Markdown report, CSV appendix and HTML page from one dataset.

Usage: python3 build.py
Inputs:  events.json, sources.json, report_body.md, template.html
Outputs: NVIDIA_China_Export_Briefing.md, events.csv, briefing.html
"""
import csv
import html
import json
import re
from pathlib import Path

import markdown

HERE = Path(__file__).parent
events = sorted(json.loads((HERE / "events.json").read_text()), key=lambda e: (e["date"], e["id"]))
sources = json.loads((HERE / "sources.json").read_text())


def cell(v):
    """Markdown table cell: null stays literal, pipes are escaped."""
    if v is None:
        return "null"
    return str(v).replace("|", "\\|").replace("\n", " ")


def src_links(ids):
    return ", ".join(f"[{i}](#sources)" for i in ids)


def md_table(head, rows):
    out = ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)]
    out += ["| " + " | ".join(cell(c) for c in r) + " |" for r in rows]
    return "\n".join(out)


timeline = md_table(
    ["Date", "Chip model(s)", "Policy / action", "Regulator", "Practical effect", "Financial impact", "Status", "Source"],
    [[e["date"], e["chip"], e["policy"], e["regulator"], e["summary"], e["financial"], e["status"], src_links(e["sources"])] for e in events],
)

src_rows = sorted(sources.items(), key=lambda kv: (kv[1]["date"], kv[0]))
sources_table = '<a id="sources"></a>\n\n' + md_table(
    ["ID", "Date", "Publisher", "Title", "URL", "What it supports", "Source type"],
    [[k, s["date"], s["publisher"], s["title"], f"<{s['url']}>", s["supports"], s["tier"]] for k, s in src_rows],
)

APPX_HEAD = ["id", "date", "end_date", "chip_model", "event_type", "policy", "regulator", "jurisdiction", "status",
             "summary", "performance_specs", "financial_impact", "revenue_arrangement", "chip_price", "price_basis",
             "confidence", "source_title", "source_publisher", "source_date", "source_url"]


def appx_row(e):
    ss = [sources[i] for i in e["sources"]]
    return [e["id"], e["date"], e["end_date"], e["chip"], e["event_type"], e["policy"], e["regulator"],
            e["jurisdiction"], e["status"], e["summary"], e["specs"], e["financial"], e["revenue_arrangement"],
            e["price"], e["price_basis"], e["confidence"],
            " ;; ".join(s["title"] for s in ss), " ;; ".join(s["publisher"] for s in ss),
            " ;; ".join(s["date"] for s in ss), " ;; ".join(s["url"] for s in ss)]


appendix = md_table(APPX_HEAD, [appx_row(e) for e in events])

body = (HERE / "report_body.md").read_text()
body = body.replace("{{TIMELINE_TABLE}}", timeline).replace("{{SOURCES_TABLE}}", sources_table).replace("{{APPENDIX}}", appendix)
(HERE / "NVIDIA_China_Export_Briefing.md").write_text(body)

with open(HERE / "events.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(APPX_HEAD)
    for e in events:
        w.writerow(["null" if v is None else v for v in appx_row(e)])

# ---------- HTML ----------
md = markdown.Markdown(extensions=["tables", "toc", "sane_lists"], extension_configs={"toc": {"toc_depth": "2"}})
# The page draws its own masthead, so start the HTML at section 1.
start = body.index("## 1. Executive summary")
appx_at = body.index("## Appendix: event table")
main_md = body[start:appx_at]
page = md.convert(main_md)
toc = md.toc_tokens

def wrap_table(m):
    tbl = m.group(0)
    cols = tbl.split("</tr>")[0].count("<th")
    cls = ' class="wide"' if cols >= 7 else ""
    return f'<div class="scroll"><table{cls}>' + tbl[len("<table>"):] + "</div>"
page = re.sub(r"<table>.*?</table>", wrap_table, page, flags=re.S)
# Source IDs link to the source register.
page = re.sub(r'<a href="#sources">(S\d\d)</a>', r'<a class="sid" href="#src-\1">\1</a>', page)
# Give every source-register row an anchor.
page = re.sub(r"<tr>\s*<td>(S\d\d)</td>", r'<tr id="src-\1"><td>\1</td>', page)
page = page.replace('<a id="sources"></a>', "")
# Status words become chips in tables.
for st in ["Active", "Superseded", "Rescinded", "Partially reversed", "Unclear"]:
    cls = st.lower().replace(" ", "-")
    page = page.replace(f"<td>{st}</td>", f'<td><span class="st st-{cls}">{st}</span></td>')
# The explainer blockquote becomes the boxed panel.
page = page.replace("<blockquote>", '<aside class="explainer">').replace("</blockquote>", "</aside>")

nav = "".join(f'<li><a href="#{t["id"]}">{html.escape(t["name"])}</a></li>' for t in toc)
nav += '<li><a href="#appendix">Appendix: event table</a></li>'

data = json.dumps([{
    "id": e["id"], "date": e["date"], "end_date": e["end_date"], "chip": e["chip"], "event_type": e["event_type"],
    "policy": e["policy"], "regulator": e["regulator"], "jurisdiction": e["jurisdiction"], "status": e["status"],
    "summary": e["summary"], "specs": e["specs"], "financial": e["financial"],
    "revenue_arrangement": e["revenue_arrangement"], "price": e["price"], "price_basis": e["price_basis"],
    "confidence": e["confidence"], "sources": e["sources"]} for e in events], ensure_ascii=False)
srcdata = json.dumps({k: {"t": v["title"], "p": v["publisher"], "d": v["date"], "u": v["url"]} for k, v in sources.items()}, ensure_ascii=False)

tpl = (HERE / "template.html").read_text()
out = (tpl.replace("{{NAV}}", nav).replace("{{BODY}}", page)
          .replace("{{EVENTS_JSON}}", data.replace("</", "<\\/"))
          .replace("{{SOURCES_JSON}}", srcdata.replace("</", "<\\/"))
          .replace("{{N_EVENTS}}", str(len(events))))
(HERE / "briefing.html").write_text(out)
print("events", len(events), "sources", len(sources), "html bytes", len(out))
