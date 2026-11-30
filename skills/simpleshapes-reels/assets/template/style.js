// style.js – SIMPLE SHAPES: the simplest possible flat look. Geometric figures (circle heads with a fringe, rectangle
// bodies, stick legs), bold flat colours, a big yellow sun on a warm gradient, a red-roofed school, a grey road and a
// green strip, and gold-bordered label captions near the top. Fast to make, very readable. Our own characters.
'use strict';
const STYLE = {
  id: 'simpleshapes', name: 'Simple Shapes Reels', tagline: 'geometric figures · flat bright colours · big sun · label captions',
  caption: { y: 260, size: 36, color: '#ffe8b0', mode: 'box', box: 'rgba(60,30,6,.92)', border: '#e8b040', weight: 700, shadow: null, maxW: 820 },
  grade: { warm: .02, glow: .05, vignette: .1, grain: 0 },
  ui: { bg: '#3a2410', head: '#5a3818', title: '#f8c040', shade: '40,24,8' },
  castFrame: { y: 640, s: 110, crop: [240, 300, 600, 1150] },
  castNote: 'circles, rectangles, sticks · bold flat colour',
  placeNote: 'sunny roads, schools, mango trees, plates · keep it simple',
};
function ssPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#c88a5a', top = o.top || '#f4f4f0', low = o.low || '#2a3a8a', neckY = y + .95 * s, hipY = neckY + 1.6 * s, footY = hipY + 1.6 * s;
  ell(c, x, footY + .05 * s, .7 * s, .1 * s, 'rgba(0,0,0,.15)');
  for (const d of [-1, 1]) { const st = o.walk ? Math.sin(o.walk + (d > 0 ? 0 : Math.PI)) * .3 * s : 0; rr(c, x + d * .25 * s - .1 * s + st, hipY + .3 * s, .2 * s, footY - hipY - .3 * s, .04 * s, sk); rr(c, x + d * .25 * s - .18 * s + st, footY - .08 * s, .36 * s, .16 * s, .06 * s, '#2a2a2a'); }
  if (o.mundu) rr(c, x - .55 * s, hipY - .1 * s, 1.1 * s, footY - hipY, .04 * s, o.mundu); else rr(c, x - .5 * s, hipY - .1 * s, 1.0 * s, .55 * s, .04 * s, low);
  rr(c, x - .55 * s, neckY, 1.1 * s, hipY - neckY + .05 * s, .1 * s, top);
  if (o.bag) line(c, x - .35 * s, neckY + .1 * s, x - .4 * s, hipY, .12 * s, o.bag);
  const A = o.arms || [[-.05, 0], [.05, 0]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .58 * s, sy = neckY + .15 * s, ex = sx + Math.sin(a1) * .7 * s, ey = sy + Math.cos(a1) * .7 * s, hx = ex + Math.sin(a2) * .65 * s, hy = ey + Math.cos(a2) * .65 * s; c.lineCap = 'round'; c.lineWidth = .2 * s; c.strokeStyle = o.sleeve || sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); if (o.hold && d > 0) o.hold(c, hx, hy); }
  circ(c, x, y, .95 * s, sk);
  for (const d of [-1, 1]) circ(c, x + d * .93 * s, y + .1 * s, .14 * s, sk);
  c.fillStyle = o.hairCol || '#2a2a3a'; c.beginPath(); c.arc(x, y, .97 * s, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(x + .9 * s, y - .25 * s); c.lineTo(x - .9 * s, y - .25 * s); c.closePath(); c.fill();
  if (o.beard) { c.fillStyle = o.beard; c.beginPath(); c.arc(x, y + .1 * s, .9 * s, .15 * Math.PI, .85 * Math.PI); c.lineTo(x - .6 * s, y + .35 * s); c.quadraticCurveTo(x, y + .55 * s, x + .6 * s, y + .35 * s); c.closePath(); c.fill(); }
  const sm = o.smile == null ? .6 : o.smile, open = o.open == null ? 1 : o.open;
  for (const d of [-1, 1]) { if (open > .2) { circ(c, x + d * .32 * s, y + .05 * s, .14 * s, '#ffffff'); circ(c, x + d * .32 * s, y + .07 * s, .07 * s, '#1a1a1a'); } else line(c, x + d * .32 * s - .1 * s, y + .05 * s, x + d * .32 * s + .1 * s, y + .05 * s, .04 * s, '#1a1a1a'); }
  if (o.talk || o.shout) ell(c, x, y + .5 * s, .14 * s, .05 * s + .1 * s * (o.shout ? 1 : o.talk), '#5a1a1a'); else { c.beginPath(); c.arc(x, y + .4 * s + (sm < 0 ? .2 * s : 0), .2 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .15, sm < 0 ? Math.PI * 1.8 : Math.PI * .85); c.lineWidth = .05 * s; c.strokeStyle = '#3a1a1a'; c.stroke(); }
}
STYLE.draw = (c, x, y, s, look, o) => ssPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  boy: { skin: '#c88a5a', top: '#f4f4f0', low: '#2a3a8a', bag: '#c0302a' },
  friend: { skin: '#b07a4a', top: '#f4f4f0', low: '#1e2a5a' },
  man: { skin: '#c88a5a', top: '#2f8ad8', low: '#1e1e2a', beard: '#3a2a20' },
  owner: { skin: '#a8703e', top: '#f2a830', mundu: '#f4f4f0', hairCol: '#3a3a3a' },
  teacher: { skin: '#c88a5a', top: '#c0405a', low: '#c0405a', hairCol: '#1a1a1a' },
};
// ---------- places ----------
function ssSky(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#fbe6b0'], [1, '#f2a830']]); g.fillRect(0, 0, W, H); }
function ssRoad(g, trees = 1) { ssSky(g); circ(g, 760, 320, 90, '#f8c840'); if (trees) for (let i = 0; i < 6; i++) { const tx = 60 + i * 200; line(g, tx, 1100, tx + 10, 760, 8, '#6a4a2a'); for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .45; line(g, tx + 10, 760, tx + 10 + Math.cos(a) * 110, 760 + Math.sin(a) * 60 + 30, 10, '#2a8a3a'); } } g.fillStyle = '#e8e8e8'; g.fillRect(0, 1100, W, 70); g.fillStyle = '#2ac85a'; g.fillRect(0, 1100, W, 40); g.fillStyle = '#7a7a7a'; g.fillRect(0, 1170, W, 750); }
function ssSchool(g) { ssSky(g); g.fillStyle = '#e8e8e8'; g.fillRect(0, 1050, W, 120); g.fillStyle = '#2ac85a'; g.fillRect(0, 1050, W, 40); g.fillStyle = '#7a7a7a'; g.fillRect(0, 1170, W, 750); rr(g, 200, 600, 680, 450, 0, '#fbf2c8'); poly(g, [160, 620, 540, 420, 920, 620], '#c8202a'); rr(g, 320, 560, 440, 60, 6, '#1e2a6a'); text(g, 'ഗവ. യു.പി. സ്കൂൾ', 540, 592, 34, '#fbf2c8', { weight: '700' }); rr(g, 480, 820, 120, 230, 0, '#4a1a10'); for (const wx of [260, 700]) rr(g, wx, 720, 120, 110, 0, '#1e7ad8'); for (const px of [330, 750]) rr(g, px, 1050, 16, 140, 0, '#a8a8a8'); }
function ssMango(g) { ssRoad(g, 0); for (let i = 0; i < 5; i++) { const tx = 60 + i * 260; line(g, tx, 1100, tx + 10, 760, 8, '#6a4a2a'); for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .45; line(g, tx + 10, 760, tx + 10 + Math.cos(a) * 110, 760 + Math.sin(a) * 60 + 30, 10, '#2a8a3a'); } } rr(g, 520, 820, 60, 290, 6, '#6a3a1a'); for (let i = 0; i < 6; i++) circ(g, 550 + (rnd(i) - .5) * 300, 700 + (rnd(i + 1) - .5) * 200, 140, '#1e9a3a'); for (let i = 0; i < 8; i++) ell(g, 550 + (rnd(i + 5) - .5) * 360, 720 + (rnd(i + 6) - .5) * 220, 18, 26, '#8ac83a'); }
function ssPlate(g) { g.fillStyle = rg(g, 540, 1000, 50, 1000, [[0, '#f8e0b0'], [1, '#6a3a1a']]); g.fillRect(0, 0, W, H); ell(g, 540, 1000, 340, 230, '#c8a87a'); ell(g, 540, 990, 310, 200, '#2a8a3a'); line(g, 260, 1000, 820, 990, 4, '#8ac85a'); for (let i = 0; i < 5; i++) { g.save(); g.translate(440 + i * 50, 980 + (i % 2) * 30); g.rotate(-.4 + i * .2); rr(g, -60, -20, 120, 40, 18, '#f8f2d8'); for (let k = 0; k < 6; k++) circ(g, -45 + k * 18, -6 + (k % 2) * 10, 3, '#c0302a'); g.restore(); } circ(g, 330, 1060, 26, '#e8202a'); circ(g, 380, 1080, 22, '#f8f8f8'); }
function ssSunset(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#f8b040'], [.6, '#e8501a'], [1, '#2a1208']]); g.fillRect(0, 0, W, H); circ(g, 540, 1000, 170, '#f8d040'); g.fillStyle = '#2a1208'; g.fillRect(0, 1350, W, 570); }
STYLE.places = { road: ['Road', g => ssRoad(g, 1), 0], school: ['School', ssSchool, 0], mango: ['Mango tree', ssMango, 0], plate: ['Treat plate', ssPlate, 0], sunset: ['Sunset', ssSunset, 0] };
STYLE.castList = [['boy', 'Boy', 'road'], ['friend', 'Friend', 'road'], ['man', 'Grown-up', 'sunset', { smile: .8 }], ['owner', 'Tree owner', 'mango', { shout: 1, arms: [[-.05, 0], [2.6, 2.8]] }], ['teacher', 'Teacher', 'school']];
STYLE.cover = g => { ssMango(g); ssPerson(g, 360, 1020, 70, F(STYLE.cast.boy, { arms: [[-.05, 0], [2.6, 2.9]] })); ssPerson(g, 560, 1030, 66, STYLE.cast.friend); ssPerson(g, 850, 990, 72, F(STYLE.cast.owner, { shout: 1, arms: [[-2.6, -2.9], [.05, 0]] })); };
