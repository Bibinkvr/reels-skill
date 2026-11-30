// style.js – INK SKETCH: hand-drawn ink lines on textured coloured paper. Wobbly double strokes, colour fills that
// sit a little off the lines, scribbly hair, pastel buildings, handwritten words. Our own characters.
'use strict';
const STYLE = {
  id: 'inksketch', name: 'Ink Sketch Reels', tagline: 'hand-drawn ink · textured paper · wobbly lines · handwritten words',
  caption: { y: 1700, size: 40, color: '#ffffff', mode: 'plain', shadow: 'rgba(20,30,60,.5)', weight: 600, font: '"Chalkboard SE","Comic Sans MS",' + '"Malayalam Sangam MN","Noto Sans Malayalam",sans-serif' },
  grade: { warm: 0, glow: .1, vignette: .12, vigCol: '20,30,60', grain: .07 },
  ui: { bg: '#4a6aa8', head: '#3a5a98', title: '#ffffff', text: 'rgba(255,255,255,.9)', line: 'rgba(255,255,255,.7)', font: '"Chalkboard SE","Comic Sans MS",sans-serif', shade: '30,50,100' },
  castFrame: { y: 640, s: 110, crop: [240, 300, 600, 1150] },
  castNote: 'ink-line people · scribbly hair · off-register colour',
  placeNote: 'paper skies, pastel towns, rooftops · draw it like a picture book',
};
const INK = '#1e1a22';
// a wobbly ink line through points; seeded so it doesn't flicker
function wob(c, pts, w = 4, col = INK, seed = 1, j = 2.2) { for (let pass = 0; pass < 2; pass++) { c.beginPath(); pts.forEach(([x, y], i) => { const jx = (rnd(seed + i * 7 + pass * 31) - .5) * j, jy = (rnd(seed + i * 13 + pass * 17) - .5) * j; i ? c.lineTo(x + jx, y + jy) : c.moveTo(x + jx, y + jy); }); c.lineWidth = w * (pass ? .55 : 1); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.stroke(); } }
const arcPts = (x, y, rx, ry, a0, a1, n = 24) => [...Array(n + 1)].map((_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
function paper(g, col) { g.fillStyle = col; g.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${rnd(i) * .05})`; g.fillRect(rnd(i + 1) * W, rnd(i + 2) * H, 2 + rnd(i + 3) * 30, 1 + rnd(i + 4) * 3); } for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${rnd(i + 9) * .04})`; g.fillRect(rnd(i + 5) * W, rnd(i + 6) * H, 2 + rnd(i + 7) * 20, 1 + rnd(i + 8) * 2); } }
// an ink-sketch person, full figure: x,y = between the eyes, s = head radius
function inkPerson(c, x, y, s, o = {}) {
  const skin = o.skin || '#e8b088', sd = 3 + s * .03, seed = o.seed || 7, legL = 1.7 * s * (o.height || 1), bodyL = 1.9 * s * (o.height || 1);
  const sw = o.sway || 0, neckY = y + 1.05 * s, hipY = neckY + bodyL, footY = hipY + legL;
  // legs
  for (const d of [-1, 1]) { const lx = x + d * .35 * s, fx = lx + d * .2 * s + (o.step ? d * Math.sin(o.step) * .4 * s : 0); wob(c, [[lx, hipY - .1 * s], [(lx + fx) / 2, hipY + legL * .5], [fx, footY]], sd * 1.2, INK, seed + d); ell(c, fx + d * .12 * s, footY + .04 * s, .26 * s, .1 * s, o.shoe || '#e8a838'); }
  // dress / shirt
  const dc = o.dress || '#f6f2ea', stripe = o.stripe;
  c.save(); c.translate(3, 4); c.fillStyle = dc; c.beginPath(); c.moveTo(x - .5 * s, neckY); c.lineTo(x + .5 * s, neckY); c.lineTo(x + (o.skirt === false ? .55 : .95) * s, hipY + (o.skirt === false ? 0 : .2 * s)); c.lineTo(x - (o.skirt === false ? .55 : .95) * s, hipY + (o.skirt === false ? 0 : .2 * s)); c.closePath(); c.fill(); c.restore();
  if (stripe) for (let k = 1; k < 8; k++) { const yy = neckY + k * bodyL / 8, wdt = .5 + (o.skirt === false ? .05 : .45) * k / 8; wob(c, [[x - wdt * s, yy], [x + wdt * s, yy]], 4, stripe, seed + k * 3, 3); }
  wob(c, [[x - .5 * s, neckY], [x - (o.skirt === false ? .55 : .95) * s, hipY + (o.skirt === false ? 0 : .2 * s)], [x + (o.skirt === false ? .55 : .95) * s, hipY + (o.skirt === false ? 0 : .2 * s)], [x + .5 * s, neckY]], sd, INK, seed + 40);
  if (o.pants) for (const d of [-1, 1]) { c.fillStyle = o.pants; c.fillRect(x + d * .35 * s - .2 * s, hipY, .4 * s, legL * .8); }
  // arms (angles from straight down)
  const A = o.arms || [[-.25, -.1], [.25, .1]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .48 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .95 * s, ey = sy + Math.cos(a1) * .95 * s, hx = ex + Math.sin(a2) * .85 * s, hy = ey + Math.cos(a2) * .85 * s; wob(c, [[sx, sy], [ex, ey], [hx, hy]], sd * 1.1, INK, seed + 60 + d); circ(c, hx, hy, .13 * s, skin); wob(c, arcPts(hx, hy, .13 * s, .13 * s, 0, TAU, 10), 2.5, INK, seed + 70 + d, 1.4); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  c.save(); c.translate(2, 3); circ(c, x, y, .95 * s, skin); c.restore();
  wob(c, arcPts(x, y, .95 * s, 1.0 * s, 0, TAU, 30), sd, INK, seed + 80);
  // hair: scribble strokes
  const hairCol = o.hairCol || INK, hs = o.hair || 'wild';
  const nStr = hs === 'wild' ? 46 : hs === 'neat' ? 22 : hs === 'long' ? 34 : hs === 'bald' ? 0 : 26;
  for (let k = 0; k < nStr; k++) { const a = Math.PI * (1.0 + rnd(seed + k) * 1.0); if (hs === "long" && Math.abs(Math.cos(a)) < .6) continue; const r0 = .82 * s, len = (hs === 'wild' ? .7 + rnd(k + seed) * .7 : hs === 'long' ? 1.6 : .35) * s, x0 = x + Math.cos(a) * r0, y0 = y + Math.sin(a) * r0 - .1 * s; const ang = a + (rnd(k * 3 + seed) - .5) * (hs === 'wild' ? 1.4 : .4); const x1 = hs === 'long' ? x0 + Math.cos(a) * .15 * s : x0 + Math.cos(ang) * len, y1 = hs === 'long' ? y0 + len : y0 + Math.sin(ang) * len; wob(c, [[x0, y0], [(x0 + x1) / 2 + (rnd(k) - .5) * .2 * s, (y0 + y1) / 2], [x1, y1]], 3.2, hairCol, seed + 100 + k, 2); }
  if (hs === "neat" || hs === "bun" || hs === "long") { c.fillStyle = hairCol; c.beginPath(); c.ellipse(x, y - .45 * s, .9 * s, .55 * s, 0, Math.PI, 0); c.fill(); }
  if (hs === 'bun') { circ(c, x + .1 * s, y - 1.05 * s, .32 * s, hairCol); }
  // face: closed happy arcs or dots
  const open = o.open == null ? 0 : o.open, sm = o.smile == null ? .6 : o.smile;
  for (const d of [-1, 1]) { const ex = x + d * .32 * s, ey = y + .05 * s; if (open > .3) circ(c, ex, ey, .07 * s, INK); else wob(c, arcPts(ex, ey - .02 * s, .13 * s, .08 * s, .2, Math.PI - .2, 8), 3, INK, seed + 120 + d, 1); }
  wob(c, [[x - .04 * s, y + .25 * s], [x + .02 * s, y + .38 * s]], 2.5, INK, seed + 130, 1);
  if (o.talk) { circ(c, x, y + .58 * s, .08 * s + .06 * s * o.talk, '#b03a3a'); } else wob(c, arcPts(x, y + .42 * s, .18 * s, .12 * s * Math.max(.2, sm), .25, Math.PI - .25, 8), 3, INK, seed + 140, 1);
  circ(c, x - .55 * s, y + .35 * s, .12 * s, 'rgba(230,90,90,.35)'); circ(c, x + .55 * s, y + .35 * s, .12 * s, 'rgba(230,90,90,.35)');
  if (o.specs) for (const d of [-1, 1]) wob(c, arcPts(x + d * .32 * s, y + .05 * s, .2 * s, .18 * s, 0, TAU, 12), 2.5, INK, seed + 150 + d, 1);
  if (o.beard) for (let k = 0; k < 18; k++) { const a = Math.PI * (.15 + .7 * k / 17); wob(c, [[x + Math.cos(a) * .8 * s, y + Math.sin(a) * .85 * s], [x + Math.cos(a) * .95 * s, y + Math.sin(a) * 1.05 * s]], 3, INK, seed + 160 + k, 1.5); }
}
STYLE.draw = (c, x, y, s, look, o) => inkPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  girl: { hair: 'wild', dress: '#f6f2ea', stripe: '#d84a3a', shoe: '#e8a838', seed: 7 },
  boy: { hair: 'neat', dress: '#f2d24a', skirt: false, pants: '#3a5aa8', shoe: '#3a3a3a', seed: 21, open: 1 },
  mom: { hair: 'bun', dress: '#e87a8a', shoe: '#5a3a3a', seed: 33, height: 1.25 },
  dad: { hair: 'neat', dress: '#7ab0a0', skirt: false, pants: '#3a3a4a', beard: 1, seed: 45, height: 1.3, open: 1 },
  grandma: { hair: 'bun', hairCol: '#9a9a9a', dress: '#f6f2ea', stripe: '#3a8a6a', specs: 1, seed: 57, height: 1.15 },
  friend: { hair: 'long', dress: '#9a7ad0', shoe: '#e8e0d0', seed: 69 },
};
// ---------- places (paper backgrounds) ----------
function inkTown(g, col = '#5f86c8') { paper(g, col); const bs = [[60, 1500, 110, 260, '#e8a838'], [160, 1560, 120, 200, '#e8735a'], [290, 1520, 110, 240, '#ecebe2'], [410, 1580, 120, 180, '#7a8a6a'], [540, 1500, 130, 260, '#c8a0c8'], [680, 1560, 120, 200, '#e8a838'], [810, 1520, 120, 240, '#e8735a'], [940, 1560, 120, 200, '#ecebe2']]; bs.forEach(([x, y, w, h, cl], i) => { g.fillStyle = cl; g.fillRect(x + 4, y - h + 5, w, h + 400); wob(g, [[x, y + 400], [x, y - h], [x + w, y - h], [x + w, y + 400]], 4, INK, i * 9); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) wob(g, [[x + 15 + k * 32, y - h + 25 + r * 50], [x + 15 + k * 32, y - h + 50 + r * 50]], 6, 'rgba(30,26,34,.55)', i * 50 + r * 3 + k, 1.5); if (i % 3 === 0) wob(g, [[x + w / 2, y - h], [x + w / 2, y - h - 70]], 3, INK, i + 300); }); }
function inkRope(g) { inkTown(g); wob(g, [[-20, 1380], [270, 1420], [540, 1440], [810, 1420], [1100, 1380]], 4, INK, 999, 3); }
function inkRoof(g) { paper(g, '#e8a888'); g.fillStyle = '#c8705a'; g.fillRect(0, 1300, W, 620); wob(g, [[0, 1300], [W, 1300]], 5, INK, 4); for (let k = 0; k < 6; k++) wob(g, [[60 + k * 180, 1360], [60 + k * 180, 1900]], 3, 'rgba(30,26,34,.4)', k + 10); circ(g, 820, 500, 120, '#f8e0a0'); wob(g, arcPts(820, 500, 120, 120, 0, TAU, 30), 4, INK, 22); }
function inkPark(g) { paper(g, '#9ac8a0'); for (let i = 0; i < 5; i++) { const tx = 120 + i * 220, ty = 1200 - rnd(i) * 100; g.fillStyle = '#5a9a5a'; g.beginPath(); g.arc(tx + 4, ty - 120, 110, 0, TAU); g.fill(); wob(g, arcPts(tx, ty - 120, 110, 110, 0, TAU, 24), 4, INK, i * 11); wob(g, [[tx, ty - 20], [tx, ty + 180]], 6, INK, i * 13); } g.fillStyle = '#7ab07a'; g.fillRect(0, 1380, W, 540); wob(g, [[0, 1380], [W, 1380]], 4, INK, 77); }
function inkKitchen(g) { paper(g, '#f2e2c4'); g.fillStyle = '#e8d0a0'; g.fillRect(0, 1250, W, 670); wob(g, [[0, 1250], [W, 1250]], 4, INK, 5); g.fillStyle = '#d8a060'; g.fillRect(120, 1000, 840, 260); wob(g, [[120, 1000], [960, 1000], [960, 1260], [120, 1260], [120, 1000]], 4, INK, 6); for (let k = 0; k < 4; k++) { const px = 230 + k * 200; g.fillStyle = '#b8c0c8'; g.beginPath(); g.ellipse(px, 960, 70, 40, 0, 0, TAU); g.fill(); wob(g, arcPts(px, 960, 70, 40, 0, TAU, 16), 3, INK, 40 + k); } wob(g, [[700, 300], [960, 300], [960, 640], [700, 640], [700, 300]], 4, INK, 8); }
function inkNight(g) { inkTown(g, '#24305a'); for (let i = 0; i < 40; i++) { const x = rnd(i + 3) * W, y = rnd(i + 4) * 900; wob(g, [[x - 8, y], [x + 8, y]], 3, '#f8f0c0', i); wob(g, [[x, y - 8], [x, y + 8]], 3, '#f8f0c0', i + 50); } circ(g, 820, 360, 80, '#f8f0c8'); }
function inkBeach(g) { paper(g, '#8ac0e0'); g.fillStyle = '#4a88c0'; g.fillRect(0, 1100, W, 300); for (let k = 0; k < 8; k++) wob(g, [[k * 140, 1150 + (k % 2) * 40], [k * 140 + 90, 1150 + (k % 2) * 40]], 4, '#f2f8ff', k); g.fillStyle = '#f0d8a0'; g.fillRect(0, 1400, W, 520); wob(g, [[0, 1400], [W, 1400]], 4, INK, 3); circ(g, 300, 420, 100, '#f8d878'); }
STYLE.places = { rope: ['Tightrope town', inkRope, 0], town: ['Pastel town', g => inkTown(g), 0], roof: ['Rooftop', inkRoof, 0], park: ['Park', inkPark, 0], kitchen: ['Kitchen', inkKitchen, 0], night: ['Night town', inkNight, 0], beach: ['Beach', inkBeach, 0] };
STYLE.castList = [['girl', 'Wild-hair girl', 'town', { arms: [[-.3, -.2], [2.6, 2.9]] }], ['boy', 'Boy', 'park'], ['mom', 'Amma', 'kitchen'], ['dad', 'Achan', 'roof'], ['grandma', 'Ammoomma', 'kitchen'], ['friend', 'Friend', 'beach']];
STYLE.cover = g => { inkRope(g); inkPerson(g, 540, 820, 110, F(STYLE.cast.girl, { arms: [[-1.7, -1.5], [1.7, 1.5]] })); handText(g, 'ഒരു ചെറിയ കുഴപ്പം', 540, 520, 64); handText(g, 'ഒരു ചെറിയ മാജിക്', 540, 620, 64); };
// handwritten words along a gentle arc, the style's signature title look
function handText(c, s, x, y, size = 60, col = '#ffffff', arc = 0) { c.save(); c.translate(x, y); c.rotate(arc); text(c, s, 0, 0, size, col, { font: '"Chalkboard SE","Comic Sans MS","Malayalam Sangam MN",sans-serif', weight: '600', shadow: 'rgba(20,30,60,.4)', blur: 6 }); c.restore(); }
