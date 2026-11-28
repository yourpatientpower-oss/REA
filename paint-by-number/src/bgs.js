// ---------- helpers for curves and tubes ----------
function sample(pts, per = 8, closed = false) {
  const out = [], n = pts.length, g = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    for (let j = 0; j < per; j++) {
      const t = j / per, t2 = t*t, t3 = t2*t;
      out.push([0, 1].map(k => 0.5 * ((2*p1[k]) + (-p0[k] + p2[k])*t + (2*p0[k] - 5*p1[k] + 4*p2[k] - p3[k])*t2 + (-p0[k] + 3*p1[k] - 3*p2[k] + p3[k])*t3)));
    }
  }
  if (!closed) out.push(pts[n - 1].slice());
  return out;
}
// closed outline around a center line with width w0 -> w1
function tubePts(pts, w0, w1 = w0, per = 8) {
  const s = sample(pts, per), L = [], R = [];
  for (let i = 0; i < s.length; i++) {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (s.length - 1)) / 2;
    L.push([s[i][0] - dy / len * w, s[i][1] + dx / len * w]); R.push([s[i][0] + dy / len * w, s[i][1] - dx / len * w]);
  }
  return L.concat(R.reverse());
}
const tube = (pts, w0, w1, per) => poly(tubePts(pts, w0, w1, per));
function shrink(pts, f, c) {
  if (!c) { c = [0, 0]; pts.forEach(p => { c[0] += p[0] / pts.length; c[1] += p[1] / pts.length; }); }
  return pts.map(p => [c[0] + (p[0] - c[0]) * f, c[1] + (p[1] - c[1]) * f]);
}
function crescent(cx, cy, r, d, r2) {
  r2 = r2 || r; const x = (r*r - r2*r2 + d*d) / (2*d), y = Math.sqrt(Math.max(1, r*r - x*x));
  const a1 = Math.atan2(-y, x) * 180 / Math.PI, a2 = Math.atan2(y, x) * 180 / Math.PI;
  const b1 = Math.atan2(-y, x - d) * 180 / Math.PI, b2 = Math.atan2(y, x - d) * 180 / Math.PI;
  const p = new Pb().m(cx + x, cy - y).arc(cx, cy, r, a1, a2 - 360);
  p.arc(cx + d, cy, r2, b2, b1 + 360);
  return p.z();
}
function bumpy(cx, cy, rx, ry, n, amp, flatBottom = 0) { // cloud / wool outline
  const pts = []; const m = n * 6;
  for (let i = 0; i < m; i++) {
    const a = i / m * Math.PI * 2; let r = 1 + amp * Math.abs(Math.sin(a * n / 2));
    let y = Math.sin(a) * ry * r; if (flatBottom && y > ry * flatBottom) y = ry * flatBottom + (y - ry * flatBottom) * 0.15;
    pts.push([cx + Math.cos(a) * rx * r, cy + y]);
  }
  return smooth(pts);
}
function cloud(cx, cy, w, c = 'snow') { F(bumpy(cx, cy, w, w * 0.42, 7, 0.22, 0.5), c); }
function zig(x0, x1, y, amp, n) { const p = []; for (let i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, y + (i % 2 ? -amp : amp)]); return p; }
function waves(y, amp, cycles, ph = 0, x0 = -60, x1 = 1060, n) {
  n = n || Math.max(8, Math.round(cycles * 6)); const p = [];
  for (let i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, y + amp * Math.sin(Math.PI * 2 * cycles * i / n + ph)]);
  return p;
}
// band between two polylines (top left->right, bottom left->right)
function band(top, bot) { return poly(top.concat(bot.slice().reverse())); }
function sband(top, bot) { // smooth band
  const p = smoothInto(new Pb(), top, false, 1, true); smoothInto(p, bot.slice().reverse(), false, 1, false); return p.z();
}

