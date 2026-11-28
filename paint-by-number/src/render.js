// ---------- turning a picture recipe into shapes, palette and labels ----------
function buildPicture(id, draw, k) {
  SH = []; CLIPS = []; CLIPSTACK = []; M = [1, 0, 0, 1, 0, 0]; MS = [];
  PSTYLE = 'glass'; seed(id); draw(k); addDetail(k, PSTYLE);
  const used = []; SH.forEach(s => { if (!s.line && !used.includes(s.c)) used.push(s.c); });
  // keep palettes friendly: merge the least-used colors into their nearest neighbour
  const MAXC = 16, area = d => { const n = d.match(/-?[\d.]+/g).map(Number); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i+1]); y1 = Math.max(y1, n[i+1]); } return Math.max(0, Math.min(x1, 1000) - Math.max(x0, 0)) * Math.max(0, Math.min(y1, 1000) - Math.max(y0, 0)); },
    cnt = c => SH.reduce((t, s) => t + (!s.line && s.c === c ? area(s.d) : 0), 0), hex = c => [1, 3, 5].map(i => parseInt(COLORS[c].slice(i, i + 2), 16));
  while (used.length > MAXC) {
    let lo = used[0]; used.forEach(c => { if (cnt(c) < cnt(lo)) lo = c; });
    const a = hex(lo); let best = null, bd = 1e9; used.forEach(c => { if (c === lo) return; const b = hex(c), d = (a[0]-b[0])**2 + (a[1]-b[1])**2 + (a[2]-b[2])**2; if (d < bd) { bd = d; best = c; } });
    SH.forEach(s => { if (s.c === lo) s.c = best; }); used.splice(used.indexOf(lo), 1);
  }
  used.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  const num = {}; used.forEach((c, i) => num[c] = i + 1);
  const regions = [];
  SH.forEach(s => { if (!s.line) { s.n = num[s.c]; s.ri = regions.length; regions.push(s); } });
  return { shapes: SH, clips: CLIPS, palette: used, regions };
}
const STROKE = '#3b3442';
// ---------- detail pass: split big plain spaces into stained-glass facets ----------
const SHADE = { blush: 'pink', pink: 'blush', rose: 'pink', red: 'crimson', crimson: 'red', wine: 'crimson', magenta: 'rose', peach: 'apricot', apricot: 'peach', orange: 'apricot', pumpkin: 'orange', rust: 'pumpkin',
  cream: 'sand', lemon: 'cream', yellow: 'lemon', gold: 'yellow', mustard: 'gold', mint: 'sage', lime: 'green', green: 'lime', leaf: 'green', forest: 'leaf', pine: 'forest', sage: 'mint', olive: 'sage',
  seafoam: 'mint', teal: 'seafoam', aqua: 'sky', ice: 'sky', sky: 'ice', blue: 'sky', royal: 'blue', navy: 'royal', midnight: 'navy', lilac: 'lavender', lavender: 'lilac', violet: 'lavender', purple: 'violet', plum: 'purple',
  sand: 'wheat', wheat: 'sand', tan: 'wheat', caramel: 'tan', brown: 'caramel', chocolate: 'brown', snow: 'ice', silver: 'snow', gray: 'silver', stone: 'sand' };
