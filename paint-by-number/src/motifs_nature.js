// ---------- Nature motifs. Local coordinates roughly -100..100, place with at() ----------
function leaf(c = 'leaf', len = 100, w = 30, vein = true) {
  F(leafP(0, 0, 0, -len, w), c);
  if (vein && len > 50) L(curve([[0, -6], [len * .03, -len * .5], [0, -len * .82]]), 2);
}
function spikyLeaf(c = 'forest', len = 110, w = 34) {
  const pts = [[0, 0]], n = 4;
  for (let i = 1; i <= n; i++) { const t = i / (n + 1), y = -len * t, ww = w * Math.sin(Math.PI * t) * 1.1; pts.push([ww * .7, y + len * .06], [ww, y - len * .05]); }
  pts.push([0, -len]);
  for (let i = n; i >= 1; i--) { const t = i / (n + 1), y = -len * t, ww = w * Math.sin(Math.PI * t) * 1.1; pts.push([-ww, y - len * .05], [-ww * .7, y + len * .06]); }
  F(poly(pts), c); L(polyline([[0, -4], [0, -len * .85]]), 2);
}
function holly(x = 0, y = 0, s = 1) {
  at(x, y, s, () => { at(0, 0, 1, -50, () => spikyLeaf('forest')); at(0, 0, 1, 50, () => spikyLeaf('leaf')); [[-12, -4], [12, -4], [0, 14]].forEach(([a, b]) => F(circ(a, b, 14), 'red')); });
}
function flower(o = {}) {
  const n = o.n ?? 6, Ln = o.len ?? 100, w = o.w ?? .42, cs = [].concat(o.pc ?? 'pink'), rot = o.rot ?? -90, rd = o.round ?? .7, cr = o.cr ?? .28;
  if (o.back) for (let i = 0; i < n; i++) { const a = rot + 180 / n + i * 360 / n, [x, y] = pol(Ln * .9, a); F(leafP(0, 0, x, y, Ln * w * .9, rd), cyc([].concat(o.back), i)); }
  for (let i = 0; i < n; i++) { const a = rot + i * 360 / n, [x, y] = pol(Ln, a); F(leafP(0, 0, x, y, Ln * w, rd), cyc(cs, i)); }
  if (o.inner) for (let i = 0; i < n; i++) { const a = rot + i * 360 / n, [x, y] = pol(Ln * .55, a); F(leafP(0, 0, x, y, Ln * w * .45, rd), o.inner); }
  if (o.ring) F(circ(0, 0, Ln * cr * 1.4), o.ring);
  F(circ(0, 0, Ln * cr), o.cc ?? 'yellow');
  if (o.cc2) F(circ(0, 0, Ln * cr * .5), o.cc2);
}
const daisy = (pc = 'snow', cc = 'yellow') => flower({ n: 12, pc, cc, w: .2, round: .9, cr: .26 });
function rose(o = {}) {
  const c1 = o.c1 || 'red', c2 = o.c2 || 'crimson', c3 = o.c3 || c1;
  if (o.leaves !== false) [[-150], [-30], [90]].forEach(([a]) => at(...pol(70, a), 1, a + 90, () => leaf(o.lc || 'leaf', 70, 26)));
  for (let i = 0; i < 5; i++) F(circ(...pol(46, -90 + i * 72), 50), c1);
  for (let i = 0; i < 5; i++) F(circ(...pol(28, -54 + i * 72), 38), c2);
  for (let i = 0; i < 3; i++) F(circ(...pol(14, i * 120 - 30), 26), c3);
  F(circ(0, 0, 18), c2);
  L(curve([[0, 0], [6, -6], [0, -12], [-10, -4], [-6, 10], [10, 12], [18, -2]]), 2.5);
}
function tulip(c = 'red', c2, stem = true, lc = 'leaf') {
  c2 = c2 || c;
  if (stem) { F(tube([[0, -40], [2, 40], [0, 110]], 12), lc); at(0, 95, 1, -35, () => leaf('green', 80, 22, false)); at(0, 105, 1, 38, () => leaf('green', 70, 20, false)); }
  F(smooth([[-38, -70], [-26, -108], [-6, -86], [0, -110], [6, -86], [26, -108], [38, -70], [32, -38], [0, -22], [-32, -38]]), c2);
  F(smooth([[-24, -40], [-18, -82], [0, -106], [18, -82], [24, -40], [0, -24]]), c);
}
function sunflower(o = {}) {
  flower({ n: 14, len: 100, w: .24, pc: o.pc || 'yellow', back: o.back || 'gold', round: .5, cr: .36, cc: o.cc || 'brown', cc2: o.cc2 || 'chocolate' });
  clip(circ(0, 0, 36), () => { for (let i = -3; i <= 3; i++) { L(polyline([[i * 12 - 40, -40], [i * 12 + 40, 40]]), 1.6); L(polyline([[i * 12 + 40, -40], [i * 12 - 40, 40]]), 1.6); } }, false);
}
function poppy(c = 'red', cc = 'black') {
  for (let i = 0; i < 4; i++) at(...pol(42, -45 + i * 90), 1, i * 90 + 45, () => F(bumpy(0, 0, 50, 46, 5, .05), c));
  F(circ(0, 0, 24), cc);
  for (let i = 0; i < 8; i++) F(circ(...pol(30, i * 45), 6), cc);
}
function hibiscus(c = 'pink', c2 = 'rose', cc = 'yellow') {
  for (let i = 0; i < 5; i++) { const a = -90 + i * 72; at(...pol(50, a), 1, a + 90, () => F(smooth([[0, 46], [-44, 10], [-50, -30], [-26, -54], [0, -46], [26, -56], [50, -28], [44, 10]]), c)); }
  F(starP(0, 0, 40, 18, 5, -90), c2);
  F(tube([[0, 0], [20, -40], [40, -70]], 8), cc);
  [[40, -76], [52, -66], [30, -82], [48, -84]].forEach(p => F(circ(p[0], p[1], 7), cc));
}
function lily(c = 'snow', c2 = 'lemon') {
  for (let i = 0; i < 6; i++) { const a = -90 + i * 60; const [x, y] = pol(100, a); F(leafP(0, 0, x, y, 30, .15), c); }
  for (let i = 0; i < 6; i++) { const a = -90 + i * 60; const [x, y] = pol(45, a); F(leafP(0, 0, x, y, 10, .2), c2); }
  for (let i = 0; i < 5; i++) { const a = -110 + i * 10; L(polyline([[0, 0], pol(60, a + 20 * (i - 2))]), 2); }
  F(circ(0, 0, 10), 'gold');
}
function daffodil(c = 'yellow', cup = 'orange') {
  for (let i = 0; i < 6; i++) { const a = -90 + i * 60, [x, y] = pol(95, a); F(leafP(0, 0, x, y, 30, .35), c); }
  F(bumpy(0, 0, 40, 40, 8, .08), cup); F(circ(0, 0, 22), 'gold');
}
function bud(c = 'pink', lc = 'leaf') { F(ell(0, -30, 22, 34), c); F(leafP(0, 0, -20, -40, 12), lc); F(leafP(0, 0, 20, -40, 12), lc); }
// a bouquet of flowers with leaves behind, fn per flower
function bouquet(cx, cy, s, kinds, k) {
  at(cx, cy, s, () => {
    for (let i = 0; i < 7; i++) { const a = -160 + i * 23; at(...pol(110, a), 1, a + 90, () => leaf(i % 2 ? 'leaf' : 'green', 100, 30)); }
    const spots = [[0, 0], [-95, 25], [95, 25], [-55, -70], [55, -70], [-120, -50], [120, -50], [0, -120]].slice(0, 5 + Math.round(k * 3));
    spots.forEach((p, i) => at(p[0], p[1], i === 0 ? .7 : .55, () => cyc(kinds, i)()));
  });
}
function butterfly(o = {}) {
  const w1 = o.w1 || 'blue', w2 = o.w2 || 'sky', w3 = o.w3 || 'yellow', b = o.body || 'charcoal';
  [1, -1].forEach(sd => at(0, 0, [sd, 1], () => {
    const up = [[4, -8], [30, -62], [80, -94], [114, -72], [106, -30], [62, -4], [10, 4]];
    const lo = [[4, 6], [60, 6], [92, 40], [74, 84], [32, 90], [8, 44]];
    F(smooth(up), w1); F(smooth(lo), w1);
    F(smooth(shrink(up, .58, [70, -48])), w2); F(smooth(shrink(lo, .55, [52, 48])), w2);
    F(circ(88, -60, 13), w3); F(circ(56, 52, 11), w3);
    if (o.detail) { F(circ(40, -28, 9), o.w4 || w3); F(circ(30, 26, 8), o.w4 || w3); }
  }));
  F(ell(0, 4, 9, 46), b); F(circ(0, -48, 11), b);
  L(curve([[-4, -56], [-14, -82], [-26, -98]])); L(curve([[4, -56], [14, -82], [26, -98]]));
  F(circ(-27, -100, 5), b); F(circ(27, -100, 5), b);
}
function bird(o = {}) {
  const body = o.body || 'blue', belly = o.belly || 'peach', wing = o.wing || 'navy', beak = o.beak || 'orange';
  F(poly([[-48, 2], [-120, -26], [-124, 6], [-54, 28]]), o.tail || wing);
  if (o.crest) F(poly([[32, -42], [44, -96], [64, -50]]), body);
  F(smooth([[-62, 10], [-40, -26], [10, -46], [46, -64], [78, -46], [76, -12], [44, 24], [0, 42], [-40, 34]]), body);
  F(smooth([[-22, 32], [12, 10], [50, 0], [70, -14], [62, 14], [32, 36], [0, 44]]), belly);
  if (o.mask) F(smooth([[62, -50], [84, -46], [80, -24], [62, -22], [54, -36]]), o.mask);
  F(smooth([[-60, 0], [-22, -24], [22, -18], [32, 2], [0, 22], [-42, 18]]), wing);
  L(curve([[-40, 4], [-10, 0], [18, -6]]), 2);
  F(poly([[76, -46], [106, -36], [76, -26]]), beak);
  F(circ(60, -42, 6), 'black');
  if (o.legs !== false) { L(polyline([[0, 40], [-4, 64], [-14, 72]]), 3); L(polyline([[16, 38], [14, 64], [26, 72]]), 3); }
}
const cardinal = () => bird({ body: 'red', belly: 'red', wing: 'crimson', tail: 'crimson', crest: true, mask: 'black', beak: 'orange' });
const robin = () => bird({ body: 'charcoal', belly: 'orange', wing: 'gray', beak: 'yellow' });
const bluebird = () => bird({ body: 'blue', belly: 'peach', wing: 'royal', beak: 'charcoal' });
function owl(o = {}) {
  const c = o.c || 'brown', b = o.belly || 'tan', w = o.wing || 'chocolate', e = o.eye || 'yellow';
  F(poly([[-64, -66], [-56, -116], [-24, -84]]), c); F(poly([[64, -66], [56, -116], [24, -84]]), c);
  F(smooth([[-60, -82], [0, -96], [60, -82], [80, 0], [60, 82], [0, 100], [-60, 82], [-80, 0]]), c);
  F(ell(0, 34, 46, 58), b);
  for (let r = 0; r < 3; r++) for (let i = -1; i <= 1; i++) L(arcLine(i * 24 + (r % 2) * 12 - 6, 10 + r * 24, 10, 20, 160), 2);
  [1, -1].forEach(sd => at(0, 0, [sd, 1], () => { F(smooth([[60, -24], [94, 30], [74, 86], [50, 40]]), w); F(circ(30, -44, 30), o.disc || 'cream'); F(circ(30, -44, 18), e); F(circ(30, -44, 9), 'black'); }));
  F(poly([[-10, -26], [10, -26], [0, -2]]), 'orange');
  F(ell(-20, 98, 14, 7), 'orange'); F(ell(20, 98, 14, 7), 'orange');
}
function cat(o = {}) {
  const c = o.c || 'charcoal', e = o.eye || 'lime';
  F(tube([[40, 96], [104, 84], [112, 20], [92, -12]], 18, 10), c);
  F(smooth([[-52, 100], [-64, 40], [-38, -24], [38, -24], [64, 40], [52, 100]]), c);
  if (o.chest) F(smooth([[-22, 96], [-26, 30], [0, -2], [26, 30], [22, 96]]), o.chest);
  F(poly([[-50, -82], [-52, -140], [-14, -106]]), c); F(poly([[50, -82], [52, -140], [14, -106]]), c);
  F(poly([[-44, -94], [-45, -126], [-24, -106]]), o.ear || 'pink'); F(poly([[44, -94], [45, -126], [24, -106]]), o.ear || 'pink');
  F(ell(0, -70, 56, 46), c);
  F(leafP(-40, -76, -10, -76, 12, .6), e); F(leafP(40, -76, 10, -76, 12, .6), e);
  L(polyline([[-25, -86], [-25, -66]]), 3); L(polyline([[25, -86], [25, -66]]), 3);
  F(poly([[-8, -58], [8, -58], [0, -48]]), 'pink');
  L(curve([[0, -48], [-8, -40], [-16, -44]]), 2); L(curve([[0, -48], [8, -40], [16, -44]]), 2);
  [[-1], [1]].forEach(([s]) => { L(polyline([[s * 20, -50], [s * 70, -60]]), 2); L(polyline([[s * 20, -46], [s * 72, -44]]), 2); });
  F(ell(-24, 98, 20, 10), c); F(ell(24, 98, 20, 10), c);
}
function bunny(o = {}) {
  const c = o.c || 'snow', p = o.inner || 'pink';
  at(-22, -112, 1, -12, () => { F(ell(0, 0, 18, 56), c); F(ell(0, 4, 9, 42), p); });
  at(22, -112, 1, 12, () => { F(ell(0, 0, 18, 56), c); F(ell(0, 4, 9, 42), p); });
  F(ell(0, 40, 60, 62), c); F(circ(-58, 70, 18), c);
  F(ell(0, -50, 46, 40), c);
  F(ell(-36, 96, 22, 12), c); F(ell(36, 96, 22, 12), c);
  if (o.belly) F(ell(0, 50, 34, 40), o.belly);
  F(circ(-17, -56, 6), 'black'); F(circ(17, -56, 6), 'black');
  F(heartP(0, -38, 8), 'pink');
  L(curve([[0, -32], [-8, -24], [-14, -28]]), 2); L(curve([[0, -32], [8, -24], [14, -28]]), 2);
  F(circ(-28, -36, 7), 'blush'); F(circ(28, -36, 7), 'blush');
}
function chick(o = {}) {
  const c = o.c || 'yellow';
  F(circ(0, 30, 62), c); F(circ(0, -48, 42), c);
  F(leafP(-50, 20, -92, 40, 18, .6), o.wing || 'gold'); F(leafP(50, 20, 92, 40, 18, .6), o.wing || 'gold');
  F(poly([[-10, -40], [10, -40], [0, -24]]), 'orange');
  F(circ(-15, -56, 6), 'black'); F(circ(15, -56, 6), 'black');
  F(circ(-26, -38, 6), 'blush'); F(circ(26, -38, 6), 'blush');
  L(polyline([[-20, 90], [-20, 104], [-34, 110]]), 3); L(polyline([[20, 90], [20, 104], [34, 110]]), 3);
  if (o.tuft) F(leafP(0, -86, 6, -112, 8), c);
}
function fish(o = {}) {
  const c = o.c || 'orange', s = o.s || 'snow', f = o.fin || c;
  F(poly([[-62, 0], [-116, -46], [-104, 0], [-116, 46]]), f);
  F(smooth([[-20, -36], [10, -72], [40, -40]]), f);
  F(smooth([[-10, 36], [10, 62], [30, 38]]), f);
  const body = smooth([[-74, 0], [-30, -44], [40, -42], [92, -6], [92, 8], [40, 42], [-30, 44]]);
  filled(body, c, () => { if (s) [-38, 14].forEach(x => F(sband([[x, -60], [x - 8, 0], [x, 60]], [[x + 22, -60], [x + 14, 0], [x + 22, 60]]), s)); });
  F(circ(62, -10, 11), 'snow'); F(circ(64, -10, 6), 'black');
}
function seaTurtle(o = {}) {
  const c = o.c || 'green', sh = o.shell || 'leaf', pl = o.plate || 'olive';
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => at(sx * 55, sy * (sy < 0 ? 40 : 50), 1, sx * (sy < 0 ? 50 : 140) * 1 - (sx > 0 ? 0 : 0), () => F(ell(0, -20, 18, sy < 0 ? 52 : 30), c)));
  F(circ(0, -96, 28), c); F(circ(-10, -104, 5), 'black'); F(circ(10, -104, 5), 'black');
  F(poly([[0, 90], [-12, 70], [12, 70]]), c);
  const shell = ell(0, 0, 66, 84);
  filled(shell, sh, () => {
    const hex = (x, y, r, col) => F(poly([0, 1, 2, 3, 4, 5].map(i => pol(r, i * 60 + 30, x, y))), col);
    hex(0, 0, 28, pl); for (let i = 0; i < 6; i++) hex(...pol(54, i * 60), 26, i % 2 ? pl : (o.plate2 || 'lime'));
  });
}
function shell(c1 = 'peach', c2 = 'pink') {
  const n = 7; for (let i = 0; i < n; i++) { const a0 = -160 + i * 140 / n, a1 = a0 + 140 / n; const [x, y] = pol(110, (a0 + a1) / 2, 0, 60); F(leafP(0, 60, x, y, 22, 1), i % 2 ? c1 : c2); }
  F(poly([[-22, 56], [22, 56], [14, 76], [-14, 76]]), c2);
}
function starfish(c = 'orange', dots = 'peach') { F(smooth(starPts(0, 0, 100, 42, 5), .5), c); for (let i = 0; i < 5; i++) { F(circ(...pol(55, -90 + i * 72), 9), dots); } F(circ(0, 0, 14), dots); }
function dragonfly(o = {}) {
  const w = o.w || 'sky', b = o.body || 'teal';
  [[-1], [1]].forEach(([s]) => { at(0, -20, [s, 1], -14, () => F(ell(60, 0, 62, 16), w)); at(0, 0, [s, 1], 14, () => F(ell(56, 0, 56, 14), o.w2 || w)); });
  F(circ(0, -44, 16), b); F(ell(0, -18, 12, 22), b); F(tube([[0, 0], [0, 60], [0, 120]], 12, 8), b);
}
function ladybug(c = 'red') {
  F(circ(0, -50, 26), 'black'); F(circ(0, 0, 60), c); L(polyline([[0, -60], [0, 60]]), 3);
  [[-30, -22], [30, -22], [-36, 16], [36, 16], [-16, 40], [16, 40]].forEach(p => F(circ(p[0], p[1], 11), 'black'));
}
function bee() {
  [[-1], [1]].forEach(([s]) => at(s * 20, -36, [s, 1], 30, () => F(ell(20, 0, 30, 18), 'ice')));
  const b = ell(0, 0, 56, 38); filled(b, 'yellow', () => [-24, 4, 32].forEach(x => F(rect(x, -60, 16, 120), 'black')));
  F(circ(-58, -4, 20), 'black'); F(poly([[56, -6], [76, 0], [56, 6]]), 'black');
}
function snail(c = 'tan', sc = 'caramel') {
  F(smooth([[-90, 40], [-70, 10], [30, 14], [70, 0], [96, -20], [100, 10], [80, 44]]), c);
  F(circ(0, -14, 52), sc); L(curve([[0, -14], [12, -14], [10, -30], [-8, -32], [-22, -12], [-12, 12], [16, 16], [36, -4], [34, -36], [10, -56]]), 3);
  L(polyline([[88, -16], [92, -50]]), 2.5); L(polyline([[98, -14], [110, -44]]), 2.5);
}
function pine(c = 'forest', c2, trunk = 'brown', tiers = 3) {
  F(rect(-12, 60, 24, 40), trunk);
  for (let i = 0; i < tiers; i++) { const t = -110 + i * 50, b = -30 + i * 45, w = 50 + i * 22; F(poly([[0, t], [w, b], [-w, b]]), i % 2 && c2 ? c2 : c); }
}
function roundTree(c = 'green', c2 = 'leaf', trunk = 'brown') {
  F(tube([[0, 110], [0, 40], [-4, 0]], 22, 14), trunk);
  F(bumpy(0, -40, 80, 70, 7, .14), c); F(bumpy(-16, -54, 46, 40, 6, .12), c2);
}
function palm(o = {}) {
  F(tube([[0, 130], [10, 60], [14, 0], [6, -70]], 24, 14), o.trunk || 'caramel');
  for (let i = -2; i <= 2; i++) L(polyline([[-10 + i * 3, 30 + i * 30], [22 + i * 2, 24 + i * 30]]), 2);
  for (let i = 0; i < 6; i++) { const a = -170 + i * 32 + (i > 2 ? 10 : 0); const [x, y] = pol(95, a, 6, -70); F(leafP(6, -70, x, y + 30, 22, .2), i % 2 ? 'green' : 'leaf'); }
  F(circ(-6, -60, 10), 'chocolate'); F(circ(14, -58, 10), 'chocolate');
}
function cactus(c = 'green', fl = 'pink') {
  F(rrect(-24, -100, 48, 210, 24), c);
  F(tube([[-24, 20], [-60, 20], [-64, -40]], 30), c); F(tube([[24, -10], [58, -10], [62, -60]], 28), c);
  L(polyline([[0, -90], [0, 100]]), 2); F(flowerPath(), fl);
  function flowerPath() { return bumpy(0, -104, 18, 14, 5, .2); }
}
function mushroom(cap = 'red', dot = 'snow') {
  F(rrect(-22, -10, 44, 70, 16), 'cream');
  const capD = new Pb().m(-80, 0).c(-80, -90, 80, -90, 80, 0).l(-80, 0).z();
  filled(capD, cap, () => [[-40, -26], [10, -46], [44, -18], [-6, -14]].forEach(p => F(circ(p[0], p[1], 12), dot)));
}
function apple(c = 'red', o = {}) {
  F(tube([[0, -64], [4, -86], [10, -96]], 8), 'brown');
  at(10, -84, 1, 60, () => F(leafP(0, 0, 0, -46, 15), o.leaf || 'leaf'));
  F(smooth([[0, -56], [40, -74], [78, -36], [70, 34], [30, 72], [0, 62], [-30, 72], [-70, 34], [-78, -36], [-40, -74]]), c);
  F(ell(-36, -24, 10, 20), o.shine || 'blush');
}
function pear(c = 'lime') {
  F(tube([[0, -86], [6, -110]], 8), 'brown');
  F(smooth([[0, -88], [26, -74], [34, -30], [66, 20], [56, 74], [0, 90], [-56, 74], [-66, 20], [-34, -30], [-26, -74]]), c);
}
function acorn(o = {}) {
  F(smooth([[-48, -6], [48, -6], [44, 40], [0, 92], [-44, 40]]), o.nut || 'caramel');
  const cap = new Pb().m(-62, 0).c(-62, -70, 62, -70, 62, 0).c(30, 10, -30, 10, -62, 0).z();
  filled(cap, o.cap || 'brown', () => { for (let i = -6; i <= 6; i++) { L(polyline([[i * 18 - 40, -60], [i * 18 + 40, 20]]), 1.6); L(polyline([[i * 18 + 40, -60], [i * 18 - 40, 20]]), 1.6); } });
  F(tube([[0, -52], [4, -70], [14, -78]], 8), 'brown');
}
function mapleLeaf(c = 'orange') {
  const pts = [[0, 100], [6, 50], [52, 58], [44, 34], [96, -4], [76, -14], [90, -60], [50, -50], [42, -72], [16, -40], [26, -100], [10, -88], [0, -112], [-10, -88], [-26, -100], [-16, -40], [-42, -72], [-50, -50], [-90, -60], [-76, -14], [-96, -4], [-44, 34], [-52, 58], [-6, 50]];
  F(poly(pts), c); L(polyline([[0, 96], [0, -90]]), 2); L(polyline([[0, 20], [62, -36]]), 2); L(polyline([[0, 20], [-62, -36]]), 2);
}
function oakLeaf(c = 'rust') {
  const pts = [[0, 100]]; for (let i = 0; i < 5; i++) pts.push([22 + i * 2, 70 - i * 36], [44 - i * 4, 54 - i * 36]);
  pts.push([0, -110]); for (let i = 4; i >= 0; i--) pts.push([-44 + i * 4, 54 - i * 36], [-22 - i * 2, 70 - i * 36]);
  F(smooth(pts, .9), c); L(polyline([[0, 96], [0, -96]]), 2);
}
function wheat(c = 'wheat') {
  L(curve([[0, 120], [4, 40], [0, -40]]), 3);
  for (let i = 0; i < 5; i++) { const y = -30 - i * 18; F(leafP(0, y, -20, y - 28, 9, .4), c); F(leafP(0, y, 20, y - 28, 9, .4), c); }
  F(leafP(0, -120, 0, -150, 9, .4), c);
}
function cornEar(o = {}) {
  at(0, 0, 1, () => { F(leafP(0, 100, -50, -40, 26, .1), o.husk || 'sage'); F(leafP(0, 100, 50, -30, 24, .1), o.husk2 || 'olive'); });
  const cob = smooth([[0, -110], [32, -70], [36, 20], [20, 80], [-20, 80], [-36, 20], [-32, -70]]);
  filled(cob, o.c || 'yellow', () => { for (let y = -110; y < 90; y += 18) for (let x = -40; x <= 40; x += 20) F(ell(x + ((y / 18) % 2 ? 10 : 0), y, 9, 8), cyc(o.kernels || ['gold', 'yellow', 'orange'], Math.abs(Math.round(x / 20 + y / 18)))); });
  F(leafP(0, 110, -24, 0, 18, .1), o.husk || 'sage'); F(leafP(0, 110, 26, 10, 18, .1), o.husk2 || 'olive');
}
function pumpkin(o = {}) {
  const c = o.c || 'orange', c2 = o.c2 || 'pumpkin';
  F(tube([[0, -60], [4, -88], [16, -98]], 16), o.stem || 'brown');
  if (o.leaf !== false) { at(16, -76, 1, 60, () => leaf('leaf', 50, 18)); L(curve([[-6, -70], [-30, -96], [-50, -84], [-40, -66]]), 2.5); }
  F(ell(-56, 0, 50, 66), c2); F(ell(56, 0, 50, 66), c2);
  F(ell(-28, 0, 46, 72), c); F(ell(28, 0, 46, 72), c);
  F(ell(0, 0, 34, 74), c2);
  if (o.face) {
    F(poly([[-46, -24], [-18, -24], [-32, -48]]), o.face); F(poly([[46, -24], [18, -24], [32, -48]]), o.face);
    F(poly([[-8, -4], [8, -4], [0, -18]]), o.face);
    F(poly([[-54, 14], [-36, 20], [-26, 30], [-14, 22], [0, 32], [14, 22], [26, 30], [36, 20], [54, 14], [40, 44], [0, 56], [-40, 44]]), o.face);
  }
}
function gourd(c = 'yellow', c2 = 'green') {
  const d = smooth([[0, -90], [20, -70], [24, -30], [56, 20], [50, 72], [0, 90], [-50, 72], [-56, 20], [-24, -30], [-20, -70]]);
  filled(d, c, () => { F(sband([[-60, 40], [0, 30], [60, 40]], [[-60, 120], [0, 120], [60, 120]]), c2); });
  F(tube([[0, -86], [4, -108]], 10), 'brown');
}
function cloudy(cx, cy, w, c) { cloud(cx, cy, w, c); }
function rainbow(cx, cy, r, cols = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'], w = 30) {
  cols.forEach((c, i) => F(sector(cx, cy, r - (i + 1) * w, r - i * w, 180, 360), c));
}
function drop(c = 'aqua') { F(new Pb().m(0, -50).c(10, -30, 34, -6, 34, 16).c(34, 40, 18, 50, 0, 50).c(-18, 50, -34, 40, -34, 16).c(-34, -6, -10, -30, 0, -50).z(), c); }
function moon(cx, cy, r, c = 'lemon', d) { F(crescent(cx, cy, r, d ?? r * .55, r * .9), c); }
