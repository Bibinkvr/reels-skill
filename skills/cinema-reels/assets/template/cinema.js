// cinema.js – the "flat cinematic" look: paper-cut vector people with grown-up proportions,
// blurred jewel-toned places, graphic overlays (price tags, big numbers), petals and rain.
// Our own character designs. Loaded after engine.js and library.js, before story.js.
'use strict';

// ---------- skin & hair ----------
const SKIN = {
  deep: { base: '#5e3b28', shade: '#4a2d1e', light: '#704834', lip: '#5a2a22', blush: 'rgba(170,70,60,.18)' },
  dusky: { base: '#7e5238', shade: '#663f2a', light: '#93624a', lip: '#6e3328', blush: 'rgba(190,80,70,.2)' },
  wheat: { base: '#a67650', shade: '#8a5f3e', light: '#b98a62', lip: '#8a4434', blush: 'rgba(210,100,90,.22)' },
  fair: { base: '#c49572', shade: '#a87a58', light: '#d4a884', lip: '#a05246', blush: 'rgba(220,110,100,.24)' },
};
const HAIR = { black: '#18110d', brown: '#2e1d14', grey: '#8d8780', white: '#d8d4cc' };

// ---------- the face: x,y = between the eyes, s = scale (head ≈ 2.6 s tall) ----------
// o: skin, hair (braid|bun|long|bob|short|curly|balding|wavy), hairCol, open, smile(-1..1), worry, angry, talk, lookX, lookY, tilt,
//    moustache (colour), beard (stubble alpha), specs (frame colour), nosePin, earrings, bindi, lashes, age (0..1 lines), cry
function cface(c, x, y, s, o = {}) {
  const P = SKIN[o.skin] || o.skin || SKIN.wheat, hc = o.hairCol || HAIR.black, open = o.open == null ? 1 : o.open;
  const sm = o.smile || 0, wr = o.worry || 0, an = o.angry || 0, tk = o.talk || 0, lx = o.lookX || 0, ly = o.lookY || 0;
  c.save(); c.translate(x, y); c.rotate(o.tilt || 0); c.translate(-x, -y);
  if (o.back) o.back(c);                                                     // things behind the head (bun, long hair)
  if (o.hair === 'long' || o.hair === 'braid' || o.hair === 'bun') { c.fillStyle = hc; c.beginPath(); c.ellipse(x, y - .2 * s, .98 * s, 1.22 * s, 0, 0, TAU); c.fill(); }
  if (o.hair === 'long') { c.fillStyle = hc; c.beginPath(); c.roundRect(x - 1.05 * s, y - .4 * s, 2.1 * s, 3.6 * s, [.3 * s, .3 * s, .5 * s, .5 * s]); c.fill(); }
  // ears
  for (const d of [-1, 1]) { c.fillStyle = P.shade; c.beginPath(); c.ellipse(x + d * .8 * s, y + .12 * s, .12 * s, .22 * s, 0, 0, TAU); c.fill(); }
  // head: long oval with a soft jaw
  const head = () => { c.beginPath(); c.moveTo(x - .82 * s, y - .3 * s); c.bezierCurveTo(x - .86 * s, y - 1.25 * s, x + .86 * s, y - 1.25 * s, x + .82 * s, y - .3 * s); c.bezierCurveTo(x + .8 * s, y + .55 * s, x + .5 * s, y + 1.22 * s, x, y + 1.3 * s); c.bezierCurveTo(x - .5 * s, y + 1.22 * s, x - .8 * s, y + .55 * s, x - .82 * s, y - .3 * s); c.closePath(); };
  head(); c.fillStyle = P.base; c.fill();
  c.save(); head(); c.clip(); c.fillStyle = P.shade; c.globalAlpha = .55; c.beginPath(); c.moveTo(x + .42 * s, y - 1.3 * s); c.quadraticCurveTo(x + .62 * s, y + .3 * s, x + .1 * s, y + 1.4 * s); c.lineTo(x + 1 * s, y + 1.4 * s); c.lineTo(x + 1 * s, y - 1.3 * s); c.fill(); c.globalAlpha = 1;
  circ(c, x - .45 * s, y + .45 * s, .2 * s, P.blush); circ(c, x + .45 * s, y + .45 * s, .2 * s, P.blush); c.restore();
  if (o.age) { c.strokeStyle = 'rgba(40,20,10,.25)'; c.lineWidth = .02 * s; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(x + d * .25 * s, y + .62 * s); c.quadraticCurveTo(x + d * .38 * s, y + .8 * s, x + d * .32 * s, y + .98 * s); c.stroke(); } for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(x - .3 * s, y - .62 * s - k * .1 * s); c.lineTo(x + .3 * s, y - .62 * s - k * .1 * s); c.globalAlpha = o.age; c.stroke(); c.globalAlpha = 1; } }
  // brows
  for (const d of [-1, 1]) { const bx = x + d * .36 * s, by = y - .3 * s - wr * .03 * s; c.beginPath(); c.moveTo(bx - d * .17 * s, by + an * .06 * s - wr * .07 * s); c.quadraticCurveTo(bx, by - .05 * s, bx + d * .19 * s, by + .02 * s + wr * .04 * s); c.lineWidth = .045 * s; c.lineCap = 'round'; c.strokeStyle = o.browCol || hc; c.stroke(); }
  // eyes: almond whites, dark iris, lid line
  for (const d of [-1, 1]) {
    const ex = x + d * .36 * s, ey = y - .05 * s, w = .2 * s, h = .085 * s * open * (sm > .7 && !tk ? .55 : 1);
    if (open > .08) {
      c.save(); c.beginPath(); c.moveTo(ex - w, ey); c.quadraticCurveTo(ex, ey - h * 1.6, ex + w, ey); c.quadraticCurveTo(ex, ey + h * 1.2, ex - w, ey); c.closePath(); c.fillStyle = '#f2ece4'; c.fill(); c.clip();
      circ(c, ex + lx * .08 * s, ey + ly * .04 * s, .075 * s, '#3b2418'); circ(c, ex + lx * .08 * s, ey + ly * .04 * s, .04 * s, '#140a06'); circ(c, ex + lx * .08 * s + .025 * s, ey + ly * .04 * s - .025 * s, .015 * s, 'rgba(255,255,255,.9)'); c.restore();
    }
    c.beginPath(); c.moveTo(ex - w * 1.05, ey + (open > .08 ? 0 : .01 * s)); c.quadraticCurveTo(ex, ey - (open > .08 ? h * 1.6 : -.04 * s), ex + w * 1.05, ey); c.lineWidth = .028 * s; c.strokeStyle = '#1a0f0a'; c.stroke();
    if (o.lashes) { c.beginPath(); c.moveTo(ex + d * w * .95, ey - .005 * s); c.lineTo(ex + d * w * 1.25, ey - .06 * s); c.stroke(); }
  }
  if (o.cry) { const u = (o.cry % 1); ell(c, x + .38 * s, y + .1 * s + u * .7 * s, .035 * s, .055 * s, 'rgba(210,230,255,.85)'); }
  // nose: soft shadow wedge + nostril
  c.fillStyle = P.shade; c.beginPath(); c.moveTo(x + .02 * s, y - .05 * s); c.quadraticCurveTo(x + .1 * s, y + .35 * s, x + .1 * s, y + .52 * s); c.lineTo(x - .02 * s, y + .55 * s); c.closePath(); c.fill();
  ell(c, x - .07 * s, y + .55 * s, .035 * s, .02 * s, 'rgba(30,15,8,.5)'); ell(c, x + .08 * s, y + .55 * s, .035 * s, .02 * s, 'rgba(30,15,8,.5)');
  if (o.nosePin) circ(c, x + .12 * s, y + .5 * s, .028 * s, '#f6e7b8');
  if (o.bindi) circ(c, x, y - .42 * s, .045 * s, o.bindi);
  // moustache / beard
  if (o.beard) { c.save(); head(); c.clip(); c.fillStyle = `rgba(20,12,8,${o.beard})`; c.beginPath(); c.ellipse(x, y + 1.0 * s, .7 * s, .45 * s, 0, 0, TAU); c.fill(); c.restore(); }
  // mouth
  const my = y + .86 * s, mw = .17 * s + sm * .04 * s;
  if (tk > .05) { c.beginPath(); c.moveTo(x - mw, my); c.quadraticCurveTo(x, my - .02 * s, x + mw, my); c.quadraticCurveTo(x, my + .17 * s * tk + .03 * s, x - mw, my); c.fillStyle = '#3a1410'; c.fill(); }
  else { c.beginPath(); c.moveTo(x - mw, my - sm * .05 * s); c.quadraticCurveTo(x, my + .05 * s + sm * .07 * s - (sm < 0 ? -sm * .1 * s : 0), x + mw, my - sm * .05 * s); c.lineWidth = .03 * s; c.strokeStyle = P.lip; c.stroke(); ell(c, x, my + .06 * s, mw * .55, .035 * s, P.lip); }
  if (o.moustache) { c.fillStyle = o.moustache; c.beginPath(); c.moveTo(x - .28 * s, my - .05 * s); c.quadraticCurveTo(x - .2 * s, my - .17 * s, x, my - .15 * s); c.quadraticCurveTo(x + .2 * s, my - .17 * s, x + .28 * s, my - .05 * s); c.quadraticCurveTo(x + .14 * s, my - .09 * s, x, my - .08 * s); c.quadraticCurveTo(x - .14 * s, my - .09 * s, x - .28 * s, my - .05 * s); c.fill(); }
  // hair on top
  hairTop(c, x, y, s, o.hair || 'short', hc, P);
  if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.roundRect(x + d * .36 * s - .2 * s, y - .17 * s, .4 * s, .26 * s, .08 * s); c.lineWidth = .03 * s; c.strokeStyle = o.specs; c.stroke(); line(c, x - .16 * s, y - .06 * s, x + .16 * s, y - .06 * s, .025 * s, o.specs); }
  if (o.earrings) for (const d of [-1, 1]) { circ(c, x + d * .82 * s, y + .38 * s, .05 * s, '#e0b450'); ell(c, x + d * .82 * s, y + .5 * s, .06 * s, .08 * s, '#d4a43c'); }
  c.restore();
}
function hairTop(c, x, y, s, st, hc, P) {
  c.fillStyle = hc;
  if (st === 'braid' || st === 'bun' || st === 'long' || st === 'bob') {   // centre parting, combed tight
    c.beginPath(); c.moveTo(x - .86 * s, y - .1 * s); c.bezierCurveTo(x - .92 * s, y - 1.4 * s, x + .92 * s, y - 1.4 * s, x + .86 * s, y - .1 * s); c.quadraticCurveTo(x + .7 * s, y - .72 * s, x, y - .86 * s); c.quadraticCurveTo(x - .7 * s, y - .72 * s, x - .86 * s, y - .1 * s); c.fill();
    line(c, x, y - 1.18 * s, x, y - .86 * s, .02 * s, 'rgba(255,230,210,.25)');
    ell(c, x - .4 * s, y - 1.0 * s, .22 * s, .05 * s, 'rgba(255,255,255,.08)', -.4);
    if (st === 'bob') { for (const d of [-1, 1]) { c.beginPath(); c.roundRect(x + d * .92 * s - .2 * s, y - .5 * s, .4 * s, 1.2 * s, .2 * s); c.fill(); } }
  } else if (st === 'balding') {
    for (const d of [-1, 1]) { c.beginPath(); c.ellipse(x + d * .8 * s, y - .25 * s, .14 * s, .35 * s, 0, 0, TAU); c.fill(); }
  } else {   // short / curly / wavy men's cuts
    c.beginPath(); c.moveTo(x - .86 * s, y - .15 * s); c.bezierCurveTo(x - .95 * s, y - 1.5 * s, x + .95 * s, y - 1.5 * s, x + .86 * s, y - .15 * s); c.quadraticCurveTo(x + .8 * s, y - .62 * s, x + .5 * s, y - .72 * s); c.quadraticCurveTo(x, y - .66 * s, x - .45 * s, y - .8 * s); c.quadraticCurveTo(x - .78 * s, y - .62 * s, x - .86 * s, y - .15 * s); c.fill();
    if (st === "curly") for (let k = 0; k < 16; k++) { const a = Math.PI * (1.08 + k * .053), r = .78 + (k % 2) * .06; circ(c, x + Math.cos(a) * r * s, y - .5 * s + Math.sin(a) * .8 * s, .1 * s, hc); }
    if (st === 'wavy') for (let k = 0; k < 4; k++) ell(c, x - .4 * s + k * .25 * s, y - .92 * s - Math.sin(k) * .05 * s, .14 * s, .06 * s, 'rgba(255,255,255,.1)', .3);
  }
}
// hair that sits in front of the body: call after the body (braid over the shoulder)
function braidFront(c, x, y, s, hc = HAIR.black, side = 1, len = 4.6) {
  for (let k = 0; k < 13; k++) { const u = k / 12, bx = x + side * (.72 + Math.sin(u * 2) * .12) * s, by = y + .4 * s + u * len * s; ell(c, bx, by, (.2 - u * .05) * s, .2 * s, k % 2 ? hc : '#241812', side * (k % 2 ? .4 : -.4)); }
  rr(c, x + side * .82 * s - .1 * s, y + (.5 + len) * s, .2 * s, .12 * s, .04 * s, '#c0392b');
}
const bunBack = (x, y, s, hc = HAIR.black) => q => { circ(q, x + .55 * s, y - 1.05 * s, .38 * s, hc); };