function bboxOf(d) { const n = d.match(/-?[\d.]+/g).map(Number); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i+1]); y1 = Math.max(y1, n[i+1]); } return [Math.max(x0, -10), Math.max(y0, -10), Math.min(x1, 1010), Math.min(y1, 1010)]; }
function scaleD(d, cx, cy, f) { let i = 0; return d.replace(/-?[\d.]+/g, v => { const r = (i++ % 2 ? cy + (v - cy) * f : cx + (v - cx) * f); return f1(r); }); }
function addDetail(k, style) {
  k = .35 + .65 * k;
  const src = SH, out = [];
  M = [1, 0, 0, 1, 0, 0]; MS = [];
  for (const s of src) {
    out.push(s);
    if (s.line || !SHADE[s.c]) continue;
    const b = bboxOf(s.d), w = b[2] - b[0], h = b[3] - b[1], A = w * h;
    if (A < lerp(20000, 7000, k) || Math.min(w, h) < 60) continue;
    CLIPS.push({ d: s.d, p: s.k }); const ci = CLIPS.length - 1;
    SH = []; CLIPSTACK = [ci];
    const sh = SHADE[s.c], cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    if (style === 'soft') {
      if (A >= 200000) { const n = kn(3, 6, k); for (let i = 1; i < n; i += 2) { const y0 = b[1] + h * i / n, y1 = b[1] + h * (i + 1) / n; F(sband(waves(y0, 14, 1.2, i, b[0] - 40, b[2] + 40), waves(y1, 14, 1.2, i + 1, b[0] - 40, b[2] + 40)), sh); } }
      else if (A >= 40000) F(scaleD(s.d, cx, cy, .55), sh);
    }
    else if (A >= 200000) mosaic(b[0], b[1], w, h, kn(2, 5, k), [s.c, sh], { min: lerp(180, 95, k) });
    else {
      const n = A > 50000 && k > .2 ? 2 * kn(2, 4, k) : 0, rot = rr(0, 360);
      for (let i = 0; i < n; i++) F(sector(cx, cy, 0, Math.hypot(w, h), rot + i * 360 / n, rot + (i + 1) * 360 / n), i % 2 ? sh : s.c);
      F(scaleD(s.d, cx, cy, n ? .45 : .55), n ? s.c : sh);
    }
    CLIPSTACK = []; out.push(...SH); out.push({ d: s.d, line: true, w: 3, k: s.k });
  }
  SH = out;
}
function clipDefs(pic, pre) {
  return pic.clips.map((c, i) => `<clipPath id="${pre}c${i}"><path d="${c.d}"${c.p >= 0 ? ` clip-path="url(#${pre}c${c.p})"` : ''}/></clipPath>`).join('');
}
// static svg string (thumbnails). fills: Set of region indexes painted; all=true paints everything
function picSVG(pic, fills, all, pre) {
  pre = pre || 'p' + Math.random().toString(36).slice(2, 7);
  let s = `<svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${clipDefs(pic, pre)}<clipPath id="${pre}all"><rect width="1000" height="1000"/></clipPath></defs><rect width="1000" height="1000" fill="#fff"/><g clip-path="url(#${pre}all)">`;
  pic.shapes.forEach(sh => {
    const cp = sh.k >= 0 ? ` clip-path="url(#${pre}c${sh.k})"` : '';
    if (sh.line) s += `<path d="${sh.d}" fill="none" stroke="${STROKE}" stroke-width="${sh.w}" stroke-linecap="round" stroke-linejoin="round"${cp}/>`;
    else { const f = all || (fills && fills.has(sh.ri)) || (pic.auto && pic.auto.has(sh.ri)) ? COLORS[sh.c] : '#fff'; s += `<path d="${sh.d}" fill="${f}" stroke="${STROKE}" stroke-width="3" stroke-linejoin="round"${cp}/>`; }
  });
  return s + '</g></svg>';
}
// rasterize an id map and find label spots inside every visible piece of every region
const MAPN = 1000, MINR = 3;
// every visible space gets a number; spaces too thin to see or tap are removed from the drawing
function analyze(pic) {
  if (pic.labels) return pic;
  analyzeOnce(pic);
  const tiny = new Set(); pic.regions.forEach((r, i) => { if (pic.best[i] < MINR) tiny.add(r); });
  if (tiny.size) {
    pic.shapes = pic.shapes.filter(sh => !tiny.has(sh));
    const used = []; pic.shapes.forEach(sh => { if (!sh.line && !used.includes(sh.c)) used.push(sh.c); });
    used.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
    const num = {}; used.forEach((c, i) => num[c] = i + 1);
    pic.palette = used; pic.regions = [];
    pic.shapes.forEach(sh => { if (!sh.line) { sh.n = num[sh.c]; sh.ri = pic.regions.length; pic.regions.push(sh); } });
    analyzeOnce(pic);
  }
  pic.auto = new Set(); pic.paintable = pic.regions.length;
  return pic;
}
function analyzeOnce(pic) {
  const cv = document.createElement('canvas'); cv.width = cv.height = MAPN;
  const g = cv.getContext('2d', { willReadFrequently: true }); const sc = MAPN / 1000;
  g.fillStyle = '#000'; g.fillRect(0, 0, MAPN, MAPN); g.scale(sc, sc); g.lineJoin = 'round'; g.lineCap = 'round';
  const clipChain = k => { const ch = []; while (k >= 0) { ch.unshift(pic.clips[k]); k = pic.clips[k].p; } ch.forEach(c => g.clip(new Path2D(c.d))); };
  pic.shapes.forEach(sh => {
    g.save(); if (sh.k >= 0) clipChain(sh.k);
    const p = new Path2D(sh.d);
    if (!sh.line) { const v = sh.ri + 1; g.fillStyle = `rgb(${v & 255},${v >> 8},137)`; g.fill(p); g.lineWidth = 3.2; }
    else g.lineWidth = sh.w + .6;
    g.strokeStyle = '#000'; g.stroke(p); g.restore();
  });
  const data = g.getImageData(0, 0, MAPN, MAPN).data, N = MAPN * MAPN, id = new Int32Array(N);
  for (let i = 0; i < N; i++) { const r = data[i*4], gg = data[i*4+1], b = data[i*4+2]; id[i] = b === 137 ? (r | (gg << 8)) : 0; }
  const D = new Float32Array(N); const W = MAPN;
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = y*W + x; D[i] = (id[i] === 0 || x === 0 || y === 0 || x === W-1 || y === W-1) ? 0 : 1e9; }
  const S2 = 1.4142;
  for (let y = 1; y < W - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y*W + x; if (!D[i]) continue; const v = id[i];
    const c = (j, w) => { const d = id[j] === v ? D[j] + w : w * .5; if (d < D[i]) D[i] = d; };
    c(i - 1, 1); c(i - W, 1); c(i - W - 1, S2); c(i - W + 1, S2); }
  for (let y = W - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) { const i = y*W + x; if (!D[i]) continue; const v = id[i];
    const c = (j, w) => { const d = id[j] === v ? D[j] + w : w * .5; if (d < D[i]) D[i] = d; };
    c(i + 1, 1); c(i + W, 1); c(i + W + 1, S2); c(i + W - 1, S2); }
  // connected pieces
  const seen = new Uint8Array(N), labels = [], best = new Float32Array(pic.regions.length), stack = new Int32Array(N);
  for (let i0 = 0; i0 < N; i0++) {
    if (seen[i0] || !id[i0]) continue;
    const v = id[i0]; let sp = 0, mx = -1, mi = i0, cnt = 0; stack[sp++] = i0; seen[i0] = 1;
    while (sp) { const i = stack[--sp]; cnt++; if (D[i] > mx) { mx = D[i]; mi = i; }
      const x = i % W; const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W];
      for (const j of nb) if (j >= 0 && j < N && !seen[j] && id[j] === v) { seen[j] = 1; stack[sp++] = j; } }
    const ri = v - 1; if (ri >= pic.regions.length) continue;
    const r = mx / sc; if (r > best[ri]) best[ri] = r;
    if (r >= MINR) labels.push({ ri, x: (mi % W + .5) / sc, y: (Math.floor(mi / W) + .5) / sc, r });
  }

  // keep at most 3 labels per region, biggest first, and drop small extras
  const byR = {}; labels.sort((a, b) => b.r - a.r).forEach(l => { const a = byR[l.ri] || (byR[l.ri] = []); if (a.length < 12) a.push(l); });
  pic.labels = [].concat(...Object.values(byR));
  pic.best = best; pic.idmap = id;
  return pic;
}

// which region is under a point (picture units). taps on an outline snap to the nearest space
function regionAt(pic, x, y) {
  const sc = MAPN / 1000, cx = Math.floor(x * sc), cy = Math.floor(y * sc), id = pic.idmap;
  for (let r = 0; r <= 7; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
    const px = cx + dx, py = cy + dy; if (px < 0 || py < 0 || px >= MAPN || py >= MAPN) continue;
    const v = id[py * MAPN + px]; if (v) return v - 1;
  }
  return -1;
}
