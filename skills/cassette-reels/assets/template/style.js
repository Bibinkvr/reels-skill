// style.js – CASSETTE WARM: a cosy brown-and-amber cartoon. Round-faced characters with side buns and big dark eyes,
// grandparents in white, rainy verandas, wooden cupboards, an old cassette player and tapes in close-up, warm bokeh,
// captions where key words glow in different colours. Our own characters.
'use strict';
const STYLE = {
  id: 'cassette', name: 'Cassette Warm Reels', tagline: 'cosy brown cartoon · rainy verandas · cassette close-ups · colour words',
  caption: { y: 1560, size: 44, color: '#ffffff', hi: '#f2c040', hiCycle: ['#f2c040', '#6ab4ec', '#f27a9a', '#7ad87a'], mode: 'plain', shadow: 'rgba(40,20,8,.9)', weight: 700 },
  grade: { warm: .14, glow: .22, vignette: .45, vigCol: '30,14,6', grain: .05 },
  ui: { bg: '#2e1a10', head: '#4a2a18', title: '#f2c040', shade: '30,16,8' },
  castFrame: { y: 700, s: 140, crop: [210, 320, 660, 1100] },
  castNote: 'round faces · side buns · warm and soft',
  placeNote: 'rainy verandas, wooden cupboards, cassette players, warm rooms',
};
function caPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a8693e', skD = o.skinD || '#8a5230', cl = o.cloth || '#f2c030', hair = o.hairCol || '#2a1810', neckY = y + .95 * s, hipY = neckY + 1.3 * s * (o.height || 1), footY = hipY + 1.0 * s * (o.height || 1);
  ell(c, x, footY + .05 * s, .9 * s, .14 * s, 'rgba(30,10,0,.25)');
  if (o.sit) { rr(c, x - .7 * s, hipY - .2 * s, 1.4 * s, .7 * s, .3 * s, cl); for (const d of [-1, 1]) { rr(c, x + d * .35 * s - .12 * s, hipY + .4 * s, .24 * s, .4 * s, .1 * s, sk); } }
  else for (const d of [-1, 1]) { rr(c, x + d * .25 * s - .11 * s, hipY, .22 * s, footY - hipY, .1 * s, sk); ell(c, x + d * .27 * s, footY, .17 * s, .08 * s, '#3a2418'); }
  if (o.frock) { c.fillStyle = cl; c.beginPath(); c.moveTo(x - .5 * s, neckY + .1 * s); c.lineTo(x + .5 * s, neckY + .1 * s); c.lineTo(x + .85 * s, hipY + .55 * s); c.lineTo(x - .85 * s, hipY + .55 * s); c.fill(); }
  else { rr(c, x - .55 * s, neckY, 1.1 * s, hipY - neckY + .1 * s, [.35 * s, .35 * s, .1 * s, .1 * s], cl); if (o.mundu) rr(c, x - .55 * s, hipY - .1 * s, 1.1 * s, footY - hipY + .05 * s, .08 * s, o.mundu); }
  if (o.shawl) line(c, x + .4 * s, neckY + .05 * s, x - .45 * s, hipY, .14 * s, o.shawl);
  const A = o.arms || [[-.15, -.05], [.15, .05]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .52 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .6 * s, ey = sy + Math.cos(a1) * .6 * s, hx = ex + Math.sin(a2) * .55 * s, hy = ey + Math.cos(a2) * .55 * s; c.lineCap = 'round'; c.lineWidth = .2 * s; c.strokeStyle = sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); circ(c, hx, hy, .13 * s, sk); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  if (o.hair === 'buns') { for (const d of [-1, 1]) { circ(c, x + d * .95 * s, y - .35 * s, .38 * s, hair); circ(c, x + d * 1.05 * s, y - .62 * s, .12 * s, o.tie || '#e83a2a'); } }
  rr(c, x - .15 * s, y + .7 * s, .3 * s, .35 * s, .06 * s, skD);
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .98 * s, .95 * s, 0, 0, TAU); c.fill();
  c.fillStyle = hair; c.beginPath();
  if (o.hair === 'bald') { c.ellipse(x - .85 * s, y - .1 * s, .16 * s, .3 * s, 0, 0, TAU); c.ellipse(x + .85 * s, y - .1 * s, .16 * s, .3 * s, 0, 0, TAU); c.fillStyle = o.hairCol || '#e8e2d8'; }
  else { c.ellipse(x, y - .25 * s, 1.0 * s, .78 * s, 0, Math.PI * 1.0, Math.PI * 2.0); c.quadraticCurveTo(x + .5 * s, y - .5 * s, x, y - .62 * s); c.quadraticCurveTo(x - .5 * s, y - .5 * s, x - 1.0 * s, y - .25 * s); }
  c.fill();
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0;
  for (const d of [-1, 1]) { const ex = x + d * .34 * s, ey = y + .05 * s; if (open > .2) { ell(c, ex, ey, .14 * s, .16 * s * open, '#1a0e08'); circ(c, ex + .04 * s, ey - .05 * s, .04 * s, '#fff'); } else { c.beginPath(); c.arc(ex, ey, .12 * s, .25, Math.PI - .25); c.lineWidth = .045 * s; c.strokeStyle = '#1a0e08'; c.stroke(); } line(c, ex - d * .12 * s, ey - .27 * s - (o.worry ? .04 * s : 0), ex + d * .15 * s, ey - .27 * s, .045 * s, hair === '#e8e2d8' ? '#c8c2b8' : '#2a1810'); }
  if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * .34 * s, y + .05 * s, .22 * s, 0, TAU); c.lineWidth = .04 * s; c.strokeStyle = '#3a2a20'; c.stroke(); }
  if (o.moustache) { c.fillStyle = o.moustache; c.beginPath(); c.ellipse(x, y + .5 * s, .28 * s, .07 * s, 0, 0, TAU); c.fill(); }
  if (o.talk) ell(c, x, y + .58 * s, .11 * s, .04 * s + .09 * s * o.talk, '#5a1a12'); else { c.beginPath(); c.arc(x, y + .42 * s + (sm < 0 ? .2 * s : 0), .17 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .2, sm < 0 ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .045 * s; c.strokeStyle = '#5a2414'; c.stroke(); }
  circ(c, x - .58 * s, y + .3 * s, .13 * s, 'rgba(230,90,80,.25)'); circ(c, x + .58 * s, y + .3 * s, .13 * s, 'rgba(230,90,80,.25)');
  if (o.bindi) circ(c, x, y - .3 * s, .06 * s, o.bindi); if (o.sandal) rr(c, x - .04 * s, y - .55 * s, .08 * s, .22 * s, .04 * s, '#f2e0c0');
  if (o.tear) ell(c, x + .34 * s, y + .28 * s + (o.tear % 1) * .3 * s, .05 * s, .08 * s, 'rgba(210,235,255,.9)');
}
STYLE.draw = (c, x, y, s, look, o) => caPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  girl: { skin: '#a8693e', hair: 'buns', tie: '#e83a2a', cloth: '#f2c030', frock: 1, bindi: '#c0302a' },
  grandpa: { skin: '#8a5230', hair: 'bald', hairCol: '#e8e2d8', cloth: '#f2ece0', mundu: '#f2ece0', shawl: '#d8c8a8', specs: 1, moustache: '#e8e2d8', sandal: 1, height: 1.2 },
  grandma: { skin: '#9a5e36', hairCol: '#d8d2c8', cloth: '#f2ece0', mundu: '#f2ece0', shawl: '#c8a040', height: 1.15 },
  mother: { skin: '#a8693e', cloth: '#c0405a', mundu: '#c0405a', bindi: '#c0302a', height: 1.25 },
  boy: { skin: '#a8693e', cloth: '#3a8ac0' },
};
// ---------- places ----------
function caBokeh(g, base = '#5a3418') { g.fillStyle = rg(g, 540, 800, 50, 1300, [[0, shadeC(base, 1.5)], [1, base]]); g.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) circ(g, rnd(i) * W, rnd(i + 1) * 1000, 40 + rnd(i + 2) * 60, `rgba(255,${200 + rnd(i) * 40 | 0},140,${.08 + rnd(i + 3) * .12})`); }
const shadeC = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
function caVeranda(g, rain = 0) { g.fillStyle = rain ? '#5a6a7a' : '#f2b870'; g.fillRect(0, 0, W, 1250); for (let i = 0; i < 6; i++) palm(g, i * 200 - 20, 1250, 420, rain ? '#3a4a52' : '#c8884a', (rnd(i) - .5) * .3); for (let k = 0; k < 14; k++) poly(g, [k * 80, 170, k * 80 + 40, 230, k * 80 + 80, 170], '#7a4a26'); rr(g, 0, 120, W, 60, 0, '#7a4a26'); for (const px of [40, 1040]) rr(g, px - 30, 120, 60, 1200, 0, '#6a3a1e'); if (rain) for (let i = 0; i < 160; i++) { const x = rnd(i) * W, y = 200 + rnd(i + 1) * 1000; line(g, x, y, x - 6, y + 34, 2, 'rgba(230,240,250,.4)'); } g.fillStyle = '#9a3a28'; g.fillRect(0, 1250, W, 670); rr(g, 0, 1240, W, 30, 0, '#7a2a1e'); if (!rain) { g.fillStyle = rg(g, 760, 400, 30, 700, [[0, 'rgba(255,220,150,.45)'], [1, 'rgba(255,220,150,0)']]); g.fillRect(0, 0, W, H); } line(g, 560, 1010, 980, 1010, 8, '#3a2418'); g.fillStyle = '#c8d0d8'; g.beginPath(); g.moveTo(560, 1010); g.quadraticCurveTo(770, 1120, 980, 1010); g.lineTo(980, 1030); g.quadraticCurveTo(770, 1140, 560, 1030); g.fill(); for (const px of [600, 940]) line(g, px, 900, px, 1250, 10, '#5a3a22'); }
function caCupboard(g) { g.fillStyle = '#6a4224'; g.fillRect(0, 0, W, H); rr(g, 160, 200, 760, 1150, 8, '#8a5a30'); for (const d of [0, 1]) { rr(g, 190 + d * 370, 230, 330, 500, 6, '#a06a38'); rr(g, 210 + d * 370, 250, 290, 460, 4, '#93602f'); circ(g, 500 + d * 50, 480, 10, '#e8c060'); } rr(g, 190, 760, 700, 300, 6, '#4a2a14'); g.fillStyle = 'rgba(255,220,150,.18)'; g.beginPath(); g.moveTo(560, 0); g.lineTo(760, 0); g.lineTo(980, 1400); g.lineTo(380, 1400); g.fill(); g.fillStyle = '#9a3a28'; g.fillRect(0, 1350, W, 570); }
function caPlayer(c, x, y, s, t = 0) { rr(c, x - 330 * s, y - 180 * s, 660 * s, 360 * s, 40 * s, '#7a4a28'); c.beginPath(); c.arc(x, y - 180 * s, 140 * s, Math.PI, 0); c.lineWidth = 22 * s; c.strokeStyle = '#4a2a14'; c.stroke(); for (const d of [-1, 1]) { circ(c, x + d * 210 * s, y + 30 * s, 110 * s, '#2a1a14'); for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x + d * 210 * s, y + 30 * s, (30 + k * 20) * s, 0, TAU); c.lineWidth = 3 * s; c.strokeStyle = 'rgba(255,255,255,.12)'; c.stroke(); } } rr(c, x - 90 * s, y - 120 * s, 180 * s, 110 * s, 10 * s, '#1a1410'); rr(c, x - 80 * s, y - 110 * s, 160 * s, 90 * s, 6 * s, '#f2ece0'); for (const d of [-1, 1]) { circ(c, x + d * 40 * s, y - 65 * s, 22 * s, '#3a3a3a'); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + t * 4 * d; line(c, x + d * 40 * s, y - 65 * s, x + d * 40 * s + Math.cos(a) * 18 * s, y - 65 * s + Math.sin(a) * 18 * s, 3 * s, '#f2ece0'); } } for (let k = 0; k < 5; k++) rr(c, x - 110 * s + k * 46 * s, y + 120 * s, 36 * s, 26 * s, 4 * s, '#1e1612'); }
function caTape(c, x, y, s, label = '') { rr(c, x - 220 * s, y - 140 * s, 440 * s, 280 * s, 18 * s, '#2a2a2e'); rr(c, x - 190 * s, y - 115 * s, 380 * s, 130 * s, 8 * s, '#f2ece0'); rr(c, x - 190 * s, y - 115 * s, 380 * s, 26 * s, [8 * s, 8 * s, 0, 0], '#e8503a'); text(c, label, x, y - 40 * s, 36 * s, '#3a2a8a', { font: '"Chalkboard SE","Malayalam Sangam MN",sans-serif', weight: '600' }); for (const d of [-1, 1]) { circ(c, x + d * 80 * s, y + 70 * s, 34 * s, '#f2ece0'); circ(c, x + d * 80 * s, y + 70 * s, 14 * s, '#2a2a2e'); } }
function caRoom(g) { caBokeh(g, '#4a2a14'); g.fillStyle = '#3a2010'; g.fillRect(0, 1300, W, 620); }
function caWindow(g) { g.fillStyle = '#6a4a2a'; g.fillRect(0, 0, W, H); rr(g, 120, 260, 840, 1100, 6, '#8a5a30'); g.fillStyle = lg(g, 0, 280, 0, 1340, [[0, '#a8c0d8'], [1, '#7a98b8']]); g.fillRect(140, 280, 800, 1060); for (let i = 0; i < 3; i++) palm(g, 260 + i * 260, 1340, 600, 'rgba(60,80,90,.5)', 0); line(g, 540, 280, 540, 1340, 20, '#8a5a30'); line(g, 140, 800, 940, 800, 20, '#8a5a30'); for (let i = 0; i < 40; i++) ell(g, 160 + rnd(i) * 760, 300 + rnd(i + 1) * 1000, 6, 9, 'rgba(255,255,255,.6)'); }
STYLE.places = { veranda: ['Veranda', g => caVeranda(g, 0), 0], rain: ['Rainy veranda', g => caVeranda(g, 1), 0], cupboard: ['Old cupboard', caCupboard, 0], room: ['Warm room', caRoom, 0], window: ['Rain window', caWindow, 0] };
STYLE.castList = [['girl', 'Little girl', 'room', { smile: .3 }], ['grandpa', 'Appooppan', 'veranda', { smile: .6 }], ['grandma', 'Ammoomma', 'room', { smile: .5 }], ['mother', 'Umma', 'room', { smile: .4 }], ['boy', 'Brother', 'veranda', { smile: .6 }]];
STYLE.cover = g => { caRoom(g); caPerson(g, 540, 700, 150, F(STYLE.cast.girl, { smile: .8, open: 0, arms: [[-.6, -1.4], [.6, 1.4]] })); caPlayer(g, 540, 1240, .95, 1); };
