// ---------- Holiday & object motifs ----------
function heart(c = 'red', s = 100, c2) { F(heartP(0, 0, s), c); if (c2) F(heartP(0, -s * .05, s * .55), c2); }
function star(c = 'gold', R = 100, c2) { F(starP(0, 0, R, R * .45, 5), c); if (c2) F(starP(0, 0, R * .5, R * .22, 5), c2); }
function bow(c = 'red', c2) {
  c2 = c2 || c;
  F(poly([[-8, 6], [-50, 80], [-30, 76], [-22, 96], [4, 14]]), c2); F(poly([[8, 6], [50, 80], [30, 76], [22, 96], [-4, 14]]), c2);
  F(smooth([[0, 0], [-40, -40], [-76, -30], [-70, 14], [-30, 18]]), c); F(smooth([[0, 0], [40, -40], [76, -30], [70, 14], [30, 18]]), c);
  F(ell(0, 0, 18, 16), c2);
}
function gift(o = {}) {
  const c = o.c || 'red', r = o.ribbon || 'gold', w = o.w || 150, h = o.h || 120;
  const box = rect(-w / 2, -h / 2 + 20, w, h);
  filled(box, c, () => { if (o.dots) for (let y = -40; y < 90; y += 34) for (let x = -80; x < 90; x += 34) F(circ(x + (y % 68 ? 17 : 0), y, 8), o.dots); F(rect(-14, -100, 28, 300), r); });
  const lid = rect(-w / 2 - 10, -h / 2 - 4, w + 20, 30); filled(lid, o.lid || c, () => F(rect(-14, -100, 28, 100), r));
  at(0, -h / 2 - 22, .55, () => bow(r, o.bow2));
}
function ornament(o = {}) {
  const c = o.c || 'red', bands = o.bands || ['gold', 'snow'], r = 80;
  L(polyline([[0, -96], [0, -130]]), 2.5); L(arcLine(0, -134, 8, 90, 450), 2.5);
  F(rrect(-18, -100, 36, 24, 5), 'gold');
  filled(circ(0, 0, r), c, () => {
    const st = o.style || 'zig';
    if (st === 'zig') { F(band(zig(-100, 100, -16, 12, 10), zig(-100, 100, 14, 12, 10)), bands[0]); F(band(waves(-56, 6, 2, 0, -100, 100), waves(-44, 6, 2, 0, -100, 100)), bands[1]); F(band(waves(44, 6, 2, 0, -100, 100), waves(56, 6, 2, 0, -100, 100)), bands[1]); }
    else if (st === 'dots') { F(rect(-100, -12, 200, 24), bands[0]); [-50, 0, 50].forEach(x => { F(circ(x, -46, 10), bands[1]); F(circ(x, 46, 10), bands[1]); }); }
    else if (st === 'star') { F(starP(0, 0, 44, 20, 5), bands[0]); F(sband(waves(-64, 5, 2, 0, -100, 100), waves(-54, 5, 2, 0, -100, 100)), bands[1]); F(sband(waves(54, 5, 2, 0, -100, 100), waves(64, 5, 2, 0, -100, 100)), bands[1]); }
    else if (st === 'stripe') { for (let i = -4; i < 4; i++) F(poly([[i * 40, -100], [i * 40 + 20, -100], [i * 40 + 60, 100], [i * 40 + 40, 100]]), cyc(bands, i)); }
  });
  F(ell(-30, -30, 10, 16), 'snow');
}
function candyCane(c = 'red', c2 = 'snow') {
  const path = [[30, 110], [30, -30], [24, -70], [0, -92], [-30, -88], [-46, -64]];
  const d = tube(path, 30);
  filled(d, c2, () => { for (let i = -8; i < 8; i++) F(poly([[-120, i * 30], [120, i * 30 - 90], [120, i * 30 - 76], [-120, i * 30 + 14]]), c); });
}
function stocking(o = {}) {
  const c = o.c || 'red', c2 = o.c2 || 'snow';
  const d = smooth([[-30, -70], [36, -70], [38, 30], [70, 50], [80, 90], [50, 112], [-14, 104], [-38, 70], [-36, 0]], .7);
  filled(d, c, () => { F(ell(70, 96, 34, 28), o.toe || 'forest'); F(ell(-34, 90, 26, 24), o.toe || 'forest'); if (o.pat) [-20, 20].forEach(y => F(heartP(0, y, 14), o.pat)); });
  F(rrect(-44, -100, 90, 40, 14), c2);
}
function xtree(o = {}) {
  const c = o.c || 'forest', c2 = o.c2 || 'leaf';
  F(rect(-20, 100, 40, 44), o.trunk || 'brown');
  const tiers = [[-150, -40, 62], [-90, 30, 86], [-30, 110, 112]];
  tiers.forEach(([t, b, w], i) => {
    const p = new Pb().m(0, t).l(w, b); const m = 4 + i;
    for (let j = 0; j < m; j++) { const x0 = w - 2 * w * j / m, x1 = w - 2 * w * (j + 1) / m; p.q((x0 + x1) / 2, b + 18, x1, b); }
    const d = p.z();
    filled(d, i % 2 ? c2 : c, () => { if (o.garland) F(tube([[-w, b - 46], [0, b - 24], [w, b - 58]], 14), o.garland); });
  });
  const orn = o.orn || ['red', 'gold', 'blue'];
  [[-30, -64], [24, -46], [-46, 6], [40, 14], [0, -10], [-70, 76], [70, 84], [-20, 70], [30, 60]].slice(0, o.nOrn ?? 9).forEach((p, i) => F(circ(p[0], p[1], 11), cyc(orn, i)));
  F(starP(0, -156, 30, 13, 5), o.star || 'gold');
}
function wreath(o = {}) {
  const n = o.n || 16, cs = o.cols || ['forest', 'leaf', 'green'];
  for (let i = 0; i < n; i++) { const a = i * 360 / n; at(...pol(80, a), 1, a + 30, () => leaf(cyc(cs, i), 64, 26, false)); }
  for (let i = 0; i < n; i++) { const a = i * 360 / n + 180 / n; at(...pol(66, a), 1, a - 40, () => leaf(cyc(cs, i + 1), 52, 22, false)); }
  if (o.berries !== false) for (let i = 0; i < 6; i++) { const a = -150 + i * 50; [0, 1, 2].forEach(j => F(circ(...pol(84 + (j - 1) * 10, a + (j - 1) * 6), 8), o.berry || 'red')); }
  if (o.bow !== false) at(0, 84, .6, () => bow(o.bowc || 'red', o.bowc2));
}
function bell(c = 'gold', c2 = 'mustard') {
  F(circ(0, 76, 16), c2);
  F(smooth([[0, -90], [36, -74], [46, -10], [70, 56], [76, 70], [0, 74], [-76, 70], [-70, 56], [-46, -10], [-36, -74]], .8), c);
  F(sband([[-66, 44], [0, 50], [66, 44]], [[-74, 62], [0, 66], [74, 62]]), c2);
}
function candle(c = 'red', o = {}) {
  const h = o.h || 140;
  F(rect(-20, -h / 2, 40, h), c);
  F(smooth([[-20, -h / 2], [20, -h / 2], [20, -h / 2 + 16], [10, -h / 2 + 30], [4, -h / 2 + 14], [-6, -h / 2 + 22], [-20, -h / 2 + 12]], .6), o.drip || c);
  F(leafP(0, -h / 2 - 4, 0, -h / 2 - 58, 18, .4), o.flame || 'orange'); F(leafP(0, -h / 2 - 6, 0, -h / 2 - 38, 9, .4), 'yellow');
}
function snowflake(c = 'sky', c2 = 'ice', c3) {
  for (let i = 0; i < 6; i++) at(0, 0, 1, i * 60, () => {
    F(poly([[0, -20], [10, -54], [0, -100], [-10, -54]]), c);
    F(poly([[0, -60], [26, -82], [30, -70]]), c2); F(poly([[0, -60], [-26, -82], [-30, -70]]), c2);
    F(poly([[0, -28], [18, -42], [20, -32]]), c3 || c2); F(poly([[0, -28], [-18, -42], [-20, -32]]), c3 || c2);
  });
  F(poly([0, 1, 2, 3, 4, 5].map(i => pol(24, i * 60 + 30))), c3 || c);
}
function snowman(o = {}) {
  F(circ(0, 66, 64), 'snow'); F(circ(0, -20, 48), 'snow'); F(circ(0, -94, 36), 'snow');
  L(polyline([[-44, -26], [-96, -56], [-110, -50]]), 4); L(polyline([[-80, -46], [-90, -70]]), 3);
  L(polyline([[44, -26], [96, -56], [110, -50]]), 4); L(polyline([[80, -46], [90, -70]]), 3);
  F(tube([[-38, -62], [0, -54], [38, -62]], 20), o.scarf || 'red'); F(poly([[14, -60], [36, -60], [44, -8], [22, -8]]), o.scarf2 || o.scarf || 'red');
  F(rect(-46, -128, 92, 14), o.hat || 'charcoal'); F(rect(-30, -184, 60, 58), o.hat || 'charcoal'); F(rect(-30, -144, 60, 14), o.band || 'red');
  F(poly([[0, -94], [42, -86], [0, -82]]), 'orange');
  F(circ(-12, -104, 5), 'black'); F(circ(12, -104, 5), 'black');
  [-16, 10, 40].forEach(y => F(circ(0, y, 7), 'charcoal'));
}
function penguin(o = {}) {
  F(ell(0, 10, 64, 96), 'charcoal'); F(ell(0, 26, 46, 76), 'snow');
  F(leafP(-56, -10, -84, 60, 16, .5), 'charcoal'); F(leafP(56, -10, 84, 60, 16, .5), 'charcoal');
  F(poly([[-10, -46], [10, -46], [0, -30]]), 'orange');
  F(circ(-18, -58, 6), 'black'); F(circ(18, -58, 6), 'black');
  F(ell(-26, 104, 20, 9), 'orange'); F(ell(26, 104, 20, 9), 'orange');
  if (o.scarf) { F(tube([[-44, -24], [0, -16], [44, -24]], 16), o.scarf); F(poly([[20, -24], [36, -22], [40, 20], [24, 20]]), o.scarf); }
  if (o.hat) { F(smooth([[-46, -76], [0, -112], [46, -76], [30, -70], [-30, -70]]), o.hat); F(circ(0, -116, 14), 'snow'); F(rrect(-48, -80, 96, 16, 8), 'snow'); }
}
function mitten(c = 'red', c2 = 'snow', pat) {
  const d = smooth([[-46, 60], [-50, -30], [-34, -80], [10, -90], [40, -60], [46, 10], [60, -10], [80, 0], [70, 36], [46, 60]], .8);
  filled(d, c, () => { F(sband(waves(-10, 6, 2, 0, -80, 100), waves(10, 6, 2, 0, -80, 100)), c2); if (pat) F(heartP(0, -46, 18), pat); });
  F(rrect(-54, 56, 108, 36, 10), c2);
}
function mug(c = 'red', o = {}) {
  F(tube([[50, -30], [86, -30], [90, 20], [50, 30]], 18), c);
  F(rrect(-60, -50, 120, 130, 14), c);
  if (o.band) F(rect(-60, 10, 120, 22), o.band);
  F(ell(0, -50, 60, 14), o.drink || 'chocolate');
  if (o.marsh !== false) [[-24, -54], [10, -58], [30, -50]].forEach(p => F(rrect(p[0] - 10, p[1] - 8, 20, 16, 5), 'snow'));
  if (o.heart) F(heartP(0, 34, 22), o.heart);
  [-26, 10].forEach(x => L(curve([[x, -76], [x + 10, -96], [x - 6, -116], [x + 6, -136]]), 2.5));
}
function gingerbreadMan(c = 'caramel', ic = 'snow', btn = 'red') {
  const d = smooth([[0, -96], [30, -86], [34, -54], [22, -40], [78, -40], [90, -20], [76, -4], [40, -6], [44, 30], [72, 90], [56, 104], [20, 70], [0, 54], [-20, 70], [-56, 104], [-72, 90], [-44, 30], [-40, -6], [-76, -4], [-90, -20], [-78, -40], [-22, -40], [-34, -54], [-30, -86]], .6);
  F(d, c);
  [[[-80, -28], [-66, -18], [-80, -8]], [[80, -28], [66, -18], [80, -8]], [[-62, 80], [-50, 90], [-58, 98]], [[62, 80], [50, 90], [58, 98]]].forEach(p => L(curve(p), 3));
  F(circ(-12, -72, 6), 'black'); F(circ(12, -72, 6), 'black'); L(arcLine(0, -64, 14, 20, 160), 3);
  [-10, 14, 38].forEach((y, i) => F(circ(0, y, 9), cyc([btn, 'green', btn], i)));
}
function gingerHouse(o = {}) {
  const w = 220, wallTop = -20;
  F(rect(-80, -150, 40, 70), o.wall || 'caramel'); F(rect(-86, -160, 52, 18), 'snow');
  F(rect(-w / 2, wallTop, w, 150), o.wall || 'caramel');
  const icing = new Pb().m(-w / 2 - 34, wallTop + 6).l(0, -158).l(w / 2 + 34, wallTop + 6); for (let j = 0; j < 10; j++) { const x0 = w / 2 + 34 - (w + 68) * j / 10, x1 = w / 2 + 34 - (w + 68) * (j + 1) / 10; icing.q((x0 + x1) / 2, wallTop + 34, x1, wallTop + 6); }
  F(icing.z(), 'snow');
  filled(poly([[-w / 2 - 14, wallTop + 4], [0, -132], [w / 2 + 14, wallTop + 4]]), o.roof || 'brown', () => { for (let i = 0; i < 5; i++) F(band(zig(-200, 200, -100 + i * 26, 6, 20), zig(-200, 200, -88 + i * 26, 6, 20)), cyc(['pink', 'mint', 'lemon'], i)); });
  F(rrect(-26, 50, 52, 80, 24), o.door || 'red'); F(circ(14, 92, 5), 'gold');
  [[-80, 20], [46, 20]].forEach(([x, y]) => { F(rect(x, y, 34, 34), 'lemon'); L(polyline([[x + 17, y], [x + 17, y + 34]]), 2); L(polyline([[x, y + 17], [x + 34, y + 17]]), 2); });
  [-90, -60, 60, 90].forEach((x, i) => F(circ(x, 110, 10), cyc(['red', 'green'], i)));
  F(heartP(0, -60, 22), 'red');
}
function reindeer(o = {}) {
  const c = o.c || 'brown';
  [1, -1].forEach(s => at(0, 0, [s, 1], () => {
    F(tube([[30, -80], [56, -130], [60, -170]], 14, 10), o.antler || 'tan'); F(tube([[48, -114], [90, -130], [104, -160]], 12, 8), o.antler || 'tan'); F(tube([[56, -140], [36, -168]], 10, 7), o.antler || 'tan');
    F(leafP(46, -58, 104, -74, 16, .5), c); F(leafP(50, -60, 92, -70, 8, .5), o.ear || 'tan');
  }));
  F(smooth([[0, -100], [44, -84], [52, -30], [36, 40], [24, 76], [0, 84], [-24, 76], [-36, 40], [-52, -30], [-44, -84]]), c);
  F(ell(0, 52, 32, 30), o.muzzle || 'tan');
  F(circ(-20, -30, 8), 'black'); F(circ(20, -30, 8), 'black');
  F(circ(0, 30, 20), o.nose || 'red');
  if (o.scarf) { F(tube([[-40, 70], [0, 92], [40, 70]], 20), o.scarf); }
}
function santa() {
  F(bumpy(0, 40, 80, 78, 8, .14), 'snow');
  F(ell(0, -18, 56, 52), 'peach');
  F(smooth([[-62, -46], [0, -150], [76, -110], [90, -60], [62, -46]]), 'red'); F(circ(96, -60, 18), 'snow');
  F(rrect(-70, -58, 140, 26, 13), 'snow');
  F(circ(-20, -16, 6), 'black'); F(circ(20, -16, 6), 'black'); F(circ(-34, 6, 10), 'rose'); F(circ(34, 6, 10), 'rose');
  F(smooth([[0, 20], [-20, 10], [-48, 22], [-30, 34]]), 'snow'); F(smooth([[0, 20], [20, 10], [48, 22], [30, 34]]), 'snow');
  F(circ(0, 6, 12), 'rose');
}
function sleigh(c = 'red', c2 = 'gold') {
  L(curve([[-130, 70], [-120, 84], [110, 84], [140, 60], [150, 40]]), 5);
  F(smooth([[-110, -30], [-100, 60], [80, 60], [120, 20], [130, -40], [100, -40], [90, 0], [-60, 0], [-70, -40]], .6), c);
  F(sband([[-104, 20], [0, 26], [104, 16]], [[-102, 40], [0, 46], [96, 40]]), c2);
  at(-20, -40, .55, () => gift({ c: 'green', ribbon: 'red' })); at(40, -50, .45, () => gift({ c: 'blue', ribbon: 'snow' }));
}
// ---- Kwanzaa ----
function kinara(o = {}) {
  const cols = ['red', 'red', 'red', 'black', 'green', 'green', 'green'];
  const lit = o.lit ?? 7;
  F(rrect(-170, 50, 340, 40, 10), o.wood || 'brown');
  F(poly([[-130, 90], [130, 90], [110, 120], [-110, 120]]), o.wood2 || 'chocolate');
  F(rect(-150, 30, 300, 24), o.wood2 || 'chocolate');
  for (let i = 0; i < 7; i++) {
    const x = -132 + i * 44, top = i === 3 ? -50 : -30 + Math.abs(i - 3) * 6;
    F(rect(x - 18, top + 40, 36, 30 - (top + 40 - 30) + 0), o.wood || 'brown');
    F(rect(x - 12, top - 60, 24, 100), cols[i]);
    if (i < lit) { F(leafP(x, top - 62, x, top - 112, 14, .4), 'orange'); F(leafP(x, top - 64, x, top - 92, 7, .4), 'yellow'); }
  }
}
function unityCup(c = 'gold', c2 = 'green', c3 = 'red') {
  const bowl = new Pb().m(-80, -90).c(-80, 0, -40, 30, 0, 30).c(40, 30, 80, 0, 80, -90).z();
  filled(bowl, c, () => { F(sband([[-90, -60], [0, -54], [90, -60]], [[-90, -40], [0, -34], [90, -40]]), c2); F(sband([[-90, -28], [0, -22], [90, -28]], [[-90, -14], [0, -8], [90, -14]]), c3); });
  F(ell(0, -90, 80, 12), 'chocolate');
  F(rect(-12, 26, 24, 60), c); F(ell(0, 56, 22, 10), c2);
  F(ell(0, 96, 60, 16), c); F(poly([[-14, 84], [14, 84], [50, 92], [-50, 92]]), c);
}
function mkekaPattern(x, y, w, h, n, cols) {
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) F(rect(x + i * w / n, y + j * h / n, w / n, h / n), cyc(cols, i + j * 2 + (i % 2 ? 1 : 0)));
}
function kentePattern(x, y, w, h, k, cols) {
  const rows = 3 + Math.round(k * 4), colsN = 3 + Math.round(k * 3);
  for (let j = 0; j < rows; j++) for (let i = 0; i < colsN; i++) {
    const x0 = x + i * w / colsN, y0 = y + j * h / rows, cw = w / colsN, ch = h / rows;
    if ((i + j) % 2 === 0) { for (let s = 0; s < 4; s++) F(rect(x0, y0 + s * ch / 4, cw, ch / 4), cyc(cols, s + i)); }
    else { for (let s = 0; s < 3; s++) F(rect(x0 + s * cw / 3, y0, cw / 3, ch), cyc(cols, s + j + 1)); F(poly([[x0 + cw / 2, y0 + ch * .2], [x0 + cw * .8, y0 + ch / 2], [x0 + cw / 2, y0 + ch * .8], [x0 + cw * .2, y0 + ch / 2]]), cyc(cols, i + j + 2)); }
  }
}
function fruitBasket(o = {}) {
  at(-60, -40, .7, () => apple('red')); at(60, -46, .7, () => pear('lime')); at(0, -70, .7, () => F(circ(0, 0, 64), 'orange'));
  [[-110, -10], [-94, 10], [-120, 16], [-104, 34]].forEach(p => F(circ(p[0], p[1] - 20, 18), 'purple'));
  F(smooth([[60, -10], [140, -50], [150, -30], [80, 10]]), 'yellow');
  const b = poly([[-150, -10], [150, -10], [120, 110], [-120, 110]]);
  filled(b, o.c || 'caramel', () => { for (let j = 0; j < 4; j++) for (let i = -6; i < 6; i++) F(rrect(i * 30 + (j % 2) * 15, -10 + j * 30, 26, 26, 6), cyc([o.c2 || 'tan', o.c || 'caramel'], i + j)); });
  F(rrect(-160, -24, 320, 26, 12), o.rim || 'brown');
}
// ---- Halloween ----
function ghost(c = 'snow', o = {}) {
  const p = new Pb().m(-70, 90).l(-70, -20).c(-70, -130, 70, -130, 70, -20).l(70, 90);
  for (let i = 0; i < 5; i++) { const x0 = 70 - 140 * i / 5, x1 = 70 - 140 * (i + 1) / 5; p.q((x0 + x1) / 2, i % 2 ? 110 : 70, x1, 90); }
  F(p.z(), c);
  F(ell(-24, -30, 10, 16), 'black'); F(ell(24, -30, 10, 16), 'black'); F(ell(0, 10, 12, 16), o.mouth || 'charcoal');
  if (o.cheeks) { F(circ(-40, -6, 8), 'blush'); F(circ(40, -6, 8), 'blush'); }
}
function bat(c = 'charcoal') {
  [1, -1].forEach(s => at(0, 0, [s, 1], () => { const p = new Pb().m(10, -10).c(40, -50, 100, -60, 130, -30).q(110, -10, 116, 20).q(90, 0, 76, 20).q(60, -4, 40, 20).q(30, 0, 10, 10).z(); F(p, c); }));
  F(ell(0, 0, 22, 30), c); F(poly([[-16, -24], [-12, -48], [-2, -28]]), c); F(poly([[16, -24], [12, -48], [2, -28]]), c);
  F(circ(-8, -10, 4), 'yellow'); F(circ(8, -10, 4), 'yellow');
}
function witchHat(c = 'purple', band = 'green', buckle = 'gold') {
  F(ell(0, 60, 120, 30), c);
  F(smooth([[-60, 56], [-30, -20], [0, -90], [40, -120], [60, -110], [30, -80], [40, -10], [60, 56]], .7), c);
  F(sband([[-58, 30], [0, 36], [58, 30]], [[-60, 56], [0, 62], [60, 56]]), band);
  F(rect(-16, 30, 32, 28), buckle); F(rect(-8, 37, 16, 14), band);
}
function cauldron(c = 'charcoal', brew = 'lime') {
  F(ell(-60, 100, 14, 10), c); F(ell(60, 100, 14, 10), c);
  F(ell(0, 30, 110, 84), c); F(ell(0, -40, 100, 22), brew);
  [[-40, -60, 18], [10, -70, 14], [44, -56, 10], [0, -100, 12], [-20, -130, 9]].forEach(([x, y, r]) => F(circ(x, y, r), brew));
  F(rrect(-112, -54, 224, 28, 14), 'gray');
}
function candyCorn() {
  const d = smooth([[0, -100], [30, -40], [62, 70], [40, 96], [-40, 96], [-62, 70], [-30, -40]], .5);
  filled(d, 'snow', () => { F(rect(-100, -20, 200, 64), 'orange'); F(rect(-100, 44, 200, 80), 'yellow'); });
}
function spiderWeb(cx, cy, R, n = 8) {
  for (let i = 0; i < n; i++) L(polyline([[cx, cy], pol(R, i * 360 / n, cx, cy)]), 2);
  for (let r = R * .25; r <= R; r += R * .25) { const pts = []; for (let i = 0; i <= n; i++) pts.push(pol(r, i * 360 / n, cx, cy)); const p = new Pb(); pts.forEach((q, i) => { if (!i) p.m(q[0], q[1]); else { const mid = pol(r * .86, (i - .5) * 360 / n, cx, cy); p.q(mid[0], mid[1], q[0], q[1]); } }); L(p.d(), 2); }
}
function spider(c = 'charcoal') { for (let i = 0; i < 4; i++) { L(polyline([[0, 0], [-40, -30 + i * 20], [-56, -10 + i * 22]]), 3); L(polyline([[0, 0], [40, -30 + i * 20], [56, -10 + i * 22]]), 3); } F(circ(0, 10, 22), c); F(circ(0, -20, 14), c); }
function hauntedHouse(o = {}) {
  const c = o.c || 'plum', c2 = o.c2 || 'purple', win = o.win || 'yellow';
  F(rect(40, -170, 70, 140), c); F(poly([[30, -170], [75, -250], [120, -170]]), c2); F(rrect(60, -150, 30, 40, 14), win);
  F(rect(-150, -60, 300, 200), c);
  F(poly([[-170, -50], [-70, -170], [30, -50]]), c2); F(poly([[10, -50], [90, -130], [170, -50]]), c2);
  [[-120, -20], [-40, -20], [60, -20], [100, 50]].forEach(([x, y]) => { F(rrect(x, y, 40, 54, 18), win); L(polyline([[x + 20, y], [x + 20, y + 54]]), 2); });
  F(rrect(-120, 50, 60, 90, 28), o.door || 'chocolate');
  F(circ(-70, -110, 18), win);
}
function broom(c = 'brown', b = 'wheat') { F(tube([[-110, -100], [40, 40]], 12), c); F(poly([[30, 30], [50, 10], [120, 70], [70, 120]]), b); F(rect(26, 18, 30, 16), 'red'); }
// ---- Thanksgiving ----
function turkey(o = {}) {
  const cols = o.feathers || ['red', 'orange', 'gold', 'rust', 'brown'];
  const n = o.n || 9;
  for (let i = 0; i < n; i++) { const a = -175 + i * 170 / (n - 1); const [x, y] = pol(150, a, 0, 20); F(leafP(0, 20, x, y, 40, .9), cyc(cols, i)); }
  for (let i = 0; i < n - 1; i++) { const a = -165 + i * 150 / (n - 2); const [x, y] = pol(105, a, 0, 20); F(leafP(0, 20, x, y, 26, .9), cyc(cols, i + 2)); }
  F(ell(0, 50, 64, 70), o.body || 'brown');
  F(smooth([[-56, 30], [-24, 20], [-12, 70], [-40, 100], [-64, 70]]), o.wing || 'chocolate'); F(smooth([[56, 30], [24, 20], [12, 70], [40, 100], [64, 70]]), o.wing || 'chocolate');
  F(circ(0, -30, 34), o.head || 'caramel');
  F(circ(-12, -38, 6), 'black'); F(circ(12, -38, 6), 'black');
  F(poly([[-10, -24], [10, -24], [0, -8]]), 'gold');
  F(smooth([[4, -16], [16, -4], [12, 20], [2, 10]]), 'red');
  L(polyline([[-20, 118], [-24, 136], [-36, 140]]), 4); L(polyline([[20, 118], [24, 136], [36, 140]]), 4);
}
function pie(o = {}) {
  F(ell(0, 30, 130, 50), o.dish || 'sky'); F(ell(0, 14, 120, 44), o.crust || 'wheat');
  const top = ell(0, 6, 104, 36);
  filled(top, o.fill || 'pumpkin', () => { if (o.lattice) { for (let i = -4; i <= 4; i++) { F(rect(i * 26 - 7, -40, 14, 90), o.crust || 'wheat'); } for (let j = -1; j <= 1; j++) F(rect(-120, j * 22 - 6, 240, 12), o.crust || 'wheat'); } else F(ell(0, 0, 30, 12), 'cream'); });
}
function cornucopia(o = {}) {
  const horn = smooth([[-160, 40], [-140, -10], [-60, -60], [30, -70], [70, 40], [-20, 60], [-110, 60], [-150, 70], [-170, 64]], .8);
  filled(horn, o.c || 'caramel', () => { for (let i = 0; i < 8; i++) L(curve([[-150 + i * 30, -90], [-140 + i * 30, 0], [-150 + i * 30, 90]]), 2); });
  at(60, -30, .55, () => pumpkin({ leaf: false })); at(110, 30, .5, () => apple('red')); at(20, 30, .45, () => pear('yellow'));
  [[150, -20], [166, 0], [146, 10], [160, 26], [140, 36]].forEach(p => F(circ(p[0], p[1], 14), 'purple'));
  at(110, -80, .4, -60, () => cornEar());
}
function scarecrow() {
  F(rect(-8, 10, 16, 160), 'brown'); F(rect(-120, 10, 240, 16), 'brown');
  F(poly([[-100, 0], [100, 0], [80, 120], [-80, 120]]), 'blue');
  F(rect(-30, 20, 60, 100), 'red');
  F(poly([[-120, 0], [-100, 0], [-116, 40], [-130, 30]]), 'wheat'); F(poly([[120, 0], [100, 0], [116, 40], [130, 30]]), 'wheat');
  F(circ(0, -50, 48), 'tan'); F(ell(0, -92, 90, 16), 'brown'); F(poly([[-50, -94], [-30, -160], [30, -160], [50, -94]]), 'brown'); F(rect(-46, -110, 92, 14), 'orange');
  F(circ(-16, -56, 6), 'black'); F(circ(16, -56, 6), 'black'); F(poly([[-6, -46], [6, -46], [0, -34]]), 'orange'); L(arcLine(0, -36, 22, 20, 160), 3);
}
function pilgrimShip(o = {}) {
  F(poly([[-170, 20], [170, 20], [130, 100], [-140, 100]]), o.hull || 'brown');
  F(sband([[-160, 40], [0, 44], [162, 40]], [[-150, 56], [0, 60], [152, 56]]), o.stripe || 'gold');
  [[-80, -160], [20, -190], [110, -140]].forEach(([x, t]) => { F(rect(x - 5, t, 10, 30 - t), 'chocolate'); });
  [[-80, -150, 50, 70], [20, -180, 60, 90], [110, -130, 44, 60]].forEach(([x, t, w, h]) => { F(smooth([[x - w, t], [x + w, t], [x + w * 1.1, t + h], [x, t + h * 1.12], [x - w * 1.1, t + h]], .6), o.sail || 'cream'); F(smooth([[x - w * .9, t + h + 12], [x + w * .9, t + h + 12], [x + w, t + h * 1.9], [x, t + h * 2], [x - w, t + h * 1.9]], .6), o.sail || 'cream'); });
  F(poly([[20, -200], [60, -190], [20, -178]]), o.flag || 'red');
}
// ---- Easter / Spring ----
function eggPath(s = 1) { return smooth([[0, -100], [46, -76], [66, -10], [56, 60], [0, 96], [-56, 60], [-66, -10], [-46, -76]].map(p => [p[0] * s, p[1] * s])); }
function egg(o = {}) {
  const c = o.c || 'lilac', b = o.b || ['pink', 'yellow', 'mint'];
  filled(eggPath(), c, () => {
    const st = o.style || 0;
    if (st === 0) { F(band(zig(-80, 80, -40, 12, 8), zig(-80, 80, -16, 12, 8)), b[0]); F(sband(waves(20, 10, 1.5, 0, -80, 80), waves(40, 10, 1.5, 0, -80, 80)), b[1]); [-30, 0, 30].forEach(x => F(circ(x, 68, 9), b[2])); }
    if (st === 1) { for (let i = 0; i < 5; i++) F(rect(-80, -86 + i * 40, 160, 18), cyc(b, i)); }
    if (st === 2) { F(rect(-80, -10, 160, 26), b[0]); [-40, 0, 40].forEach(x => { F(heartP(x, -46, 13), b[1]); F(heartP(x, 52, 13), b[2]); }); }
    if (st === 3) { for (let i = 0; i < 4; i++) F(band(zig(-80, 80, -70 + i * 44, 10, 8), zig(-80, 80, -52 + i * 44, 10, 8)), cyc(b, i)); }
    if (st === 4) { F(circ(0, 0, 34), b[0]); for (let i = 0; i < 6; i++) F(circ(...pol(34, i * 60), 12), b[1]); F(rect(-80, -70, 160, 14), b[2]); F(rect(-80, 60, 160, 14), b[2]); }
  });
}
function basket(o = {}) {
  L(arcLine(0, -10, 120, 180, 360, 130), 8);
  F(smooth([[-150, -20], [-120, -60], [-80, -36], [-60, -66], [-30, -40], [0, -70], [30, -40], [60, -66], [80, -36], [120, -60], [150, -20]], .6), o.grass || 'lime');
  if (o.eggs) o.eggs.forEach((e, i) => at(-80 + i * 55, -50 - (i % 2) * 14, .42, (i - 1.5) * 12, () => egg(e)));
  const b = poly([[-150, -20], [150, -20], [120, 110], [-120, 110]]);
  filled(b, o.c || 'tan', () => { for (let j = 0; j < 5; j++) for (let i = -7; i < 7; i++) F(rrect(i * 26 + (j % 2) * 13, -20 + j * 26, 22, 22, 5), cyc([o.c2 || 'caramel', o.c || 'tan'], i + j)); });
  F(rrect(-160, -30, 320, 24, 12), o.rim || 'caramel');
  if (o.bow) at(0, 20, .5, () => bow(o.bow));
}
function lamb() {
  F(rect(-50, 40, 16, 50), 'charcoal'); F(rect(30, 40, 16, 50), 'charcoal');
  F(bumpy(0, 0, 90, 62, 9, .12), 'snow');
  F(ell(76, -40, 30, 36), 'charcoal'); F(ell(56, -56, 22, 10), 'charcoal');
  F(bumpy(70, -76, 26, 16, 5, .2), 'snow');
  F(circ(84, -42, 5), 'snow');
}
function shamrock(c = 'green', c2 = 'leaf') {
  F(tube([[0, 0], [10, 60], [30, 110]], 12), c2);
  [-90, 30, 150].forEach((a, i) => at(...pol(42, a), 1, a + 90, () => F(heartP(0, 0, 48), i % 2 ? c2 : c)));
  F(circ(0, 0, 10), c2);
}
function horseshoe(c = 'gold', c2 = 'mustard') {
  F(tube([[-60, 80], [-70, 0], [-40, -70], [0, -86], [40, -70], [70, 0], [60, 80]], 34), c);
  [[-62, 40], [-62, -10], [-36, -58], [36, -58], [62, -10], [62, 40]].forEach(p => F(circ(p[0], p[1], 6), c2));
}
function potOfGold() {
  [[-60, -50], [-30, -60], [0, -64], [30, -60], [60, -50], [-44, -80], [-12, -86], [20, -84], [48, -76], [0, -104]].forEach(p => F(ell(p[0], p[1], 22, 14), 'gold'));
  F(ell(0, 30, 100, 80), 'charcoal'); F(rrect(-100, -50, 200, 26, 13), 'gray');
  F(ell(-50, 110, 16, 10), 'charcoal'); F(ell(50, 110, 16, 10), 'charcoal');
}
function topHat(c = 'green', band = 'gold', o = {}) {
  F(ell(0, 60, 120, 26), c); F(poly([[-70, 60], [-80, -80], [80, -80], [70, 60]]), c); F(ell(0, -80, 80, 16), c);
  F(rect(-74, 10, 148, 34), band);
  if (o.buckle) { F(rect(-22, 6, 44, 42), o.buckle); F(rect(-10, 16, 20, 22), band); }
  if (o.stars) clip(poly([[-70, 60], [-80, -80], [80, -80], [70, 60]]), () => { for (let i = 0; i < 6; i++) F(rect(-80 + i * 28, -80, 14, 90), o.stars); });
}
function umbrella(cols = ['red', 'yellow'], o = {}) {
  F(tube([[0, -100], [0, 80], [6, 100], [24, 100], [28, 84]], 10), o.handle || 'brown');
  const n = o.n || 6;
  const dome = new Pb().m(-130, -10).arc(0, -10, 130, 180, 360, 110); for (let i = 0; i < n; i++) { const x0 = 130 - 260 * i / n, x1 = 130 - 260 * (i + 1) / n; dome.q((x0 + x1) / 2, -34, x1, -10); }
  const dd = dome.z(); filled(dd, cols[0], () => { for (let i = 0; i < n; i++) F(poly([[0, -122], [-130 + 260 * i / n, 0], [-130 + 260 * (i + 1) / n, 0]]), cyc(cols, i)); });
  F(circ(0, -112, 8), o.handle || 'brown');
}
function kite(cols = ['red', 'yellow', 'blue', 'green']) {
  F(poly([[0, -110], [0, 0], [-70, -20]]), cols[0]); F(poly([[0, -110], [70, -20], [0, 0]]), cols[1]);
  F(poly([[-70, -20], [0, 0], [0, 110]]), cols[2]); F(poly([[70, -20], [0, 110], [0, 0]]), cols[3]);
  L(curve([[0, 110], [20, 150], [-10, 190], [16, 230]]), 2.5);
  [[10, 140], [0, 180], [8, 220]].forEach((p, i) => { F(leafP(p[0], p[1], p[0] - 22, p[1] - 8, 8, .5), cyc(cols, i)); F(leafP(p[0], p[1], p[0] + 22, p[1] + 8, 8, .5), cyc(cols, i)); });
}
function birdhouse(c = 'sky', roof = 'red') {
  F(rect(-8, 70, 16, 80), 'brown');
  F(poly([[-60, -20], [60, -20], [60, 80], [-60, 80]]), c); F(poly([[-80, -10], [0, -100], [80, -10]]), roof);
  F(circ(0, 14, 20), 'charcoal'); F(rect(-4, 44, 8, 22), 'brown');
}
function wateringCan(c = 'teal') {
  F(tube([[50, 0], [120, -60]], 18), c); F(ell(128, -66, 16, 10), c);
  F(tube([[-60, -40], [-100, -40], [-104, 30], [-60, 30]], 14), c);
  F(rrect(-70, -60, 130, 130, 16), c); F(rect(-70, -10, 130, 20), 'yellow');
}
function nest(eggC = 'sky') {
  [-40, 0, 40].forEach((x, i) => F(ell(x, -24, 26, 34), eggC));
  const n = new Pb().m(-110, -20).c(-100, 60, 100, 60, 110, -20).c(60, -4, -60, -4, -110, -20).z();
  filled(n, 'caramel', () => { for (let i = 0; i < 9; i++) L(curve([[-120, -10 + i * 8], [0, 10 + i * 8], [120, -10 + i * 8]]), 1.8); });
}
// ---- Summer / patriotic ----
function usFlag(x, y, w, h, amp = 0, o = {}) {
  const rows = 13, wav = (xx, yy) => yy + amp * Math.sin((xx - x) / w * Math.PI * 2);
  const edge = (yy) => { const pts = []; for (let i = 0; i <= 16; i++) { const xx = x + w * i / 16; pts.push([xx, wav(xx, yy)]); } return pts; };
  for (let r = 0; r < rows; r++) F(band(edge(y + h * r / rows), edge(y + h * (r + 1) / rows)), r % 2 ? 'snow' : 'red');
  const cw = w * .42, ch = h * 7 / 13; const top = []; const bot = []; for (let i = 0; i <= 8; i++) { const xx = x + cw * i / 8; top.push([xx, wav(xx, y)]); bot.push([xx, wav(xx, y + ch)]); }
  F(band(top, bot), 'navy');
  const sr = o.stars ?? 3, sc = o.starCols ?? 4;
  for (let j = 0; j < sr; j++) for (let i = 0; i < sc; i++) { const sx = x + cw * (i + .5) / sc, sy = wav(sx, y + ch * (j + .5) / sr); F(starP(sx, sy, Math.min(cw / sc, ch / sr) * .36, Math.min(cw / sc, ch / sr) * .15, 5), 'snow'); }
}
function firework(cols = ['red', 'blue', 'gold'], n = 12, R = 120) {
  for (let i = 0; i < n; i++) { const a = i * 360 / n; F(leafP(...pol(22, a), ...pol(R, a), 15, .2), cyc(cols, i)); F(circ(...pol(R + 18, a), 10), cyc(cols, i + 1)); }
  for (let i = 0; i < n; i++) { const a = i * 360 / n + 180 / n; F(leafP(...pol(18, a), ...pol(R * .62, a), 10, .2), cyc(cols, i + 2)); }
  F(circ(0, 0, 24), cyc(cols, 1));
}
function bunting(x0, x1, y, sag, n, cols, stars) {
  const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t)]); }
  L(curve(pts), 3);
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + Math.abs(b[0] - a[0]) * .9]; F(poly([[a[0] + 4, a[1]], [b[0] - 4, b[1]], m]), cyc(cols, i)); if (stars && cyc(cols, i) === stars[0]) F(starP((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 22, 12, 5, 5), stars[1]); }
}
function libertyBell(c = 'gold', c2 = 'mustard') {
  F(rect(-110, -150, 220, 30), 'brown'); F(rect(-14, -126, 28, 30), 'brown');
  bell(c, c2); L(polyline([[10, -20], [0, 0], [14, 20], [4, 44]]), 3);
}
function iceCream(cols = ['pink', 'mint', 'lemon'], cone = 'tan') {
  const c = poly([[-60, 0], [60, 0], [0, 150]]);
  filled(c, cone, () => { for (let i = -6; i <= 6; i++) { L(polyline([[i * 24 - 80, 0], [i * 24 + 80, 160]]), 1.8); L(polyline([[i * 24 + 80, 0], [i * 24 - 80, 160]]), 1.8); } });
  cols.forEach((col, i) => { const y = -20 - i * 62; F(smooth([[-62, y + 10], [-66, y - 30], [-30, y - 64], [30, y - 64], [66, y - 30], [62, y + 10], [40, y + 24], [20, y + 10], [0, y + 28], [-20, y + 10], [-40, y + 24]], .7), col); });
  F(circ(0, -20 - cols.length * 62 + 4, 16), 'red'); L(curve([[0, -10 - cols.length * 62], [10, -40 - cols.length * 62], [24, -50 - cols.length * 62]]), 2.5);
}
function popsicle(cols = ['red', 'snow', 'blue']) { F(rrect(-10, 60, 20, 60, 8), 'tan'); const d = rrect(-46, -110, 92, 180, 40); filled(d, cols[0], () => { F(rect(-60, -50, 130, 60), cols[1]); F(rect(-60, 10, 130, 70), cols[2]); }); }
function watermelon() {
  F(sector(0, -40, 0, 150, 0, 180), 'green'); F(sector(0, -40, 0, 134, 0, 180), 'mint'); F(sector(0, -40, 0, 118, 0, 180), 'rose');
  [[-60, 0], [-20, 20], [20, 20], [60, 0], [-30, 50], [30, 50], [0, -10]].forEach(p => F(ell(p[0], p[1] - 10, 6, 10), 'black'));
}
function beachUmbrella(cols = ['red', 'snow']) {
  F(tube([[0, -110], [10, 170]], 12), 'brown');
  const n = 8, dome = new Pb().m(-160, -20).arc(0, -20, 160, 180, 360, 110); for (let i = 0; i < n; i++) { const x0 = 160 - 320 * i / n, x1 = 160 - 320 * (i + 1) / n; dome.q((x0 + x1) / 2, -44, x1, -20); }
  filled(dome.z(), cols[0], () => { for (let i = 0; i < n; i++) F(poly([[0, -132], [-160 + 320 * i / n, 10], [-160 + 320 * (i + 1) / n, 10]]), cyc(cols, i)); });
  F(circ(0, -134, 10), cols[0]);
}
function beachBall(cols = ['red', 'yellow', 'blue', 'snow']) {
  filled(circ(0, 0, 90), 'snow', () => { for (let i = 0; i < 6; i++) F(sector(0, -20, 0, 200, i * 60, i * 60 + 60), cyc(cols, i)); F(circ(0, -20, 22), 'snow'); });
}
function sailboat(o = {}) {
  F(poly([[-110, 40], [120, 40], [90, 90], [-90, 90]]), o.hull || 'red');
  F(rect(-4, -150, 8, 190), 'brown');
  F(poly([[8, -140], [100, 30], [8, 30]]), o.sail || 'snow'); F(poly([[-8, -110], [-8, 30], [-80, 30]]), o.sail2 || 'sky');
  F(poly([[4, -150], [44, -140], [4, -130]]), o.flag || 'yellow');
  F(sband([[-100, 56], [0, 60], [110, 56]], [[-96, 70], [0, 74], [104, 70]]), o.stripe || 'snow');
}
function lighthouse(o = {}) {
  F(bumpy(0, 160, 150, 40, 6, .2, .2), o.rock || 'gray');
  const tower = poly([[-50, 140], [-34, -100], [34, -100], [50, 140]]);
  filled(tower, 'snow', () => { [-60, 40].forEach(y => F(rect(-80, y, 160, 50), o.stripe || 'red')); });
  F(rrect(20 - 60, 30, 30, 44, 14), 'charcoal');
  F(rect(-46, -110, 92, 16), 'charcoal'); F(rect(-30, -170, 60, 60), o.light || 'lemon');
  L(polyline([[0, -170], [0, -110]]), 2.5); F(poly([[-44, -170], [0, -210], [44, -170]]), o.stripe || 'red'); F(circ(0, -214, 8), 'charcoal');
}
function sandcastle(c = 'sand', c2 = 'wheat') {
  F(rect(-120, 0, 240, 100), c);
  [[-110, -60, 60], [50, -60, 60], [-40, -120, 80]].forEach(([x, y, w]) => { F(rect(x, y, w, -y + 4), c2); for (let i = 0; i < 3; i++) F(rect(x + i * w / 3 + 2, y - 22, w / 3 - 8, 24), c2); });
  F(rrect(-22, 40, 44, 60, 20), 'brown'); F(rect(-2, -190, 4, 50), 'brown'); F(poly([[2, -190], [44, -176], [2, -162]]), 'red');
  [[-90, -30], [76, -30], [-4, -80]].forEach(([x, y]) => F(rrect(x - 8, y - 12, 16, 24, 8), 'brown'));
}
function crab(c = 'red') {
  for (let i = 0; i < 3; i++) { L(polyline([[-40, 10 + i * 14], [-90, 30 + i * 20], [-100, 60 + i * 16]]), 4); L(polyline([[40, 10 + i * 14], [90, 30 + i * 20], [100, 60 + i * 16]]), 4); }
  F(tube([[-40, -10], [-70, -50], [-74, -80]], 14), c); F(tube([[40, -10], [70, -50], [74, -80]], 14), c);
  F(leafP(-74, -76, -96, -120, 18, .7), c); F(leafP(74, -76, 96, -120, 18, .7), c);
  F(ell(0, 10, 70, 46), c); F(circ(-20, -40, 10), 'snow'); F(circ(20, -40, 10), 'snow'); F(circ(-20, -40, 5), 'black'); F(circ(20, -40, 5), 'black');
}
function lemonade(c = 'lemon') {
  const glass = poly([[-60, -100], [60, -100], [46, 110], [-46, 110]]);
  filled(glass, 'ice', () => { F(rect(-80, -60, 160, 180), c); [[-20, -20], [16, 30]].forEach(p => F(rrect(p[0] - 16, p[1] - 16, 32, 32, 6), 'snow')); });
  F(rect(10, -170, 10, 120), 'pink'); F(circ(-60, -100, 34), 'yellow'); F(circ(-60, -100, 26), 'lemon');
  for (let i = 0; i < 6; i++) L(polyline([[-60, -100], pol(26, i * 60, -60, -100)]), 1.8);
}
function teapot(c = 'sky', pat = 'pink', o = {}) {
  F(tube([[66, 10], [110, -20], [130, -60]], 20, 12), c);
  F(tube([[-70, -30], [-112, -30], [-116, 40], [-74, 40]], 16), c);
  const body = ell(0, 20, 90, 76);
  filled(body, c, () => { F(sband(waves(-6, 6, 2, 0, -100, 100), waves(14, 6, 2, 0, -100, 100)), o.band || 'snow'); [[-40, 50], [0, 60], [40, 50]].forEach(p => at(p[0], p[1], .2, () => flower({ pc: pat, cc: 'yellow', n: 5 }))); });
  F(ell(0, -56, 60, 16), c); F(ell(0, -64, 40, 16), o.lid || c); F(circ(0, -84, 12), o.knob || pat);
}
function teacup(c = 'snow', pat = 'pink') {
  F(ell(0, 70, 120, 22), c);
  F(tube([[70, -20], [108, -20], [100, 30], [64, 30]], 14), c);
  const cup = new Pb().m(-84, -40).c(-84, 40, -40, 64, 0, 64).c(40, 64, 84, 40, 84, -40).z();
  filled(cup, c, () => [-50, 0, 50].forEach(x => at(x, 14, .22, () => flower({ pc: pat, n: 5 }))));
  F(ell(0, -40, 84, 16), 'caramel');
  [-20, 20].forEach(x => L(curve([[x, -60], [x + 10, -80], [x - 6, -100]]), 2.5));
}
function vase(c = 'blue', c2 = 'sky') {
  const d = smooth([[-40, -110], [40, -110], [34, -70], [80, 0], [60, 90], [0, 110], [-60, 90], [-80, 0], [-34, -70]], .8);
  filled(d, c, () => { F(sband(waves(-10, 8, 2, 0, -100, 100), waves(16, 8, 2, 0, -100, 100)), c2); F(sband(waves(50, 8, 2, 1, -100, 100), waves(70, 8, 2, 1, -100, 100)), c2); });
}
function sunHat(c = 'wheat', band = 'pink', fl = 'rose') {
  F(ell(0, 30, 150, 50), c); F(smooth([[-80, 30], [-70, -50], [0, -80], [70, -50], [80, 30]], .8), c);
  F(sband([[-80, 0], [0, 10], [80, 0]], [[-82, 26], [0, 36], [82, 26]]), band);
  [[-60, 10], [-30, 20]].forEach(p => at(p[0], p[1], .3, () => flower({ pc: fl, n: 6 })));
  F(leafP(-90, 10, -140, 30, 14), 'leaf');
}
function necktie(c = 'navy', c2 = 'red') {
  F(poly([[-30, -110], [30, -110], [16, -80], [-16, -80]]), c);
  const d = poly([[-16, -80], [16, -80], [40, 90], [0, 130], [-40, 90]]);
  filled(d, c, () => { for (let i = -6; i < 6; i++) F(poly([[-60, i * 40], [60, i * 40 - 60], [60, i * 40 - 44], [-60, i * 40 + 16]]), c2); });
}
function grill() {
  L(polyline([[-60, 40], [-90, 140]]), 6); L(polyline([[60, 40], [90, 140]]), 6); L(polyline([[0, 50], [0, 140]]), 6);
  F(new Pb().m(-110, -20).c(-110, 70, 110, 70, 110, -20).z(), 'charcoal'); F(new Pb().m(-110, -30).c(-110, -120, 110, -120, 110, -30).z(), 'red'); F(rrect(-24, -110, 48, 16, 8), 'gray');
}
function picnicBasket(c = 'tan') {
  L(arcLine(0, -40, 80, 180, 360, 60), 8);
  F(rrect(-120, -40, 240, 130, 16), c);
  filled(rect(-120, -40, 240, 40), 'red', () => { for (let i = 0; i < 8; i++) F(rect(-120 + i * 30, -40 + (i % 2) * 20, 30, 20), 'snow'); });
}
function balloon(c = 'red') { L(curve([[0, 90], [8, 130], [-6, 170], [4, 210]]), 2); F(poly([[-8, 98], [8, 98], [0, 86]]), c); F(smooth([[0, -90], [58, -60], [62, 10], [0, 90], [-62, 10], [-58, -60]], .9), c); F(ell(-26, -40, 8, 16), 'snow'); }
function partyHat(c = 'purple', c2 = 'yellow') { const d = poly([[-60, 90], [0, -100], [60, 90]]); filled(d, c, () => { for (let i = 0; i < 5; i++) F(circ(-30 + (i % 3) * 30, -40 + i * 28, 10), c2); }); F(bumpy(0, -104, 18, 18, 6, .2), c2); F(rrect(-66, 80, 132, 20, 10), c2); }
function champagne(c = 'gold') {
  const glass = smooth([[-34, -110], [34, -110], [32, -20], [0, 10], [-32, -20]], .6);
  filled(glass, 'ice', () => { F(rect(-60, -80, 120, 120), c); [[-10, -40], [10, -60], [-4, -20]].forEach(p => F(circ(p[0], p[1], 5), 'lemon')); });
  F(rect(-5, 8, 10, 80), 'ice'); F(ell(0, 92, 40, 10), 'ice');
}
function clockFace(o = {}) {
  F(circ(0, 0, 110), o.rim || 'gold'); F(circ(0, 0, 92), o.face || 'cream');
  for (let i = 0; i < 12; i++) { const [x, y] = pol(76, i * 30); F(circ(x, y, i % 3 ? 7 : 12), o.mark || 'navy'); }
  F(tube([[0, 0], [0, -60]], 12, 6), o.hand || 'navy'); F(tube([[0, 0], [-8, -40]], 14, 8), o.hand || 'navy'); F(circ(0, 0, 12), o.rim || 'gold');
}
function dove(c = 'snow', branch = 'leaf') {
  F(smooth([[-60, -10], [-10, -90], [40, -120], [20, -60], [0, -10]], .8), c);
  F(poly([[-90, 10], [-150, -10], [-140, 30]]), c);
  F(smooth([[-100, 14], [-40, -20], [40, -30], [80, -40], [104, -20], [80, 0], [30, 30], [-40, 30]]), c);
  F(poly([[100, -30], [122, -22], [100, -14]]), 'orange'); F(circ(88, -26, 4), 'black');
  L(curve([[110, -16], [140, 10], [170, 30]]), 3); [[130, 4, -30], [150, 18, 40], [160, 26, -40]].forEach(([x, y, a]) => at(x, y, .4, a, () => leaf(branch, 60, 20, false)));
  F(smooth([[-10, -40], [-60, -110], [-20, -150], [10, -90]], .8), c);
}
function house(o = {}) {
  const w = o.w || 200, h = o.h || 140, wall = o.wall || 'sand', roof = o.roof || 'red';
  if (o.chimney !== false) F(rect(w * .2, -h - 60, 30, 70), o.brick || 'brown');
  const walls = rect(-w / 2, -h, w, h);
  filled(walls, wall, () => { if (o.bricks) for (let j = 0; j < 10; j++) for (let i = -6; i < 6; i++) F(rect(i * 40 + (j % 2) * 20, -h + j * 22, 38, 20), cyc([wall, o.bricks], i + j * 3)); });
  const r = poly([[-w / 2 - 24, -h + 4], [0, -h - 100], [w / 2 + 24, -h + 4]]);
  filled(r, roof, () => { if (o.tiles) for (let j = 0; j < 6; j++) for (let i = -6; i < 7; i++) F(circ(i * 30 + (j % 2) * 15, -h - 90 + j * 22, 16), cyc([roof, o.tiles], i + j)); });
  F(rrect(-24, -h * .56, 48, h * .56 + 2, 22), o.door || 'teal'); F(circ(12, -h * .26, 4), 'gold');
  [[-w * .38, -h * .7], [w * .17, -h * .7]].forEach(([x, y]) => { const ww = w * .2; F(rect(x - 8, y, 8, ww), o.shutter || 'green'); F(rect(x + ww, y, 8, ww), o.shutter || 'green'); F(rect(x, y, ww, ww), o.win || 'lemon'); L(polyline([[x + ww / 2, y], [x + ww / 2, y + ww]]), 2); L(polyline([[x, y + ww / 2], [x + ww, y + ww / 2]]), 2); });
  if (o.round) F(circ(0, -h - 40, 18), o.win || 'lemon');
}
function barn(c = 'red', trim = 'snow') {
  const w = 220;
  F(poly([[-w / 2, 0], [-w / 2, -120], [-70, -180], [70, -180], [w / 2, -120], [w / 2, 0]]), c);
  F(rect(-50, -90, 100, 90), trim); F(rect(-40, -80, 80, 80), c); L(polyline([[-40, -80], [40, 0]]), 3); L(polyline([[40, -80], [-40, 0]]), 3);
  F(rect(-20, -150, 40, 36), trim);
  F(poly([[-w / 2 - 14, -116], [-70, -192], [70, -192], [w / 2 + 14, -116], [w / 2, -116], [70, -180], [-70, -180], [-w / 2, -116]]), 'charcoal');
}
function cabin(o = {}) {
  const w = 220, h = 120;
  F(rect(50, -h - 80, 34, 80), 'stone');
  const walls = rect(-w / 2, -h, w, h);
  filled(walls, o.wood || 'caramel', () => { for (let j = 0; j < 6; j++) F(rrect(-w / 2 - 10, -h + j * 20, w + 20, 18, 9), j % 2 ? (o.wood || 'caramel') : (o.wood2 || 'brown')); });
  F(poly([[-w / 2 - 30, -h + 6], [0, -h - 90], [w / 2 + 30, -h + 6]]), o.roof || 'forest');
  if (o.snow) F(smooth([[-w / 2 - 34, -h + 2], [-60, -h - 50], [0, -h - 96], [60, -h - 50], [w / 2 + 34, -h + 2], [w / 2 + 10, -h + 12], [60, -h - 20], [0, -h - 60], [-60, -h - 24], [-w / 2 - 10, -h + 14]], .4), 'snow');
  F(rect(-20, -76, 40, 76), o.door || 'red');
  [[-80, -84], [44, -84]].forEach(([x, y]) => { F(rect(x, y, 36, 36), o.win || 'yellow'); L(polyline([[x + 18, y], [x + 18, y + 36]]), 2); });
}
function church(c = 'snow', roof = 'red') {
  F(rect(-30, -230, 60, 110), c); F(poly([[-40, -230], [0, -300], [40, -230]]), roof); L(polyline([[0, -300], [0, -330]]), 3); L(polyline([[-12, -318], [12, -318]]), 3);
  F(rrect(-14, -210, 28, 40, 14), 'lemon');
  F(rect(-100, -120, 200, 120), c); F(poly([[-116, -116], [0, -190], [116, -116]]), roof);
  F(rrect(-22, -70, 44, 70, 20), 'brown'); [[-80, -90], [50, -90]].forEach(([x, y]) => F(rrect(x, y, 30, 44, 15), 'lemon'));
}
function schoolhouse() { church('red', 'charcoal'); F(rect(-14, -158, 28, 26), 'yellow'); }
function globe(sea = 'blue', land = 'green', land2 = 'leaf') {
  filled(circ(0, 0, 100), sea, () => {
    F(smooth([[-80, -60], [-30, -80], [-10, -40], [-40, -10], [-30, 30], [-60, 40], [-90, 0]]), land);
    F(smooth([[20, -70], [70, -60], [90, -10], [60, 10], [40, 60], [10, 50], [20, 0], [0, -30]]), land2);
    F(smooth([[-20, 60], [10, 70], [0, 96], [-30, 90]]), land);
  });
}
function hotAirBalloon(cols = ['red', 'yellow', 'blue'], o = {}) {
  L(polyline([[-40, 60], [-22, 120]]), 2.5); L(polyline([[40, 60], [22, 120]]), 2.5);
  F(rrect(-26, 116, 52, 40, 8), 'caramel');
  const env = smooth([[0, -130], [80, -100], [100, -20], [60, 50], [30, 70], [-30, 70], [-60, 50], [-100, -20], [-80, -100]]);
  filled(env, cols[0], () => { const n = o.n || 6; for (let i = 0; i < n; i++) { const x = -100 + i * 200 / n; F(sband([[x, -140], [x + 3, 0], [x, 80]].map(p => [p[0] + (p[0]) * 0, p[1]]), [[x + 200 / n * .5, -140], [x + 200 / n * .5, 0], [x + 200 / n * .5, 80]]), cyc(cols, i + 1)); } F(sband(waves(-10, 8, 2, 0, -110, 110), waves(14, 8, 2, 0, -110, 110)), o.band || 'snow'); });
}
function juneteenthStar(o = {}) {
  F(smooth(starPts(0, 0, 110, 60, 12, -90), .3), o.burst || 'snow');
  F(starP(0, 0, 70, 30, 5), o.star || 'snow');
}
function papelPicado(x0, x1, y, n, cols) {
  L(polyline([[x0, y], [x1, y]]), 3);
  const w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const x = x0 + i * w + 6; const d = poly([[x, y], [x + w - 12, y], [x + w - 12, y + w * .9], ...zig(x + w - 12, x, y + w * .9, 6, 6).slice(1)]); filled(d, cyc(cols, i), () => { F(heartP(x + (w - 12) / 2, y + w * .42, w * .14), 'snow'); }); }
}
function heartBox(c = 'red', choc = 'chocolate') {
  F(heartP(0, 0, 120), c); F(heartP(0, -6, 100), o_lid());
  function o_lid() { return 'crimson'; }
  [[-50, -50], [50, -50], [0, -20], [-56, 10], [56, 10], [-20, 44], [20, 44], [0, 84]].forEach((p, i) => F(circ(p[0], p[1], 20), cyc([choc, 'brown', 'caramel'], i)));
}
function envelope(c = 'snow', c2 = 'blush', seal = 'red') {
  F(rect(-120, -70, 240, 150), c); F(poly([[-120, 80], [0, 0], [120, 80]]), c2); F(poly([[-120, -70], [0, 20], [120, -70]]), c2);
  F(heartP(0, 10, 26), seal);
}
function teddy(c = 'caramel', c2 = 'tan') {
  F(circ(-46, -96, 22), c); F(circ(46, -96, 22), c); F(circ(-46, -96, 11), c2); F(circ(46, -96, 11), c2);
  F(ell(0, 40, 66, 70), c); F(ell(0, 50, 40, 44), c2);
  F(ell(-64, 20, 20, 36), c); F(ell(64, 20, 20, 36), c); F(ell(-40, 104, 26, 18), c); F(ell(40, 104, 26, 18), c);
  F(circ(0, -60, 52), c); F(ell(0, -44, 24, 18), c2); F(circ(0, -52, 8), 'chocolate'); F(circ(-18, -70, 6), 'black'); F(circ(18, -70, 6), 'black');
}
function cupcake(c = 'pink', wrap = 'sky', top = 'red') {
  const w = poly([[-60, 0], [60, 0], [44, 90], [-44, 90]]);
  filled(w, wrap, () => { for (let i = -3; i <= 3; i++) L(polyline([[i * 18, 0], [i * 14, 90]]), 2); });
  F(smooth([[-70, 4], [-66, -40], [-30, -70], [0, -100], [30, -70], [66, -40], [70, 4]], .7), c);
  F(heartP(0, -100, 20), top);
}
function lovebirds(c1 = 'pink', c2 = 'lavender') {
  at(-80, 0, .8, () => bird({ body: c1, belly: 'blush', wing: 'rose', legs: false }));
  at(80, 0, [-.8, .8], () => bird({ body: c2, belly: 'lilac', wing: 'violet', legs: false }));
  F(heartP(0, -90, 30), 'red');
}
function cupidArrow(c = 'red') {
  F(heartP(0, 0, 100), c);
  F(tube([[-150, 80], [150, -80]], 8), 'brown'); F(poly([[150, -80], [126, -54], [118, -82]].map(p => [p[0] + 12, p[1] - 6])), 'gold');
  F(poly([[-150, 80], [-176, 70], [-160, 100]]), 'pink'); F(poly([[-140, 74], [-160, 56], [-170, 80]]), 'pink');
}
function lockKey(c = 'gold') {
  F(tube([[-40, -20], [-40, -80], [40, -80], [40, -20]], 18), 'silver');
  F(heartP(0, 30, 80), c); F(circ(0, 20, 12), 'charcoal'); F(rect(-5, 20, 10, 30), 'charcoal');
}
function groundhog() {
  F(ell(0, 110, 140, 30), 'brown');
  F(ell(0, 30, 70, 80), 'caramel'); F(ell(0, 50, 40, 50), 'tan');
  F(circ(-46, -60, 14), 'caramel'); F(circ(46, -60, 14), 'caramel');
  F(ell(0, -40, 58, 50), 'caramel'); F(ell(0, -20, 26, 20), 'tan');
  F(circ(-20, -50, 6), 'black'); F(circ(20, -50, 6), 'black'); F(ell(0, -30, 9, 6), 'chocolate'); F(rect(-8, -12, 16, 12), 'snow');
  F(ell(-50, 30, 16, 12), 'caramel'); F(ell(50, 30, 16, 12), 'caramel');
}
function quiltBlock(x, y, s, type, c1, c2, c3) {
  const h = s / 2;
  if (type === 0) { F(poly([[x, y], [x + s, y], [x, y + s]]), c1); F(poly([[x + s, y], [x + s, y + s], [x, y + s]]), c2); }
  else if (type === 1) { [[0, 0], [h, 0], [0, h], [h, h]].forEach(([a, b], i) => F(rect(x + a, y + b, h, h), i % 3 ? c2 : c1)); }
  else if (type === 2) { F(rect(x, y, s, s), c2); F(poly([[x + h, y], [x + s, y + h], [x + h, y + s], [x, y + h]]), c1); F(rect(x + s * .35, y + s * .35, s * .3, s * .3), c3 || c2); }
  else { F(rect(x, y, s, s), c1); F(poly([[x, y], [x + h, y + h], [x, y + s]]), c2); F(poly([[x + s, y], [x + h, y + h], [x + s, y + s]]), c2); }
}
