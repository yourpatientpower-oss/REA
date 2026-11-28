// ---------- Geometry engine: every picture is a stack of closed shapes ----------
const COLORS = {
  blush:'#f9d3dc', pink:'#f4a1b8', rose:'#e86f86', red:'#d8403e', crimson:'#a82535', wine:'#6e1c2c', magenta:'#c43f86',
  peach:'#f8c39a', apricot:'#f7a96a', orange:'#ee8732', pumpkin:'#de6420', rust:'#a94a24',
  cream:'#fdf1cf', lemon:'#fbe682', yellow:'#f5cd3d', gold:'#dfa12a', mustard:'#b9862a',
  mint:'#cdebc8', lime:'#a9d05b', green:'#5ea85a', leaf:'#3e8a4b', forest:'#2c6a3e', pine:'#1f4d34', sage:'#9fbf98', olive:'#8b8f3e',
  seafoam:'#94d8c8', teal:'#2d9a92', aqua:'#5ec4e0',
  ice:'#e4f2fb', sky:'#a8d5f2', blue:'#4a8ed8', royal:'#3a5cc4', navy:'#283f86', midnight:'#1b2550',
  lilac:'#e3d5f3', lavender:'#c4aee6', violet:'#a06ed2', purple:'#7f4fbf', plum:'#5c3180',
  sand:'#efdcb4', wheat:'#e6c584', tan:'#d2ad7c', caramel:'#c0874a', brown:'#91603a', chocolate:'#5e3b24',
  snow:'#f7f9fc', silver:'#c8ced8', gray:'#8e949e', charcoal:'#4c505a', black:'#2a2a30', stone:'#b8afa3'
};
const ORDER = Object.keys(COLORS);

let SH = [], CLIPS = [], CLIPSTACK = [], M = [1,0,0,1,0,0], MS = [];
let rnd = Math.random, PSTYLE = 'glass';
function seed(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  rnd = function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const rr = (a, b) => a + (b - a) * rnd();
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const cyc = (a, i) => a[((i % a.length) + a.length) % a.length];
const rad = d => d * Math.PI / 180;
const pol = (r, a, cx = 0, cy = 0) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];

function mul(A, B) {
  return [A[0]*B[0]+A[2]*B[1], A[1]*B[0]+A[3]*B[1], A[0]*B[2]+A[2]*B[3], A[1]*B[2]+A[3]*B[3], A[0]*B[4]+A[2]*B[5]+A[4], A[1]*B[4]+A[3]*B[5]+A[5]];
}
// place a motif: at(x, y, scale, [rotationDeg], fn). scale may be [sx, sy]; negative sx mirrors.
function at(x, y, s, rot, fn) {
  if (typeof rot === 'function') { fn = rot; rot = 0; }
  let sx = s, sy = s; if (Array.isArray(s)) { sx = s[0]; sy = s[1]; }
  const a = rad(rot), c = Math.cos(a), n = Math.sin(a);
  MS.push(M); M = mul(M, [c*sx, n*sx, -n*sy, c*sy, x, y]);
  try { fn(); } finally { M = MS.pop(); }
}
const mirror = fn => at(0, 0, [-1, 1], fn);
const T = (x, y) => [M[0]*x + M[2]*y + M[4], M[1]*x + M[3]*y + M[5]];
const f1 = v => Math.round(v * 10) / 10;

class Pb {
  constructor() { this.s = []; this.cx = 0; this.cy = 0; }
  m(x, y) { const [a, b] = T(x, y); this.s.push('M' + f1(a) + ' ' + f1(b)); this.cx = x; this.cy = y; return this; }
  l(x, y) { const [a, b] = T(x, y); this.s.push('L' + f1(a) + ' ' + f1(b)); this.cx = x; this.cy = y; return this; }
  c(x1, y1, x2, y2, x, y) { const p = [T(x1, y1), T(x2, y2), T(x, y)]; this.s.push('C' + p.map(q => f1(q[0]) + ' ' + f1(q[1])).join(' ')); this.cx = x; this.cy = y; return this; }
  q(x1, y1, x, y) { return this.c(this.cx + 2/3*(x1-this.cx), this.cy + 2/3*(y1-this.cy), x + 2/3*(x1-x), y + 2/3*(y1-y), x, y); }
  arc(cx, cy, r, a0, a1, ry) { // assumes pen at start point
    ry = ry || r; const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 90)); const st = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const b0 = rad(a0 + st*i), b1 = rad(a0 + st*(i+1)), k = 4/3 * Math.tan((b1 - b0) / 4);
      this.c(cx + r*(Math.cos(b0) - k*Math.sin(b0)), cy + ry*(Math.sin(b0) + k*Math.cos(b0)),
             cx + r*(Math.cos(b1) + k*Math.sin(b1)), cy + ry*(Math.sin(b1) - k*Math.cos(b1)),
             cx + r*Math.cos(b1), cy + ry*Math.sin(b1));
    }
    return this;
  }
  z() { this.s.push('Z'); return this.s.join(''); }
  d() { return this.s.join(''); }
}

