// style.js – PAPER CRAFT: a layered cut-paper diorama. Torn paper edges with soft drop shadows, cream textured paper,
// paper-figure people, a cut-paper map of Kerala, hand-written notes pinned on, gold pots and money labels, and dark
// title cards with gold Malayalam text. Great for money, history and "how it works" explainers. Our own characters.
'use strict';
const STYLE = {
  id: 'papercraft', name: 'Paper Craft Reels', tagline: 'cut-paper dioramas · torn edges · notes & labels · Kerala maps',
  caption: { y: 1480, size: 40, color: '#2a2018', mode: 'box', box: 'rgba(250,244,230,.96)', border: 'rgba(60,40,20,.35)', weight: 700, shadow: null, maxW: 760 },
  grade: { warm: .1, glow: .15, vignette: .3, vigCol: '30,20,10', grain: .07 },
  ui: { bg: '#1e1a14', head: '#2e2418', title: '#e8b84a', shade: '24,20,14' },
  castFrame: { y: 700, s: 140, crop: [210, 320, 660, 1100] },
  castNote: 'paper-cut people · layered with shadows',
  placeNote: 'paper tables, rooms, maps, title cards · torn edges everywhere',
};
const PAPER = (() => { const k = document.createElement('canvas'); k.width = k.height = 256; const q = k.getContext('2d'); for (let i = 0; i < 1800; i++) { q.fillStyle = rnd(i) > .5 ? `rgba(255,255,255,${rnd(i + 1) * .1})` : `rgba(80,50,20,${rnd(i + 2) * .08})`; q.fillRect(rnd(i + 3) * 256, rnd(i + 4) * 256, 1 + rnd(i + 5) * 5, 1); } return k; })();
// a paper layer: fill a path with colour + paper grain + drop shadow
function ppr(c, pathFn, col, shadow = 10) { c.save(); c.shadowColor = 'rgba(40,20,0,.35)'; c.shadowBlur = shadow; c.shadowOffsetY = shadow * .5; pathFn(); c.fillStyle = col; c.fill(); c.restore(); c.save(); pathFn(); c.clip(); c.fillStyle = c.createPattern(PAPER, 'repeat'); c.fillRect(0, 0, W, H); c.restore(); }
function tornRect(c, x, y, w, h, seed = 1, jag = 10) { return () => { c.beginPath(); const n = Math.ceil(w / 18), m = Math.ceil(h / 18); for (let i = 0; i <= n; i++) c.lineTo(x + i * w / n, y + (rnd(seed + i) - .5) * jag); for (let i = 0; i <= m; i++) c.lineTo(x + w + (rnd(seed + 50 + i) - .5) * jag, y + i * h / m); for (let i = n; i >= 0; i--) c.lineTo(x + i * w / n, y + h + (rnd(seed + 100 + i) - .5) * jag); for (let i = m; i >= 0; i--) c.lineTo(x + (rnd(seed + 150 + i) - .5) * jag, y + i * h / m); c.closePath(); }; }
const pE = (c, x, y, rx, ry) => () => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); };
const pR = (c, x, y, w, h, r) => () => { c.beginPath(); c.roundRect(x, y, w, h, r); };
function ppPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#b8784a', cl = o.cloth || '#3a8a5a', hair = o.hairCol || '#2a1a10', neckY = y + 1.0 * s, hipY = neckY + 1.9 * s, footY = hipY + 1.9 * s;
  for (const d of [-1, 1]) ppr(c, pR(c, x + d * .3 * s - .15 * s, hipY, .3 * s, footY - hipY, .12 * s), sk, 6);
  if (o.mundu) ppr(c, pR(c, x - .65 * s, hipY - .2 * s, 1.3 * s, footY - hipY, .1 * s), o.mundu, 8);
  else if (o.churidar) { ppr(c, () => { c.beginPath(); c.moveTo(x - .6 * s, neckY + .2 * s); c.lineTo(x + .6 * s, neckY + .2 * s); c.lineTo(x + .8 * s, hipY + .7 * s); c.lineTo(x - .8 * s, hipY + .7 * s); c.closePath(); }, cl, 8); }
  ppr(c, pR(c, x - .65 * s, neckY, 1.3 * s, hipY - neckY + .1 * s, .4 * s), cl, 8);
  if (o.dupatta) ppr(c, () => { c.beginPath(); c.moveTo(x - .6 * s, neckY); c.lineTo(x - .2 * s, neckY); c.lineTo(x + .7 * s, hipY + .2 * s); c.lineTo(x + .4 * s, hipY + .3 * s); c.closePath(); }, o.dupatta, 6);
  if (o.collar) ppr(c, () => { c.beginPath(); c.moveTo(x - .3 * s, neckY); c.lineTo(x, neckY + .4 * s); c.lineTo(x + .3 * s, neckY); c.closePath(); }, o.collar, 3);
  const A = o.arms || [[-.12, -.04], [.12, .04]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .62 * s, sy = neckY + .3 * s, ex = sx + Math.sin(a1) * .95 * s, ey = sy + Math.cos(a1) * .95 * s, hx = ex + Math.sin(a2) * .85 * s, hy = ey + Math.cos(a2) * .85 * s; c.save(); c.shadowColor = 'rgba(40,20,0,.3)'; c.shadowBlur = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .28 * s; c.strokeStyle = o.sleeve ? cl : sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke(); c.strokeStyle = sk; c.beginPath(); c.moveTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.restore(); if (o.hold && d > 0) o.hold(c, hx, hy); }
  ppr(c, pR(c, x - .22 * s, y + .6 * s, .44 * s, .55 * s, .1 * s), sk, 3);
  if (o.hair === 'long' || o.hair === 'bun') ppr(c, pE(c, x, y - .1 * s, 1.0 * s, 1.05 * s), hair, 6);
  ppr(c, pE(c, x, y, .9 * s, 1.0 * s), sk, 8);
  if (o.hair !== 'bald') ppr(c, () => { c.beginPath(); c.ellipse(x, y - .35 * s, .94 * s, .72 * s, 0, Math.PI, 0); c.quadraticCurveTo(x + .5 * s, y - .55 * s, x, y - .6 * s); c.quadraticCurveTo(x - .5 * s, y - .55 * s, x - .94 * s, y - .35 * s); c.closePath(); }, hair, 3);
  if (o.hair === 'bald') { for (const d of [-1, 1]) ppr(c, pE(c, x + d * .82 * s, y - .1 * s, .14 * s, .3 * s), o.hairCol || '#e8e2d8', 2); }
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0;
  for (const d of [-1, 1]) { const ex = x + d * .32 * s, ey = y + .02 * s; if (open > .2) { ell(c, ex, ey, .14 * s, .1 * s * open, '#f8f2e4'); circ(c, ex, ey, .07 * s, '#2a1608'); } else { c.beginPath(); c.arc(ex, ey, .12 * s, .2, Math.PI - .2); c.lineWidth = .04 * s; c.strokeStyle = '#2a1608'; c.stroke(); } line(c, ex - d * .12 * s, ey - .24 * s, ex + d * .16 * s, ey - .25 * s, .05 * s, hair === '#e8e2d8' ? '#a8a29a' : '#2a1a10'); }
  if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.roundRect(x + d * .32 * s - .2 * s, y - .1 * s, .4 * s, .26 * s, .06 * s); c.lineWidth = .04 * s; c.strokeStyle = '#2a2018'; c.stroke(); }
  if (o.moustache) ppr(c, pE(c, x, y + .52 * s, .26 * s, .07 * s), o.moustache, 2);
  c.beginPath(); c.arc(x, y + .5 * s + (sm < 0 ? .2 * s : 0), .18 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .2, sm < 0 ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .05 * s; c.strokeStyle = '#5a2414'; c.stroke();
  if (o.talk) ell(c, x, y + .6 * s, .1 * s, .03 * s + .08 * s * o.talk, '#4a1410');
}
STYLE.draw = (c, x, y, s, look, o) => ppPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  student: { skin: '#b8784a', hair: 'long', cloth: '#3a8a5a', churidar: 1, dupatta: '#6aaa7a' },
  foreman: { skin: '#a86a40', hair: 'bald', hairCol: '#e8e2d8', cloth: '#f2ece0', mundu: '#f2ece0', specs: 1, moustache: '#e8e2d8' },
  member: { skin: '#a86a40', cloth: '#d8a060', mundu: '#f2ece0', moustache: '#2a1a10' },
  woman: { skin: '#b8784a', hair: 'bun', cloth: '#c0405a', churidar: 1 },
  winner: { skin: '#b07040', hair: 'bald', hairCol: '#cfc8bc', cloth: '#d8a060', collar: '#f2ece0', moustache: '#4a3a2a' },
};
// ---------- props & places ----------
function ppPot(c, x, y, s) { c.save(); c.shadowColor = 'rgba(40,20,0,.4)'; c.shadowBlur = 16; c.shadowOffsetY = 8; c.fillStyle = rg(c, x - 40 * s, y - 40 * s, 10 * s, 160 * s, [[0, '#f8dc80'], [.6, '#d8a840'], [1, '#8a6218']]); c.beginPath(); c.ellipse(x, y, 140 * s, 120 * s, 0, 0, TAU); c.fill(); c.restore(); ell(c, x, y - 105 * s, 80 * s, 22 * s, '#b88a2a'); for (let i = 0; i < 14; i++) circ(c, x - 60 * s + rnd(i) * 120 * s, y - 112 * s - rnd(i + 1) * 30 * s, 16 * s, i % 3 ? '#e8c060' : '#f8e090'); }
function ppNote(c, x, y, w, h, lines, rot = -.03, title) { c.save(); c.translate(x, y); c.rotate(rot); ppr(c, tornRect(c, -w / 2, -h / 2, w, h, Math.round(x + y), 8), '#fbf8ee', 12); for (let k = 0; k < 6; k++) line(c, -w / 2 + 20, -h / 2 + 50 + k * 44, w / 2 - 20, -h / 2 + 50 + k * 44, 1.5, 'rgba(90,120,180,.25)'); if (title) { ppr(c, pR(c, w / 2 - 210, -h / 2 - 20, 220, 50, 4), '#c0302a', 4); text(c, title, w / 2 - 100, -h / 2 + 5, 26, '#fff', { weight: '700' }); } (lines || []).forEach((ln, i) => text(c, ln, 0, -h / 2 + 70 + i * 52, 34, '#2a2018', { weight: '700' })); c.restore(); }
function ppTag(c, x, y, txt, col = '#2a6a3a') { ppr(c, pR(c, x - 140, y - 40, 280, 80, 6), '#fbf8ee', 8); rr(c, x - 140, y - 40, 14, 80, 0, col); text(c, txt, x + 6, y + 2, 44, col, { font: 'Helvetica,Arial', weight: '800' }); }
function ppDesk(g) { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, W, H); g.save(); g.fillStyle = g.createPattern(PAPER, 'repeat'); g.fillRect(0, 0, W, H); g.restore(); ppr(g, tornRect(g, -40, -40, W + 80, 260, 3, 30), '#c84a2a', 14); ppr(g, tornRect(g, -40, 1680, W + 80, 300, 9, 30), '#3a6a3a', 14); }
function ppCircle(g) { ppDesk(g); for (let k = 0; k < 20; k++) { const a = k / 20 * TAU; g.save(); g.translate(540 + Math.cos(a) * 340, 960 + Math.sin(a) * 340); g.rotate(a + Math.PI / 2); ppr(g, pR(g, -40, -60, 80, 120, 30), ['#c8a07a', '#b8885a', '#d8b08a'][k % 3], 6); g.restore(); } }
function ppRoom(g) { g.fillStyle = '#efe2c8'; g.fillRect(0, 0, W, H); g.save(); g.fillStyle = g.createPattern(PAPER, 'repeat'); g.fillRect(0, 0, W, H); g.restore(); ppr(g, tornRect(g, -40, 1200, W + 80, 800, 4, 20), '#a8603a', 12); ppr(g, tornRect(g, 640, 200, 320, 400, 6, 8), '#f8f2e2', 10); line(g, 760, 140, 760, 220, 4, '#5a4a3a'); for (let k = 0; k < 3; k++) line(g, 680, 300 + k * 90, 920, 300 + k * 90, 3, 'rgba(60,40,20,.3)'); ppr(g, pR(g, 120, 1000, 600, 220, 10), '#6a4428', 10); }
function ppMap(g) { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, W, H); ppr(g, tornRect(g, -40, -40, 520, 2000, 7, 40), '#5a8ac0', 14); const pts = [[560, 160], [620, 260], [660, 420], [720, 560], [760, 760], [800, 960], [840, 1160], [880, 1360], [920, 1560], [960, 1760], [1060, 1760], [1040, 1500], [1000, 1260], [960, 1020], [940, 800], [900, 600], [840, 400], [760, 220], [680, 120]]; ppr(g, () => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }, '#5a8a4a', 18); for (let i = 0; i < 20; i++) { const [x, y] = pts[1 + (i % 8)]; circ(g, x + 60 + rnd(i) * 80, y + rnd(i + 1) * 120, 8, '#e8b840'); } for (let i = 0; i < 6; i++) palm(g, 700 + i * 50, 500 + i * 220, 70, '#3a6a2a', 0); }
function ppTitle(g) { g.fillStyle = '#16120e'; g.fillRect(0, 0, W, H); line(g, 160, 700, 920, 700, 2, 'rgba(232,184,74,.5)'); line(g, 160, 1240, 920, 1240, 2, 'rgba(232,184,74,.5)'); }
STYLE.places = { desk: ['Paper desk', ppDesk, 0], circle: ['Circle of hands', ppCircle, 0], room: ['Paper room', ppRoom, 0], map: ['Kerala map', ppMap, 0], title: ['Title card', ppTitle, 0] };
STYLE.castList = [['student', 'Student', 'room', { smile: .5 }], ['foreman', 'Foreman', 'room', { smile: .2 }], ['member', 'Member', 'desk', { smile: .4 }], ['woman', 'Member', 'desk', { smile: .4 }], ['winner', 'Winner', 'room', { smile: 1 }]];
STYLE.cover = g => { ppCircle(g); ppPot(g, 540, 1080, .9); ppNote(g, 540, 700, 600, 300, ['20 പേർ', '× ₹5,000 / മാസം', '× 20 മാസം'], -.03, 'ഉദാഹരണം'); ppTag(g, 540, 1330, '₹1,00,000'); };
