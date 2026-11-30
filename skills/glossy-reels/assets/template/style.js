// style.js – GLOSSY 3D: a clean, shiny 3D-render look made with gradients. Smooth glossy characters with big heads
// and specular highlights, pastel-blue homes with soft daylight, floating UI elements (phones, cards, follow buttons),
// bold teal-outlined captions. Good for parenting, awareness and "don't believe everything online" stories. Our own characters.
'use strict';
const STYLE = {
  id: 'glossy', name: 'Glossy 3D Reels', tagline: 'glossy 3D characters · pastel homes · floating UI · teal captions',
  caption: { y: 1180, size: 48, color: '#2ae0c8', hi: '#ffffff', mode: 'word', shadow: 'rgba(10,40,40,.9)', weight: 800 },
  grade: { warm: .02, glow: .15, vignette: .22, vigCol: '20,40,60', grain: .02 },
  ui: { bg: '#1e3a4a', head: '#2a5a6a', title: '#2ae0c8', shade: '20,40,50' },
  castFrame: { y: 700, s: 140, crop: [210, 320, 660, 1100] },
  castNote: 'glossy 3D people · big heads · soft daylight',
  placeNote: 'pastel homes, stairs, nurseries, space-blue info scenes',
};
const shadeG = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
function gloss(c, x, y, rx, ry, col, spec = .55) { c.fillStyle = rg(c, x - rx * .3, y - ry * .35, rx * .05, Math.max(rx, ry) * 1.2, [[0, shadeG(col, 1.3)], [.5, col], [1, shadeG(col, .6)]]); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); c.fillStyle = `rgba(255,255,255,${spec})`; c.beginPath(); c.ellipse(x - rx * .35, y - ry * .5, rx * .28, ry * .14, -.5, 0, TAU); c.fill(); }
function glossTube(c, x1, y1, x2, y2, w, col) { const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); c.save(); c.translate(x1, y1); c.rotate(a); c.fillStyle = lg(c, 0, -w / 2, 0, w / 2, [[0, shadeG(col, 1.3)], [.4, col], [1, shadeG(col, .62)]]); c.beginPath(); c.roundRect(-w / 2, -w / 2, l + w, w, w / 2); c.fill(); c.restore(); }
// a glossy figure: x,y = between the eyes, s = head radius
function glPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#e0a070', cl = o.cloth || '#f2c040', baby = o.baby, neckY = y + .9 * s, hipY = neckY + (baby ? .9 : 1.7) * s, footY = hipY + (baby ? .6 : 1.6) * s;
  ell(c, x, footY + .05 * s, .9 * s, .14 * s, 'rgba(20,40,60,.18)');
  if (o.walker) { gloss(c, x, hipY + .2 * s, 1.3 * s, .7 * s, '#f2902a', .4); rr(c, x - 1.3 * s, hipY - .1 * s, 2.6 * s, .25 * s, .12 * s, '#e8802a'); for (const d of [-1, 1]) circ(c, x + d * 1.0 * s, hipY + .85 * s, .14 * s, '#3a3a3a'); }
  for (const d of [-1, 1]) if (!o.walker) { glossTube(c, x + d * .3 * s, hipY, x + d * .32 * s, footY, .32 * s, o.legs || sk); gloss(c, x + d * .35 * s, footY, .22 * s, .1 * s, '#3a3a4a', .2); }
  gloss(c, x, (neckY + hipY) / 2 + .1 * s, .7 * s, (hipY - neckY) / 2 + .3 * s, cl, .3);
  if (o.dupatta) glossTube(c, x - .55 * s, neckY + .2 * s, x + .45 * s, hipY + .1 * s, .26 * s, o.dupatta);
  const A = o.arms || [[-.25, -.1], [.25, .1]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .6 * s, sy = neckY + .35 * s, ex = sx + Math.sin(a1) * .7 * s, ey = sy + Math.cos(a1) * .7 * s, hx = ex + Math.sin(a2) * .65 * s, hy = ey + Math.cos(a2) * .65 * s; glossTube(c, sx, sy, ex, ey, .28 * s, o.sleeve ? cl : sk); glossTube(c, ex, ey, hx, hy, .24 * s, sk); gloss(c, hx, hy, .16 * s, .16 * s, sk, .3); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  if (o.hair === 'long' || o.hair === 'bun') gloss(c, x, y - .1 * s, 1.05 * s, 1.05 * s, o.hairCol || '#2a1a12', .25);
  if (o.hair === 'bun') gloss(c, x, y - 1.05 * s, .32 * s, .28 * s, o.hairCol || '#2a1a12', .3);
  for (const d of [-1, 1]) gloss(c, x + d * .95 * s, y + .1 * s, .15 * s, .2 * s, sk, .15);
  gloss(c, x, y, 1.0 * s, .98 * s, sk, .35);
  if (o.hair && o.hair !== 'none') { c.fillStyle = lg(c, x, y - s, x, y, [[0, shadeG(o.hairCol || '#2a1a12', 1.8)], [1, o.hairCol || '#2a1a12']]); c.beginPath(); c.ellipse(x, y - .3 * s, 1.02 * s, .75 * s, 0, Math.PI * 1.02, Math.PI * 1.98); if (o.hair === 'tuft') { c.closePath(); c.fill(); gloss(c, x + .1 * s, y - .95 * s, .18 * s, .12 * s, o.hairCol || '#2a1a12', .3); } else { c.quadraticCurveTo(x + .5 * s, y - .5 * s, x, y - .62 * s); c.quadraticCurveTo(x - .5 * s, y - .5 * s, x - 1.0 * s, y - .38 * s); c.closePath(); c.fill(); } }
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0;
  for (const d of [-1, 1]) { const ex = x + d * .34 * s, ey = y + .02 * s; if (open > .2) { gloss(c, ex, ey, .14 * s, .17 * s * open, '#2a1a12', .9); } else { c.beginPath(); c.arc(ex, ey, .13 * s, .2, Math.PI - .2); c.lineWidth = .05 * s; c.strokeStyle = '#2a1a12'; c.stroke(); } line(c, ex - d * .12 * s, ey - .3 * s - (o.worry ? .05 * s : 0), ex + d * .16 * s, ey - .31 * s + (o.angry ? .06 * s : 0), .05 * s, '#3a2418'); }
  gloss(c, x, y + .32 * s, .1 * s, .07 * s, shadeG(sk, .85), .4);
  if (o.talk) { c.fillStyle = '#6a2418'; c.beginPath(); c.ellipse(x, y + .6 * s, .14 * s, .05 * s + .1 * s * o.talk, 0, 0, TAU); c.fill(); } else { c.beginPath(); c.arc(x, y + .48 * s + (sm < 0 ? .2 * s : 0), .18 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .2, sm < 0 ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .05 * s; c.strokeStyle = '#7a3424'; c.stroke(); }
  circ(c, x - .6 * s, y + .3 * s, .15 * s, 'rgba(240,110,100,.25)'); circ(c, x + .6 * s, y + .3 * s, .15 * s, 'rgba(240,110,100,.25)');
  if (o.bindi) circ(c, x, y - .32 * s, .05 * s, o.bindi);
}
STYLE.draw = (c, x, y, s, look, o) => glPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  baby: { skin: '#e8b080', cloth: '#f8d040', baby: 1, hair: 'tuft', hairCol: '#5a3a22' },
  babyWalker: { skin: '#e8b080', cloth: '#f8d040', baby: 1, hair: 'tuft', hairCol: '#5a3a22', walker: 1 },
  mother: { skin: '#c88a5a', cloth: '#9a8ad8', dupatta: '#f2f2f8', hair: 'bun', bindi: '#a02a2a', sleeve: 1 },
  doctor: { skin: '#b07a4e', cloth: '#f4f6f8', hair: 'short', sleeve: 1 },
  grandma: { skin: '#c88a5a', cloth: '#f2ece0', hair: 'bun', hairCol: '#d8d4cc' },
  kid: { skin: '#e0a070', cloth: '#3aa0d8', hair: 'short' },
};
// ---------- places ----------
function glHome(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#a8cce8'], [1, '#8ab4d8']]); g.fillRect(0, 0, W, H); rr(g, 380, 220, 320, 440, 8, '#ffffff'); rr(g, 396, 236, 288, 408, 4, '#e8f4fc'); g.fillStyle = rg(g, 540, 440, 30, 600, [[0, 'rgba(255,255,255,.6)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(0, 0, W, H); rr(g, 330, 210, 40, 470, 20, '#f8f8f8'); rr(g, 710, 210, 40, 470, 20, '#f8f8f8'); g.fillStyle = lg(g, 0, 1250, 0, H, [[0, '#f2e6d4'], [1, '#e2d2bc']]); g.fillRect(0, 1250, W, 670); line(g, 0, 1250, W, 1250, 6, 'rgba(0,0,0,.06)'); palm(g, 900, 1250, 260, '#4a8a5a', 0); rr(g, 860, 1180, 80, 80, 10, '#e8803a'); }
function glStairs(g) { glHome(g); for (let k = 0; k < 7; k++) { rr(g, 560 + k * 70, 1250 - k * 90, 520, 90, 0, k % 2 ? '#f6f2ea' : '#ece6dc'); rr(g, 560 + k * 70, 1250 - k * 90, 520, 14, 0, '#c89a6a'); } line(g, 560, 1150, 1040, 600, 14, '#8a5a3a'); for (let k = 0; k < 8; k++) line(g, 580 + k * 60, 1150 - k * 69, 580 + k * 60, 1250 - k * 69, 6, '#f8f8f8'); }
function glSpace(g) { g.fillStyle = rg(g, 540, 900, 50, 1300, [[0, '#1e3a6a'], [1, '#0a1428']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) circ(g, rnd(i) * W, rnd(i + 1) * H, 1 + rnd(i + 2) * 2.5, 'rgba(255,255,255,.7)'); }
function glNursery(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#f8e6d8'], [1, '#f2d4c4']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 20; i++) circ(g, rnd(i) * W, rnd(i + 1) * 1100, 14, 'rgba(255,255,255,.5)'); g.fillStyle = '#e8c8b0'; g.fillRect(0, 1250, W, 670); rr(g, 600, 900, 380, 360, 20, '#ffffff'); for (let k = 0; k < 6; k++) rr(g, 620 + k * 60, 920, 16, 320, 8, '#f2e0d0'); }
function glDark(g) { g.fillStyle = rg(g, 540, 900, 50, 1200, [[0, '#4a3a2a'], [1, '#1a120a']]); g.fillRect(0, 0, W, H); rr(g, 0, 1300, W, 620, 0, '#2a1e14'); }
function glPhone(c, x, y, s, fill) { gloss(c, x, y, 230 * s, 460 * s, '#1a2a2a', .1); rr(c, x - 200 * s, y - 420 * s, 400 * s, 840 * s, 40 * s, '#e8f2ee'); rr(c, x - 200 * s, y - 420 * s, 400 * s, 90 * s, [40 * s, 40 * s, 0, 0], '#1e6a5a'); if (fill) fill(c, x, y, s); else for (let k = 0; k < 5; k++) { rr(c, x - 170 * s, y - 280 * s + k * 140 * s, 260 * s, 90 * s, 20 * s, k % 2 ? '#d8f2e0' : '#ffffff'); } }
function glFollow(c, x, y, s, on) { c.fillStyle = on ? '#2ae0c8' : '#7a6ae8'; c.beginPath(); c.roundRect(x - 140 * s, y - 40 * s, 280 * s, 80 * s, 40 * s); c.fill(); text(c, on ? '✓ Following' : '+ Follow', x, y + 2 * s, 34 * s, '#ffffff', { font: 'Helvetica,Arial', weight: '700' }); }
STYLE.places = { home: ['Pastel home', glHome, 0], stairs: ['Stairs', glStairs, 0], nursery: ['Nursery', glNursery, 0], space: ['Info space', glSpace, 0], dark: ['Dark room', glDark, 0] };
STYLE.castList = [['baby', 'Baby', 'nursery', { smile: .9 }], ['babyWalker', 'Baby in walker', 'home', { smile: .9 }], ['mother', 'Amma', 'home', { smile: .4 }], ['doctor', 'Doctor', 'home', { smile: .3 }], ['grandma', 'Ammoomma', 'home', { smile: .5 }], ['kid', 'Kid', 'nursery', { smile: .7 }]];
STYLE.cover = g => { glHome(g); glPerson(g, 360, 900, 110, F(STYLE.cast.mother, { smile: .5, lookX: .6, arms: [[-.25, -.1], [.9, 1.5]] })); glPerson(g, 700, 1160, 100, F(STYLE.cast.babyWalker, { smile: 1 })); glFollow(g, 700, 620, 1.2, false); };