// ---------- the body: paper-cut torso and blocky arms; x = centre, y = between the eyes ----------
// o.outfit: shirtMundu | saree | blouseOnly | scrubs | overalls | banian | churidar | uniform | suit | frock
// o.col / o.col2 / o.border recolour it; o.arms: 'down' | 'hips' | 'fold' | 'wave' | 'up' | [[a1,a2],[a1,a2]] (angles from straight down)
// o.mala (gold chain), o.cross, o.id ('Name|Role' card), o.hold(c, handX, handY) draws a prop in the right hand
function body(c, x, y, s, o = {}) {
  const P = SKIN[o.skin] || o.skin || SKIN.wheat, top = y + 1.55 * s, out = o.outfit || 'shirtMundu', w = (o.w || 1) * 1.55 * s;
  const C = Object.assign({ shirtMundu: ['#f1ebdc', '#efe7d4', '#d9a73a'], saree: ['#a8174e', '#7a1a3a', '#d9a73a'], blouseOnly: ['#7a1a3a', '#7a1a3a', '#d9a73a'], scrubs: ['#9cc4e4', '#86b2d6', '#2f5fa8'], overalls: ['#2f4f86', '#253f6c', '#e8c040'], banian: ['#f2efe8', '#e6e0d4', '#ccc'], churidar: ['#2f7a6a', '#245e52', '#e8c060'], uniform: ['#f4f2ec', '#2b3a66', '#2b3a66'], suit: ['#2a2e38', '#1e222a', '#f2f2f2'], frock: ['#e86a8a', '#c04a6a', '#fff'] }[out] || ['#ccc', '#aaa', '#888']);
  const col = o.col || C[0], col2 = o.col2 || C[1], bor = o.border || C[2];
  // neck
  c.fillStyle = P.shade; c.fillRect(x - .26 * s, y + 1.0 * s, .52 * s, .7 * s);
  // arms behind the torso first when hanging down
  const pose = o.arms || 'down', armSets = { down: [[.12, .05], [-.12, -.05]], hips: [[.7, -.8], [-.7, .8]], fold: [[.25, 1.9], [-.25, -1.9]], wave: [[.15, .1], [-2.6, -3.0]], up: [[2.7, 3.0], [-2.7, -3.0]] };
  const A = Array.isArray(pose) ? pose : armSets[pose] || armSets.down, sleeve = out === 'banian' || out === 'blouseOnly' || out === 'saree' ? P.base : col;
  const arm = (d, [a1, a2]) => {
    const sx = x + d * w * .92, sy = top + .25 * s, l1 = 1.45 * s, l2 = 1.35 * s, ex = sx + Math.sin(a1) * l1, ey = sy + Math.cos(a1) * l1, hx = ex + Math.sin(a2) * l2, hy = ey + Math.cos(a2) * l2;
    seg(c, sx, sy, ex, ey, .44 * s, out === 'saree' || out === 'blouseOnly' ? P.base : sleeve, out === 'shirtMundu' || out === 'suit' ? null : null);
    if (out === 'saree' || out === 'blouseOnly') seg(c, sx, sy, sx + Math.sin(a1) * l1 * .35, sy + Math.cos(a1) * l1 * .35, .48 * s, col2);
    seg(c, ex, ey, hx, hy, .38 * s, out === 'shirtMundu' || out === 'suit' || out === 'scrubs' && false ? col : P.base);
    if (out === 'shirtMundu' || out === 'suit') rr(c, hx - .2 * s - Math.sin(a2) * .1 * s, hy - .2 * s - Math.cos(a2) * .25 * s, .4 * s, .14 * s, .04 * s, '#f6f2ea');
    c.save(); c.translate(hx, hy); c.rotate(-a2); rr(c, -.2 * s, -.05 * s, .4 * s, .42 * s, .14 * s, P.base); for (let k = 0; k < 3; k++) rr(c, -.18 * s + k * .13 * s, .3 * s, .1 * s, .18 * s, .05 * s, P.base); c.restore();
    if (o.bangles && d < 0) for (let k = 0; k < 3; k++) seg(c, ex + (hx - ex) * (.75 + k * .05), ey + (hy - ey) * (.75 + k * .05), ex + (hx - ex) * (.76 + k * .05) + .01, ey + (hy - ey) * (.76 + k * .05), .44 * s, k % 2 ? '#e0b450' : '#c0392b');
    return [hx, hy];
  };
  const behind = pose === 'down' || pose === 'hips';
  let hands = [];
  if (behind) hands = [arm(-1, A[0]), arm(1, A[1])];
  // torso
  c.fillStyle = col; c.beginPath(); c.moveTo(x - .3 * s, top - .08 * s); c.lineTo(x - w, top + .22 * s); c.lineTo(x - w * 1.02, y + 9 * s); c.lineTo(x + w * 1.02, y + 9 * s); c.lineTo(x + w, top + .22 * s); c.lineTo(x + .3 * s, top - .08 * s); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(x + .3 * s, top); c.lineTo(x + w, top + .22 * s); c.lineTo(x + w, y + 9 * s); c.lineTo(x + w * .45, y + 9 * s); c.fill();
  if (out === 'shirtMundu') { for (const d of [-1, 1]) poly(c, [x, top + .45 * s, x + d * .42 * s, top - .1 * s, x + d * .3 * s, top + .32 * s], '#f8f4ea'); for (let k = 0; k < 5; k++) circ(c, x, top + .7 * s + k * .55 * s, .045 * s, '#e8e0d0'); rr(c, x - w * 1.02, y + 5.6 * s, w * 2.04, 4 * s, 0, col2); rr(c, x + w * .35, y + 5.6 * s, .18 * s, 4 * s, 0, bor); line(c, x - w, y + 5.62 * s, x + w, y + 5.62 * s, .05 * s, 'rgba(0,0,0,.08)'); }
  if (out === 'suit') { poly(c, [x - .32 * s, top - .05 * s, x, top + 2.2 * s, x + .32 * s, top - .05 * s], bor); poly(c, [x - .1 * s, top + .15 * s, x + .1 * s, top + .15 * s, x + .06 * s, top + 1.8 * s, x - .06 * s, top + 1.8 * s], '#7a1a2a'); }
  if (out === 'saree' || out === 'blouseOnly') { rr(c, x - w, top + .1 * s, w * 2, 1.4 * s, .3 * s, col2); c.fillStyle = P.shade; c.fillRect(x - w * .7, top + 1.5 * s, w * 1.4, .5 * s); }
  if (out === 'saree') { c.fillStyle = col; c.beginPath(); c.moveTo(x - w * .9, top + 2.0 * s); c.lineTo(x + w * .1, top - .05 * s); c.lineTo(x + w * .95, top + .25 * s); c.lineTo(x - w * .1, top + 2.6 * s); c.lineTo(x - w * 1.02, y + 9 * s); c.lineTo(x - w * 1.02, top + 2.0 * s); c.fill(); c.lineWidth = .3 * s; c.strokeStyle = bor; c.beginPath(); c.moveTo(x + w * .1, top - .05 * s); c.lineTo(x - w * .92, top + 2.05 * s); c.stroke(); for (let k = 0; k < 9; k++) poly(c, [x + w * .05 - k * w * .11, top + .05 * s + k * .23 * s, x + w * .0 - k * w * .11, top + .3 * s + k * .23 * s, x - w * .06 - k * w * .11, top + .05 * s + k * .23 * s], 'rgba(120,20,40,.7)'); c.fillStyle = col; c.fillRect(x - w * 1.02, top + 2.4 * s, w * 2.04, 6 * s); for (let k = 0; k < 4; k++) line(c, x - w * .5 + k * w * .3, top + 2.5 * s, x - w * .55 + k * w * .32, y + 9 * s, .05 * s, 'rgba(0,0,0,.12)'); line(c, x - w * 1.02, top + 2.42 * s, x + w * 1.02, top + 2.42 * s, .22 * s, bor); }
  if (out === 'scrubs') { poly(c, [x - .4 * s, top - .05 * s, x, top + .7 * s, x + .4 * s, top - .05 * s], P.shade); line(c, x - .4 * s, top, x, top + .72 * s, .05 * s, col2); line(c, x + .4 * s, top, x, top + .72 * s, .05 * s, col2); rr(c, x + w * .3, top + 1.5 * s, .7 * s, .5 * s, .05 * s, col2); }
  if (out === 'overalls') { rr(c, x - w * .7, top + 1.0 * s, w * 1.4, 8 * s, .1 * s, col2); for (const d of [-1, 1]) { line(c, x + d * w * .55, top + .05 * s, x + d * w * .5, top + 1.1 * s, .25 * s, col2); circ(c, x + d * w * .5, top + 1.15 * s, .08 * s, bor); } rr(c, x - .6 * s, top + 1.6 * s, 1.2 * s, .7 * s, .06 * s, 'rgba(0,0,0,.15)'); text(c, 'WORKS', x, top + 1.95 * s, .26 * s, 'rgba(255,255,255,.6)', { font: 'Helvetica,Arial', weight: '700' }); }
  if (out === 'banian') { c.fillStyle = P.base; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(x + d * .3 * s, top - .08 * s); c.lineTo(x + d * w, top + .22 * s); c.lineTo(x + d * w, top + 1.4 * s); c.quadraticCurveTo(x + d * w * .55, top + .9 * s, x + d * w * .5, top + .1 * s); c.fill(); } c.beginPath(); c.moveTo(x - .5 * s, top); c.quadraticCurveTo(x, top + .9 * s, x + .5 * s, top); c.fill(); rr(c, x - w * 1.02, y + 5.6 * s, w * 2.04, 4 * s, 0, o.col2 || '#f1ebdc'); }
  if (out === "churidar") { c.fillStyle = P.base; c.beginPath(); c.moveTo(x - .42 * s, top - .06 * s); c.quadraticCurveTo(x, top + .75 * s, x + .42 * s, top - .06 * s); c.fill(); c.lineWidth = .35 * s; c.strokeStyle = o.border || C[2]; c.beginPath(); c.moveTo(x - w * .95, top + .3 * s); c.quadraticCurveTo(x, top + 1.6 * s, x + w * .95, top + .3 * s); c.stroke(); }
  if (out === 'uniform') { for (const d of [-1, 1]) poly(c, [x, top + .4 * s, x + d * .4 * s, top - .1 * s, x + d * .28 * s, top + .3 * s], '#ffffff'); rr(c, x - w * 1.02, y + 5.6 * s, w * 2.04, 4 * s, 0, col2); rr(c, x + w * .3, top + .8 * s, .5 * s, .55 * s, .05 * s, 'rgba(0,0,0,.08)'); }
  if (out === 'frock') { c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y + 5 * s); c.lineTo(x + w, y + 5 * s); c.lineTo(x + w * 1.5, y + 9 * s); c.lineTo(x - w * 1.5, y + 9 * s); c.fill(); for (let i = 0; i < 18; i++) circ(c, x + (rnd(i) - .5) * w * 2.2, top + rnd(i + 3) * 6 * s, .09 * s, 'rgba(255,255,255,.7)'); }
  if (o.mala) for (let k = 0; k < (o.mala > 1 ? 3 : 1); k++) { c.beginPath(); c.ellipse(x, top + .1 * s + k * .25 * s, .55 * s + k * .18 * s, .95 * s + k * .35 * s, 0, .1, Math.PI - .1); c.lineWidth = .06 * s; c.strokeStyle = k === 1 ? '#c99a2e' : '#e3b84a'; c.stroke(); }
  if (o.cross) { line(c, x, top + .9 * s, x, top + 1.45 * s, .07 * s, '#e3b84a'); line(c, x - .17 * s, top + 1.07 * s, x + .17 * s, top + 1.07 * s, .07 * s, '#e3b84a'); if (!o.mala) { c.beginPath(); c.ellipse(x, top + .1 * s, .5 * s, .85 * s, 0, .2, Math.PI - .2); c.lineWidth = .035 * s; c.strokeStyle = '#e3b84a'; c.stroke(); } }
  if (o.id) { const [nm, role] = o.id.split('|'); line(c, x - .4 * s, top, x - .3 * s, top + 2.0 * s, .05 * s, '#2f5fa8'); line(c, x + .4 * s, top, x + .3 * s, top + 2.0 * s, .05 * s, '#2f5fa8'); rr(c, x - .5 * s, top + 2.0 * s, 1.0 * s, 1.3 * s, .06 * s, '#f6f6f2'); rr(c, x - .4 * s, top + 2.12 * s, .4 * s, .5 * s, .04 * s, '#c8d0d8'); circ(c, x - .2 * s, top + 2.3 * s, .1 * s, P.base); text(c, nm, x, top + 2.9 * s, .16 * s, '#333', { font: 'Helvetica,Arial', weight: '600' }); text(c, role || '', x, top + 3.12 * s, .12 * s, '#666', { font: 'Helvetica,Arial', weight: 'normal' }); }
  if (!behind) hands = [arm(-1, A[0]), arm(1, A[1])];
  if (o.hold) o.hold(c, hands[1][0], hands[1][1]);
  return { top, hands };
}
function seg(c, x1, y1, x2, y2, w, col) { const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); c.save(); c.translate(x1, y1); c.rotate(a); c.fillStyle = col; c.beginPath(); c.roundRect(-w * .15, -w / 2, l + w * .3, w, w * .12); c.fill(); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(0, 0, l, w / 2); c.restore(); }
// a whole person from the chest up: body + face (+ braid in front). x,y = between the eyes
function person2(c, x, y, s, look, o = {}) { body(c, x, y, s, F(look, o)); cface(c, x, y, s, F(look, o)); if ((o.hair || look.hair) === 'braid') braidFront(c, x, y, s, (o.hairCol || look.hairCol), o.braidSide || look.braidSide || 1); }

