// Paste into the browser console on the page that lists the brokers (signed in).
// It clicks each broker, records the text that appears, and downloads a CSV.
// Runs only in your browser; nothing is sent anywhere.
(async () => {
  const SAMPLE = "Acxiom LLC";   // <-- a broker name exactly as shown in the list
  const DELAY = 700;             // ms to wait after each click
  const LIMIT = Infinity;        // set to 5 for a trial run
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const txt = el => (el.innerText || "").trim();
  const bodyLines = () => new Set(document.body.innerText.split("\n").map(s => s.trim()).filter(Boolean));

  // 1. Find the row element for SAMPLE, then every element like it.
  const all = [...document.querySelectorAll("body *")];
  const hit = all.filter(e => txt(e) === SAMPLE).pop();   // deepest exact match
  if (!hit) { console.error(`Could not find "${SAMPLE}" on the page. Check the spelling or scroll to it.`); return; }
  const sig = e => e.tagName + "." + [...e.classList].join(".");
  const rows = [...document.querySelectorAll(sig(hit).replace(/\.$/, ""))].filter(e => txt(e));
  console.log(`Found ${rows.length} rows like "${SAMPLE}" (${sig(hit)}).`);
  if (rows.length < 5) console.warn("Very few rows found. The list may be paginated or loaded as you scroll; load more rows and re-run.");

  // 2. Click each row, capture what newly appears, then close it.
  const out = [], seen = new Set();
  for (const row of rows.slice(0, LIMIT)) {
    const name = txt(row);
    if (seen.has(name)) continue; seen.add(name);
    const before = bodyLines(), url = location.href;
    row.scrollIntoView({ block: "center" });
    row.click();
    let added = [];
    for (let t = 0; t < 8 && !added.length; t++) {          // wait up to ~5s for new text
      await sleep(DELAY / 2);
      added = [...bodyLines()].filter(l => !before.has(l));
    }
    out.push({ name, details: added.join(" | "), url_after: location.href });
    // close: SPA route change -> back; otherwise Escape or a Close button
    if (location.href !== url) history.back();
    else {
      const x = [...document.querySelectorAll("button,[role=button]")].find(b => /^(close|×|x|done)$/i.test(txt(b)) || /close/i.test(b.getAttribute("aria-label") || ""));
      x ? x.click() : document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    }
    await sleep(DELAY);
    if (out.length % 25 === 0) console.log(`${out.length} done...`);
  }

  // 3. Download CSV.
  const q = s => '"' + String(s).replace(/"/g, '""') + '"';
  const csv = "name,details,url_after\n" + out.map(r => [r.name, r.details, r.url_after].map(q).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "broker_details.csv"; a.click();
  window.__brokerDetails = out;
  console.log(`Done: ${out.length} brokers. broker_details.csv downloaded.`);
})();