// ---------- backgrounds ----------
function solid(c) { PSTYLE = 'soft'; F(rect(-20, -20, 1040, 1040), c); }
function sunburst(cx, cy, o) {
  const rings = o.rings, segs = o.segs, cols = o.cols;
  for (let j = rings.length - 1; j >= 0; j--) {
    const r1 = j === rings.length - 1 ? 1600 : rings[j + 1], r0 = rings[j], n = segs[j], off = (o.rot || -90) + (j % 2 ? 180 / n : 0);
    if (n <= 1) { F(circ(cx, cy, r1), cyc(cols[j], 0)); continue; }
    for (let i = 0; i < n; i++) F(sector(cx, cy, r0, r1, off + i * 360 / n, off + (i + 1) * 360 / n), cyc(cols[j], i));
  }
  if (rings[0] > 0) F(circ(cx, cy, rings[0]), o.center || cols[0][0]);
}
function rays(cx, cy, n, cols, r0 = 0, rot = -90) { for (let i = 0; i < n; i++) F(sector(cx, cy, r0, 1600, rot + i * 360 / n, rot + (i + 1) * 360 / n), cyc(cols, i)); }
function mosaic(x, y, w, h, depth, cols, o = {}) {
  const min = o.min || 90;
  const go = (x, y, w, h, d) => {
    if (d <= 0 || (w < min * 2 && h < min * 2)) {
      const c1 = pick(cols); let c2 = pick(cols); if (c2 === c1) c2 = cyc(cols, cols.indexOf(c1) + 1);
      if (o.diag !== false && rnd() < (o.diag || 0.45) && w > min && h > min) {
        if (rnd() < .5) { F(poly([[x, y], [x + w, y], [x, y + h]]), c1); F(poly([[x + w, y], [x + w, y + h], [x, y + h]]), c2); }
        else { F(poly([[x, y], [x + w, y + h], [x, y + h]]), c1); F(poly([[x, y], [x + w, y], [x + w, y + h]]), c2); }
      } else F(rect(x, y, w, h), c1);
      return;
    }
    if ((w > h && w >= min * 2) || h < min * 2) { const s = w * rr(.35, .65); go(x, y, s, h, d - 1); go(x + s, y, w - s, h, d - 1); }
    else { const s = h * rr(.35, .65); go(x, y, w, s, d - 1); go(x, y + s, w, h - s, d - 1); }
  };
  go(x, y, w, h, depth);
}
function sky(top, bands, c) { // horizontal soft bands, top color then bands of colors
  F(rect(-20, -20, 1040, 1040), top);
  bands.forEach((b, i) => F(hill(waves(b[0], b[2] ?? 14, b[3] ?? 1.5, i * 1.7)), b[1]));
}
function hills(list) { list.forEach((h, i) => F(hill(waves(h[0], h[2] ?? 30, h[3] ?? 1, h[4] ?? i * 2.1)), h[1])); }
function sunsetRings(cx, cy, radii, cols) { for (let i = radii.length - 1; i >= 0; i--) F(circ(cx, cy, radii[i]), cyc(cols, i)); }
function sun(cx, cy, r, c = 'yellow', rayc, n = 12) {
  if (rayc) for (let i = 0; i < n; i++) { const a = i * 360 / n; const [x0, y0] = pol(r * 1.15, a - 9, cx, cy), [x1, y1] = pol(r * 1.15, a + 9, cx, cy), [x2, y2] = pol(r * 1.75, a, cx, cy); F(poly([[x0, y0], [x2, y2], [x1, y1]]), rayc); }
  F(circ(cx, cy, r), c);
}
// place n items without overlap; fn(x, y, i). avoid(x,y) -> true to skip
function scatter(n, minDist, fn, avoid, box = [70, 70, 930, 930]) {
  const pts = []; let tries = 0;
  while (pts.length < n && tries < n * 200) {
    tries++; const x = rr(box[0], box[2]), y = rr(box[1], box[3]);
    if (avoid && avoid(x, y)) continue;
    if (pts.some(p => Math.hypot(p[0] - x, p[1] - y) < minDist)) continue;
    pts.push([x, y]);
  }
  pts.forEach((p, i) => fn(p[0], p[1], i));
}
const outside = (cx, cy, r) => (x, y) => Math.hypot(x - cx, y - cy) < r;
const inBox = (x0, y0, x1, y1) => (x, y) => x > x0 && x < x1 && y > y0 && y < y1;

// ---------- frames ----------
function frame(o = {}) {
  const w = o.w || 42, cols = o.cols || ['plum', 'lavender'], n = o.n || 6, cc = o.corner || cols[0];
  const seg = (x, y, W, H, horiz) => { for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n; F(horiz ? rect(x + W*t0, y, W*(t1 - t0), H) : rect(x, y + H*t0, W, H*(t1 - t0)), cyc(cols, i)); } };
  if (o.plain) { F(rect(-10, -10, 1020, w + 10), cols[0]); F(rect(-10, 1000 - w, 1020, w + 10), cols[0]); F(rect(-10, w, w + 10, 1000 - 2*w), cols[0]); F(rect(1000 - w, w, w + 10, 1000 - 2*w), cols[0]); }
  else { seg(w, -10, 1000 - 2*w, w + 10, true); seg(w, 1000 - w, 1000 - 2*w, w + 10, true); seg(-10, w, w + 10, 1000 - 2*w, false); seg(1000 - w, w, w + 10, 1000 - 2*w, false); }
  if (!o.plain) [[0, 0], [1000 - w, 0], [0, 1000 - w], [1000 - w, 1000 - w]].forEach(([x, y]) => {
    F(rect(x - (x ? 0 : 10), y - (y ? 0 : 10), w + 10, w + 10), cc);
    if (o.gem) F(poly([[x + w/2, y + 6], [x + w - 6, y + w/2], [x + w/2, y + w - 6], [x + 6, y + w/2]]), o.gem);
  });
  if (o.inner) { L(rect(w + 10, w + 10, 1000 - 2*w - 20, 1000 - 2*w - 20), 2); }
}
// a frame made of a repeated motif along the edges, fn(x, y, i, rot)
function motifBorder(n, inset, fn) {
  const span = 1000 - 2 * inset; let i = 0;
  for (let k = 0; k < n; k++) { const t = inset + span * k / n; fn(t, inset, i++, 0); }
  for (let k = 0; k < n; k++) { const t = inset + span * k / n; fn(1000 - inset, t, i++, 90); }
  for (let k = 0; k < n; k++) { const t = 1000 - inset - span * k / n; fn(t, 1000 - inset, i++, 180); }
  for (let k = 0; k < n; k++) { const t = 1000 - inset - span * k / n; fn(inset, t, i++, 270); }
}