// ---------- cast presets (pick once, reuse in every shot) ----------
const CINE = {
  bride: { skin: 'wheat', hair: 'bun', lashes: 1, nosePin: 1, earrings: 1, outfit: 'saree', col: '#f4efe6', col2: '#f4efe6', border: '#d9a73a', mala: 2 },
  mother: { skin: 'wheat', hair: 'bun', lashes: 1, earrings: 1, outfit: 'saree', col: '#a8174e', col2: '#7a1a3a', border: '#d9a73a', mala: 1, specs: '#c99a2e', age: .3 },
  father: { skin: 'dusky', hair: 'wavy', hairCol: '#2a2420', moustache: '#2a2420', outfit: 'shirtMundu', cross: 1, age: .4 },
  grandpa: { skin: 'dusky', hair: 'balding', hairCol: HAIR.white, moustache: HAIR.white, outfit: 'banian', age: 1, specs: '#3a3a3a' },
  grandma: { skin: 'wheat', hair: 'bun', hairCol: HAIR.grey, earrings: 1, outfit: 'blouseOnly', col: '#f4efe6', col2: '#f4efe6', age: 1 },
  nurse: { skin: 'wheat', hair: 'braid', lashes: 1, nosePin: 1, outfit: 'scrubs', id: 'Anitha M.|Staff Nurse' },
  groom: { skin: 'deep', hair: 'curly', moustache: '#1a0f0a', beard: .25, outfit: 'shirtMundu', cross: 1, mala: 1 },
  mechanic: { skin: 'deep', hair: 'short', moustache: '#1a0f0a', beard: .35, outfit: 'overalls' },
  student: { skin: 'wheat', hair: 'braid', lashes: 1, outfit: 'churidar', col: '#3a6ab0', col2: '#2a4a80', border: '#f2f2f2' },
  youngMan: { skin: 'wheat', hair: 'short', beard: .2, outfit: 'suit', col: '#3a4252' },
  gulfMan: { skin: 'dusky', hair: 'short', moustache: '#1a0f0a', outfit: 'shirtMundu', col: '#8aa0b8', col2: '#f1ebdc' },
  girl: { skin: 'wheat', hair: 'bob', lashes: 1, outfit: 'frock', w: .8 },
};