// ---- primitive path builders (return path strings in picture space) ----
function ell(cx, cy, rx, ry) { ry = ry ?? rx; return new Pb().m(cx + rx, cy).arc(cx, cy, rx, 0, 360, ry).z(); }
const circ = (cx, cy, r) => ell(cx, cy, r, r);
function poly(pts) { const p = new Pb(); pts.forEach((q, i) => i ? p.l(q[0], q[1]) : p.m(q[0], q[1])); return p.z(); }
const rect = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
function rrect(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  return new Pb().m(x + r, y).l(x + w - r, y).arc(x + w - r, y + r, r, -90, 0).l(x + w, y + h - r).arc(x + w - r, y + h - r, r, 0, 90)
    .l(x + r, y + h).arc(x + r, y + h - r, r, 90, 180).l(x, y + r).arc(x + r, y + r, r, 180, 270).z();
}
function smoothInto(p, pts, closed, t, move) {
  const n = pts.length, g = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  if (move) p.m(pts[0][0], pts[0][1]); else p.l(pts[0][0], pts[0][1]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    p.c(p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t, p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t, p2[0], p2[1]);
  }
  return p;
}
function smoothPath(pts, closed = true, t = 1) { const p = smoothInto(new Pb(), pts, closed, t, true); return closed ? p.z() : p.d(); }
const smooth = (pts, t) => smoothPath(pts, true, t);
// leaf / petal from base (x0,y0) to tip (x1,y1), w = bulge, k = how round the tip is (0 pointed)
function leafP(x0, y0, x1, y1, w, k = 0) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w, ny = dx / L * w;
  const p = new Pb().m(x0, y0);
  p.c(x0 + dx*.15 + nx, y0 + dy*.15 + ny, x1 - dx*(.25 - k*.1) + nx*(.9 + k*.4), y1 - dy*(.25 - k*.1) + ny*(.9 + k*.4), x1, y1);
  p.c(x1 - dx*(.25 - k*.1) - nx*(.9 + k*.4), y1 - dy*(.25 - k*.1) - ny*(.9 + k*.4), x0 + dx*.15 - nx, y0 + dy*.15 - ny, x0, y0);
  return p.z();
}
function heartP(cx, cy, s) {
  const P = (x, y) => [cx + x*s, cy + y*s];
  const p = new Pb(); const a = P(0, .95); p.m(a[0], a[1]);
  const C = (x1, y1, x2, y2, x, y) => { const q = [P(x1, y1), P(x2, y2), P(x, y)]; p.c(q[0][0], q[0][1], q[1][0], q[1][1], q[2][0], q[2][1]); };
  C(-.4, .6, -1, .2, -1, -.25); C(-1, -.78, -.3, -.98, 0, -.45); C(.3, -.98, 1, -.78, 1, -.25); C(1, .2, .4, .6, 0, .95);
  return p.z();
}
function starPts(cx, cy, R, r, n = 5, rot = -90) { const pts = []; for (let i = 0; i < n*2; i++) pts.push(pol(i % 2 ? r : R, rot + i*180/n, cx, cy)); return pts; }
const starP = (cx, cy, R, r, n, rot) => poly(starPts(cx, cy, R, r, n, rot));
function sector(cx, cy, r0, r1, a0, a1) {
  const p = new Pb(); const s = pol(r1, a0, cx, cy); p.m(s[0], s[1]).arc(cx, cy, r1, a0, a1);
  if (r0 > 0) { const e = pol(r0, a1, cx, cy); p.l(e[0], e[1]).arc(cx, cy, r0, a1, a0); } else p.l(cx, cy);
  return p.z();
}
function polyline(pts) { const p = new Pb(); pts.forEach((q, i) => i ? p.l(q[0], q[1]) : p.m(q[0], q[1])); return p.d(); }
const curve = (pts, t) => smoothPath(pts, false, t);
function arcLine(cx, cy, r, a0, a1, ry) { const s = pol(1, a0); return new Pb().m(cx + r*s[0], cy + (ry || r)*s[1]).arc(cx, cy, r, a0, a1, ry).d(); }
// wavy horizontal band top edge (x from -10 to 1010) closed down to y=bottom
function hill(pts, bottom = 1100) { const all = [[-60, pts[0][1]], ...pts, [1060, pts[pts.length - 1][1]]]; const p = new Pb().m(-60, bottom); smoothInto(p, all, false, 1, false); p.l(1060, bottom); return p.z(); }
function wavePts(y, amp, n, ph = 0, x0 = -40, x1 = 1040) { const pts = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; pts.push([x, y + Math.sin(i / n * Math.PI * 2 * (n / 4) + ph) * amp]); } return pts; }

// ---- shape recording ----
function F(d, c) { if (!COLORS[c]) throw new Error('Unknown color ' + c); SH.push({ d, c, k: CLIPSTACK.length ? CLIPSTACK[CLIPSTACK.length - 1] : -1 }); }
function L(d, w) { SH.push({ d, line: true, w: w || 2.5, k: CLIPSTACK.length ? CLIPSTACK[CLIPSTACK.length - 1] : -1 }); }
// draw fn's shapes clipped inside path d (d itself should already be filled underneath)
function clip(d, fn, outline = true) {
  CLIPS.push({ d, p: CLIPSTACK.length ? CLIPSTACK[CLIPSTACK.length - 1] : -1 }); CLIPSTACK.push(CLIPS.length - 1);
  try { fn(); } finally { CLIPSTACK.pop(); }
  if (outline) L(d, 3);
}
// fill a shape then draw a pattern inside it
function filled(d, c, fn) { F(d, c); if (fn) clip(d, fn); }