// ---------- mandalas ----------
// rings: outermost first. each {r, n, type, cols, w, off}
function mandala(cx, cy, rings, center) {
  rings.forEach((g, j) => {
    const n = g.n, off = (g.off ?? -90) + (g.half ? 180 / n : 0);
    for (let i = 0; i < n; i++) {
      const a = off + i * 360 / n, c = cyc(g.cols, i);
      const ri = g.r0 ?? g.r * 0.35;
      if (g.type === 'petal') { const [x0, y0] = pol(ri, a, cx, cy), [x1, y1] = pol(g.r, a, cx, cy); F(leafP(x0, y0, x1, y1, (g.r - ri) * (g.w || .3), g.round ?? 0.3), c); }
      else if (g.type === 'round') { const m = (ri + g.r) / 2; at(...pol(m, a, cx, cy), 1, a + 90, () => F(ell(0, 0, (g.r - ri) * (g.w || .35), (g.r - ri) / 2), c)); }
      else if (g.type === 'dot') { F(circ(...pol(g.r, a, cx, cy), g.w || 20), c); }
      else if (g.type === 'heart') { at(...pol(g.r, a, cx, cy), 1, a - 90, () => F(heartP(0, 0, g.w || 30), c)); }
      else if (g.type === 'star') { at(...pol(g.r, a, cx, cy), 1, a + 90, () => F(starP(0, 0, g.w || 30, (g.w || 30) * .45, 5), c)); }
      else if (g.type === 'band') { F(sector(cx, cy, ri, g.r, a, a + 360 / n), c); }
      else if (g.type === 'arch') { const a0 = a - 180 / n, a1 = a + 180 / n; const p = new Pb(); const s = pol(ri, a0, cx, cy); p.m(s[0], s[1]); const t0 = pol(g.r * .82, a0, cx, cy); p.l(t0[0], t0[1]); const tip = pol(g.r, a, cx, cy), t1 = pol(g.r * .82, a1, cx, cy); p.q(...pol(g.r * 1.02, a0 + 2, cx, cy), tip[0], tip[1]); p.q(...pol(g.r * 1.02, a1 - 2, cx, cy), t1[0], t1[1]); const e = pol(ri, a1, cx, cy); p.l(e[0], e[1]); F(p.z(), c); }
      else if (g.type === 'kite') { const m = pol((ri + g.r) / 2, a - 180 / n * (g.w || .6), cx, cy), m2 = pol((ri + g.r) / 2, a + 180 / n * (g.w || .6), cx, cy); F(poly([pol(ri, a, cx, cy), m, pol(g.r, a, cx, cy), m2]), c); }
      else if (g.type === 'leaf') { const [x0, y0] = pol(ri, a, cx, cy), [x1, y1] = pol(g.r, a, cx, cy); F(leafP(x0, y0, x1, y1, (g.r - ri) * (g.w || .25), 0), c); }
    }
    if (g.disc) F(circ(cx, cy, g.disc[0]), g.disc[1]);
  });
  if (center) center();
}
// random themed mandala, k = difficulty 0..1
function autoMandala(cx, cy, R, pal, k, center) {
  const types = ['petal', 'round', 'arch', 'kite', 'petal', 'leaf'];
  const nr = 3 + Math.round(k * 3), rings = []; let r = R;
  for (let j = 0; j < nr; j++) {
    const t = j === 0 ? pick(['arch', 'petal', 'round']) : pick(types);
    const n = pick([8, 10, 12, 16].filter(v => v <= 8 + k * 10 + 1)) || 8;
    const c2 = [pal[(j * 2) % pal.length], pal[(j * 2 + 1) % pal.length]];
    rings.push({ r, n, type: t, cols: rnd() < .5 ? c2 : [c2[0]], half: j % 2 === 1, w: t === 'round' ? .32 : t === 'kite' ? .7 : .3, r0: r * (j === nr - 1 ? .45 : .55) });
    r *= j === 0 ? .78 : .72;
    rings.push({ r: r * 1.02, n: 1, type: 'none', cols: [], disc: [r, pal[(j + 3) % pal.length]] });
  }
  mandala(cx, cy, rings, center);
}