// ---------- places (draw into a cached background; blur 14–30 for the reference-style bokeh) ----------
function stageBG(g) {   // wedding stage: flower wall, gold arch, purple carpet
  g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#4a1030'], [1, '#2a0a20']]); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 420; i++) { const x = rnd(i) * W, y = 120 + rnd(i + 1) * 1150; circ(g, x, y, 22 + rnd(i + 2) * 34, ['#d8306a', '#f2c04a', '#f6f0e4', '#e8682a', '#a8174e', '#f49ab8'][i % 6]); }
  g.lineWidth = 34; g.strokeStyle = '#d9a73a'; g.beginPath(); g.arc(540, 900, 430, Math.PI, 0); g.stroke(); for (const px of [110, 970]) rr(g, px - 22, 900, 44, 500, 8, '#d9a73a');
  g.fillStyle = lg(g, 0, 1350, 0, H, [[0, '#6a3a7a'], [1, '#3a1a4a']]); g.fillRect(0, 1350, W, 570);
}
function roomBG(g, o = {}) {   // warm brown home interior: holy picture, wall clock, a lamp glow
  g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#5a3824'], [1, '#2e1c12']]); g.fillRect(0, 0, W, H);
  g.fillStyle = rg(g, 300, 760, 30, 700, [[0, 'rgba(230,120,70,.55)'], [1, 'rgba(230,120,70,0)']]); g.fillRect(0, 0, W, H);
  rr(g, 110, 360, 190, 250, 8, '#7a5a2a'); rr(g, 126, 376, 158, 218, 4, '#2a3a6a'); circ(g, 205, 470, 50, '#c0392b'); g.fillStyle = '#f2c04a'; g.beginPath(); g.arc(205, 470, 70, 0, TAU); g.lineWidth = 6; g.strokeStyle = '#f2c04a'; g.stroke(); circ(g, 205, 650, 10, '#e83a2a');
  circ(g, 780, 420, 80, '#e8e2d8'); circ(g, 780, 420, 70, '#f6f2ea'); line(g, 780, 420, 780, 370, 6, '#333'); line(g, 780, 420, 815, 430, 5, '#333');
  if (o.door) { rr(g, 860, 520, 220, 900, 0, '#e8dccc'); rr(g, 880, 560, 180, 120, 0, 'rgba(0,0,0,.08)'); }
  g.fillStyle = '#3a2416'; g.fillRect(0, 1380, W, 540);
}
function rainHouseBG(g) {   // a lit two-storey house at night in heavy rain (add rainFx in the shot)
  g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#0e1a1a'], [1, '#1e2a26']]); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) circ(g, rnd(i) * W, 200 + rnd(i + 1) * 500, 120 + rnd(i + 2) * 120, i % 2 ? '#1a3a26' : '#24462e');
  rr(g, 200, 760, 680, 620, 0, '#d8cfc0'); poly(g, [140, 790, 540, 520, 940, 790], '#8a3a2a'); poly(g, [160, 1080, 540, 980, 920, 1080], '#7a3224');
  for (const [wx, wy] of [[300, 830], [640, 830], [300, 1150], [640, 1150]]) { rr(g, wx, wy, 140, 150, 4, '#5a4a3a'); rr(g, wx + 10, wy + 10, 120, 130, 2, '#f2b85a'); line(g, wx + 70, wy + 10, wx + 70, wy + 140, 6, '#5a4a3a'); g.fillStyle = rg(g, wx + 70, wy + 75, 10, 260, [[0, 'rgba(255,190,90,.35)'], [1, 'rgba(255,190,90,0)']]); g.fillRect(wx - 200, wy - 200, 540, 540); }
  g.fillStyle = '#16201c'; g.fillRect(0, 1380, W, 540);
}
function garageBG(g) {   // bus workshop: shutters, a red sign, a red bus side
  g.fillStyle = '#8a8c8a'; g.fillRect(0, 0, W, H); for (let k = 0; k < 9; k++) rr(g, 20 + k * 120, 0, 8, 1100, 0, 'rgba(0,0,0,.25)'); for (let k = 0; k < 4; k++) rr(g, 0, 120 + k * 60, W, 40, 0, 'rgba(255,255,255,.12)');
  rr(g, 0, 470, W, 120, 0, '#c0302a'); text(g, 'ANUGRAHA AUTO WORKS', 540, 520, 58, '#f6ece0', { font: 'Helvetica,Arial', weight: '700' }); text(g, 'BODY · PAINT · ENGINE', 540, 568, 26, 'rgba(255,240,220,.8)', { font: 'Helvetica,Arial', weight: '600' });
  rr(g, -40, 900, W + 80, 760, 30, '#c8281e'); rr(g, -40, 960, W + 80, 230, 0, '#1e2a40'); for (let k = 0; k < 5; k++) rr(g, 20 + k * 220, 980, 190, 190, 10, '#9cbcd8'); rr(g, -40, 1230, W + 80, 40, 0, '#f2c230'); rr(g, -40, 1280, W + 80, 14, 0, '#f6ece0');
  for (const wx of [60, 1020]) { circ(g, wx, 1640, 150, '#1a1a1a'); circ(g, wx, 1640, 80, '#9a9a9a'); circ(g, wx, 1640, 30, '#555'); }
  g.fillStyle = '#3a3a38'; g.fillRect(0, 1700, W, 220);
}
function hospitalBG(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#b8d4d0'], [1, '#7a9a96']]); g.fillRect(0, 0, W, H); for (let k = 0; k < 6; k++) { rr(g, 380 - k * 40, 120 + k * 30, 320 + k * 80, 26, 13, 'rgba(255,255,240,.9)'); } for (const d of [-1, 1]) for (let k = 0; k < 4; k++) rr(g, 540 + d * (260 + k * 90), 600 + k * 40, 70, 500 - k * 60, 4, d < 0 ? '#9ab8b4' : '#a8c4c0'); g.fillStyle = '#d8e0dc'; g.fillRect(0, 1350, W, 570); line(g, 0, 1352, W, 1352, 6, 'rgba(0,0,0,.1)'); }
function kitchenBG(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#4a3222'], [1, '#2a1c12']]); g.fillRect(0, 0, W, H); for (let r = 0; r < 7; r++) for (let k = 0; k < 7; k++) rr(g, 40 + k * 150, 300 + r * 110, 140, 100, 4, 'rgba(255,255,255,.05)'); for (let k = 0; k < 5; k++) { ell(g, 160 + k * 190, 640, 70, 24, '#d8dde0'); rr(g, 90 + k * 190, 640, 140, 120, 30, '#a8b0b4'); } g.fillStyle = rg(g, 540, 1300, 30, 500, [[0, 'rgba(255,140,50,.7)'], [1, 'rgba(255,140,50,0)']]); g.fillRect(0, 0, W, H); rr(g, 240, 1250, 600, 300, 20, '#6a4a3a'); g.fillStyle = '#2a1a10'; g.fillRect(0, 1550, W, 370); }
function churchBG(g) { g.fillStyle = lg(g, 0, 0, 0, 1300, [[0, '#7ab0d8'], [1, '#e8eef0']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) palm(g, -60 + i * 160, 1300, 500 + rnd(i) * 200, '#3a5a34', (rnd(i + 2) - .5) * .4); rr(g, 260, 500, 560, 900, 0, '#f6f2ea'); poly(g, [240, 520, 540, 300, 840, 520], '#f6f2ea'); line(g, 540, 120, 540, 300, 18, '#f6f2ea'); line(g, 490, 180, 590, 180, 18, '#f6f2ea'); rr(g, 470, 1000, 140, 400, [70, 70, 0, 0], '#6a4a3a'); for (const wx of [330, 690]) rr(g, wx, 700, 60, 200, [30, 30, 0, 0], '#3a5a8a'); circ(g, 540, 640, 70, '#3a5a8a'); g.fillStyle = '#c8b090'; g.fillRect(0, 1400, W, 520); }
function townBG(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#2a1a30'], [1, '#5a3a3a']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { const x = i * 130 - 20, h = 300 + rnd(i) * 300; rr(g, x, 1300 - h, 120, h, 0, ['#4a3a4a', '#5a4040', '#3a3a50'][i % 3]); rr(g, x + 10, 1300 - h + 20, 100, 40, 4, ['#e8443a', '#2f6fb0', '#f2c230'][i % 3]); } for (let i = 0; i < 60; i++) circ(g, rnd(i + 9) * W, 700 + rnd(i + 3) * 600, 18 + rnd(i) * 30, ['rgba(255,200,120,.6)', 'rgba(255,120,90,.5)', 'rgba(255,240,200,.5)'][i % 3]); g.fillStyle = '#2a2026'; g.fillRect(0, 1300, W, 620); }
function crowdBG(g, o = {}) { g.fillStyle = o.bg || '#4a2a20'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { const x = rnd(i) * W, y = 700 + rnd(i + 1) * 500, s = 90 + rnd(i + 2) * 40, col = ['#c03060', '#2f9a8a', '#e8a028', '#f4efe6', '#7a3aa0'][i % 5]; ell(g, x, y, s * .55, s * .7, SKIN.wheat.base); rr(g, x - s, y + s * .7, s * 2, s * 4, s * .4, col); ell(g, x, y - s * .35, s * .6, s * .45, '#18110d'); } }
function bedroomBG(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#1e1a2a'], [1, '#14101c']]); g.fillRect(0, 0, W, H); rr(g, 620, 300, 320, 440, 6, '#2a2430'); rr(g, 636, 316, 288, 408, 4, '#3a4a78'); circ(g, 830, 420, 40, '#f4ecd0'); g.fillStyle = rg(g, 780, 520, 20, 700, [[0, 'rgba(160,180,240,.3)'], [1, 'rgba(160,180,240,0)']]); g.fillRect(0, 0, W, H); rr(g, 60, 1250, 960, 260, 20, '#5a3a4a'); rr(g, 60, 1200, 960, 80, 30, '#e8e2d8'); }
function verandaRainBG(g) { g.fillStyle = '#2a2a2a'; g.fillRect(0, 0, W, H); g.fillStyle = lg(g, 0, 0, 0, 1200, [[0, '#3a4a48'], [1, '#56665e']]); g.fillRect(0, 0, W, 1200); for (let i = 0; i < 14; i++) circ(g, rnd(i) * W, 600 + rnd(i + 1) * 400, 140, i % 2 ? '#2e4a34' : '#3a5a3e'); for (const px of [60, 1020]) rr(g, px - 40, 0, 80, 1400, 4, '#e8e0d0'); rr(g, 0, 0, W, 90, 0, '#5a3a2a'); g.fillStyle = '#9a3a2a'; g.fillRect(0, 1350, W, 570); line(g, 0, 1352, W, 1352, 8, 'rgba(255,200,180,.2)'); }

// ---------- graphic overlays & effects ----------
function priceTag(c, x, y, s, big, small, sway = 0) {   // a gold price tag on a string
  c.save(); c.translate(x, y); c.rotate(sway); line(c, 0, -160 * s, 0, -40 * s, 3 * s, '#c8c0b0');
  c.fillStyle = lg(c, -170 * s, 0, 170 * s, 0, [[0, '#b8862a'], [.5, '#f2d27a'], [1, '#b8862a']]); c.beginPath(); c.moveTo(-170 * s, -20 * s); c.lineTo(-120 * s, -60 * s); c.lineTo(170 * s, -60 * s); c.lineTo(170 * s, 70 * s); c.lineTo(-120 * s, 70 * s); c.lineTo(-170 * s, 30 * s); c.closePath(); c.fill();
  circ(c, -130 * s, 5 * s, 10 * s, '#3a2a10'); text(c, big, 20 * s, -5 * s, 54 * s, '#3a2410', { font: 'Helvetica,Arial', weight: '700' }); if (small) text(c, small, 20 * s, 42 * s, 26 * s, '#4a3418');
  c.restore();
}
function bigNumber(c, lt, big, small, o = {}) {   // full-frame graphic: a big figure on deep red (salary, dowry, years)
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, o.top || '#8a1a1a'], [1, o.bottom || '#5a0e10']]); c.fillRect(0, 0, W, H);
  for (let k = 0; k < 12; k++) line(c, 0, 300 + k * 140, W, 300 + k * 140, 2, 'rgba(255,220,160,.06)'); rr(c, 0, 250, W, 12, 0, 'rgba(230,190,90,.6)');
  const a = ease(clamp(lt / .6)), sc = .9 + .1 * a; c.save(); c.globalAlpha = a; c.translate(540, 940); c.scale(sc, sc);
  if (o.coin) { c.fillStyle = rg(c, -40, -40, 20, 300, [[0, '#f6a25a'], [1, '#b85a24']]); c.beginPath(); c.arc(0, 0, 300, 0, TAU); c.fill(); c.lineWidth = 10; c.strokeStyle = 'rgba(255,220,170,.5)'; c.stroke(); }
  text(c, big, 0, -20, 170, '#f6d27a', { font: 'Helvetica,Arial', weight: '700', shadow: 'rgba(0,0,0,.4)', blur: 20 }); if (small) text(c, small, 0, 120, 70, '#f6d27a'); c.restore();
}
function petalsFx(c, lt, n = 24, cols = ['#e83a6a', '#f2a03a', '#f6e0e8']) { for (let i = 0; i < n; i++) { const u = (lt * .12 + rnd(i)) % 1, x = rnd(i + 5) * W + Math.sin(lt + i) * 60, y = -60 + u * (H + 120); ell(c, x, y, 16, 9, cols[i % cols.length], lt * 2 + i); } }
function rainFx(c, lt, n = 140, a = .45) { for (let i = 0; i < n; i++) { const x = (rnd(i) * W + lt * 260) % W, y = (rnd(i + 1) * H + lt * 2400) % H; line(c, x, y, x - 12, y + 60, 2.5, `rgba(${200 + i % 50},${180 + i % 60},140,${a})`); } }
function sparkleFx(c, lt, pts) { pts.forEach(([x, y], i) => { const a = Math.max(0, Math.sin(lt * 4 + i * 1.7)); if (a < .3) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(lt); for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); poly(c, [0, -22, 4, 0, 0, 22, -4, 0], '#fff8e0'); } c.restore(); }); }
function goldNecklace(c, x, y, s, t) {   // layered Kerala bridal gold, for jewellery close-ups
  for (let r = 0; r < 3; r++) { const ry = (220 + r * 110) * s, rx = (260 + r * 70) * s; for (let k = 0; k <= 22; k++) { const a = Math.PI * (.12 + .76 * k / 22), px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry; if (r === 1) { c.save(); c.translate(px, py); c.rotate(a - Math.PI / 2); rr(c, -12 * s, -6 * s, 24 * s, 60 * s, 10 * s, '#d8a53a'); rr(c, -7 * s, 4 * s, 14 * s, 40 * s, 7 * s, '#f2d27a'); c.restore(); } else { circ(c, px, py, (r ? 16 : 11) * s, '#e0b04a'); circ(c, px - 3 * s, py - 3 * s, 5 * s, '#fff0c0'); if (k % 5 === 0) circ(c, px, py, 7 * s, r ? '#2a8a5a' : '#c0304a'); } } }
  c.fillStyle = rg(c, x, y + 520 * s, 10 * s, 110 * s, [[0, '#f6d888'], [1, '#b8862a']]); c.beginPath(); c.arc(x, y + 520 * s, 100 * s, 0, TAU); c.fill(); c.lineWidth = 6 * s; c.strokeStyle = '#8a6218'; c.stroke(); line(c, x, y + 470 * s, x, y + 570 * s, 8 * s, '#8a6218'); line(c, x - 35 * s, y + 505 * s, x + 35 * s, y + 505 * s, 8 * s, '#8a6218');
}
function plateFx(c, x, y, s) { ell(c, x, y, 330 * s, 300 * s, '#c8ccd0'); ell(c, x, y, 290 * s, 260 * s, '#e8ecee'); for (let i = 0; i < 40; i++) ell(c, x - 80 * s + (rnd(i) - .5) * 300 * s, y + (rnd(i + 1) - .5) * 280 * s, 34 * s, 22 * s, '#f6ecd8', rnd(i) * 3); ell(c, x + 130 * s, y + 20 * s, 110 * s, 120 * s, '#c8381e'); for (let k = 0; k < 3; k++) ell(c, x + 120 * s + k * 20 * s, y + k * 30 * s, 40 * s, 14 * s, '#8a2a14', .6); }
