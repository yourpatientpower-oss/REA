// ---------- composition helpers ----------
const lerp = (a, b, k) => a + (b - a) * k;
const kn = (a, b, k) => Math.round(lerp(a, b, k));
// stained-glass sunburst behind a centerpiece. pairs: [['lemon','yellow'], ['sky','ice'], ...]
function burstBg(cx, cy, pairs, k, o = {}) {
  PSTYLE = 'glass';
  const nr = kn(2, 4, k) + (o.extra || 0), radii = [o.r0 ?? 130];
  for (let i = 1; i < nr; i++) radii.push(radii[i - 1] + (o.step ?? lerp(240, 150, k)));
  const segs = radii.map((r, i) => i === 0 && o.solidCenter ? 1 : kn(8, 12, k) + i * kn(2, 6, k));
  sunburst(cx, cy, { rings: radii, segs, cols: radii.map((r, i) => cyc(pairs, i)), rot: o.rot });
}
const mosaicBg = (cols, k, box) => (PSTYLE = 'glass', mosaic)(...(box || [0, 0, 1000, 1000]), kn(3, 7, k), cols, { min: lerp(190, 85, k) });
const frameK = (cols, k, gem, o = {}) => frame(Object.assign({ cols, n: kn(3, 8, k), gem }, o));
function dotsBg(c, dotFn, n, minD, avoid) { solid(c); scatter(n, minD, (x, y, i) => dotFn(x, y, i), avoid); }
function skyScene(o) {
  PSTYLE = 'soft';
  F(rect(-20, -20, 1040, 1040), o.sky || 'sky');
  if (o.rings) sunsetRings(o.rings[0], o.rings[1], o.rings[2], o.rings[3]);
  if (o.sun) sun(o.sun[0], o.sun[1], o.sun[2], o.sun[3] || 'yellow', o.sun[4], o.sun[5]);
  if (o.moon) moon(...o.moon);
  (o.clouds || []).forEach(c => cloud(c[0], c[1], c[2], c[3] || 'snow'));
  (o.hills || []).forEach((h, i) => F(hill(waves(h[0], h[2] ?? 30, h[3] ?? 1, h[4] ?? i * 2.1)), h[1]));
}
function grid(n, cols, fns, s, o = {}) { // tiles with a motif each
  const m = o.margin ?? 42, w = (1000 - 2 * m) / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = m + i * w, y = m + j * w, idx = j * n + i;
    F(rect(x, y, w, w), cyc(cols, i + j));
    if (o.inner) F(rrect(x + w * .08, y + w * .08, w * .84, w * .84, w * .12), cyc(o.inner, i + j + 1));
    at(x + w / 2, y + w / 2, s * w / 300, () => cyc(fns, idx)());
  }
}
function ring(n, R, cx, cy, fn, rotate) { for (let i = 0; i < n; i++) { const a = -90 + i * 360 / n; at(...pol(R, a, cx, cy), 1, rotate ? a + 90 : 0, () => fn(i)); } }
function starsSky(n, cols, avoid, box) { scatter(n, 90, (x, y, i) => F(starP(x, y, rr(20, 30), 10, 5, -90 + rr(-15, 15)), cyc(cols, i)), avoid, box || [70, 70, 930, 500]); }
function snowfall(n, avoid, box) { scatter(n, 110, (x, y, i) => at(x, y, rr(.4, .5), rr(0, 30), () => snowflake('snow', 'ice')), avoid, box); }
function fence(y, c = 'snow', n = 12, h = 120) {
  F(rect(-20, y + h * .3, 1040, 22), c); F(rect(-20, y + h * .7, 1040, 22), c);
  for (let i = 0; i < n; i++) { const x = -10 + i * 1020 / n + 20; F(poly([[x, y + h], [x, y + 14], [x + 22, y - 10], [x + 44, y + 14], [x + 44, y + h]]), c); }
}
function skyline(y, cols, k, winC = 'lemon') {
  let x = -20; let i = 0;
  while (x < 1020) { const w = rr(80, 150), h = rr(120, 320); F(rect(x, y - h, w, h + 400), cyc(cols, i));
    if (k > .3) for (let wy = y - h + 24; wy < y - 30; wy += 56) for (let wx = x + 16; wx < x + w - 34; wx += 40) F(rect(wx, wy, 22, 30), winC);
    x += w; i++; }
}
function branch(pts, w = 22, c = 'brown') { F(tube(pts, w, w * .5), c); }
function snowHill(y, c = 'snow', amp = 30) { F(hill(waves(y, amp, 1, rr(0, 3))), c); }
// ---------- extra motifs ----------
function hummingbird(o = {}) {
  const body = o.body || 'teal', wing = o.wing || 'aqua', throat = o.throat || 'rose';
  F(poly([[-50, 20], [-120, 70], [-110, 40], [-128, 30]]), o.tail || body);
  F(smooth([[-40, -40], [-100, -140], [-60, -150], [-10, -70], [10, -40]], .8), wing);
  F(smooth([[-60, 30], [-20, -20], [30, -40], [60, -44], [70, -24], [40, 10], [0, 30]]), body);
  F(smooth([[30, -20], [60, -36], [66, -18], [44, 6], [20, 10]]), throat);
  F(circ(52, -50, 22), body); F(circ(58, -54, 5), 'black');
  F(poly([[70, -54], [150, -46], [70, -44]]), 'charcoal');
  F(smooth([[-20, -30], [-40, -120], [10, -130], [20, -40]], .8), o.wing2 || wing);
}
function strawberry(c = 'red') {
  const d = smooth([[0, 90], [-50, 30], [-62, -30], [-30, -56], [0, -50], [30, -56], [62, -30], [50, 30]], .8);
  F(d, c); [[-30, -20], [0, -10], [30, -20], [-20, 20], [20, 20], [0, 50], [-40, 0], [40, 0]].forEach(p => F(ell(p[0], p[1], 4, 7), 'lemon'));
  [160, 125, 90, 55, 20].forEach((a, i) => F(leafP(0, -54, ...pol(46, a, 0, -54), 10, .2), i % 2 ? 'green' : 'leaf'));
  F(tube([[0, -56], [4, -80]], 8), 'leaf');
}
function pencil(c = 'yellow') {
  F(rect(-20, -90, 40, 150), c); L(polyline([[-7, -90], [-7, 60]]), 2); L(polyline([[7, -90], [7, 60]]), 2);
  F(rrect(-20, -120, 40, 26, 8), 'pink'); F(rect(-22, -98, 44, 14), 'silver');
  F(poly([[-20, 60], [20, 60], [0, 110]]), 'tan'); F(poly([[-7, 88], [7, 88], [0, 110]]), 'charcoal');
}
function books(cols = ['red', 'blue', 'green']) {
  F(rrect(-120, 40, 240, 50, 6), cols[0]); F(rect(-120, 52, 16, 26), 'gold');
  F(rrect(-100, -10, 210, 50, 6), cols[1]); F(rect(90, 2, 14, 26), 'gold');
  F(rrect(-110, -60, 220, 50, 6), cols[2]); F(rect(-110, -48, 16, 26), 'gold');
}
function cherryBranch(k, fc = 'pink', fc2 = 'blush') {
  branch([[-60, 900], [200, 640], [420, 460], [700, 300], [1060, 180]], 34, 'chocolate');
  branch([[420, 460], [520, 600], [640, 680]], 18, 'chocolate'); branch([[700, 300], [760, 160], [820, 80]], 16, 'chocolate');
  const spots = [[150, 690], [290, 560], [380, 430], [520, 610], [630, 680], [600, 330], [760, 180], [820, 90], [900, 230], [470, 470], [700, 380], [260, 650]].slice(0, kn(6, 12, k));
  spots.forEach((p, i) => at(p[0], p[1], .5, i * 20, () => flower({ n: 5, pc: i % 2 ? fc : fc2, cc: 'rose', w: .55, round: 1, cr: .22 })));
}
function sled(c = 'red') { F(rrect(-120, -30, 240, 34, 14), c); L(curve([[-120, 40], [110, 40], [140, 20], [130, 0]]), 5); L(polyline([[-80, 4], [-80, 40]]), 4); L(polyline([[60, 4], [60, 40]]), 4); }
function heartsBorder(c, n) { motifBorder(n, 21, (x, y, i) => F(heartP(x, y, 16), cyc(c, i))); }
