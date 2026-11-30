// style.js – SILHOUETTE POP: black silhouette people with a swept tuft of hair and pale glowing line-eyes,
// one bright clothing colour each, dusk skylines of palms and tiled houses, big flex-board banners, bold captions
// mixing Malayalam with English words in gold. Satire and social commentary. Our own characters.
'use strict';
const STYLE = {
  id: 'silhouette', name: 'Silhouette Pop Reels', tagline: 'black silhouettes · glowing line-eyes · dusk skylines · bold gold words',
  caption: { y: 1600, size: 46, color: '#ffffff', hi: '#f8c040', mode: 'plain', shadow: 'rgba(0,0,0,.9)', weight: 800, upper: true },
  grade: { warm: .12, glow: .2, vignette: .5, vigCol: '10,8,10', grain: .05 },
  ui: { bg: '#141216', head: '#2a2228', title: '#f8c040', shade: '14,12,16' },
  castFrame: { y: 560, s: 95, crop: [250, 160, 580, 1060] },
  castNote: 'black silhouettes · one bright colour · eyes do the talking',
  placeNote: 'dusk houses, junctions with flex boards, schools, finish lines',
};
const SIL = '#0e0c0e', GLOW = '#f8e8b0';
// a silhouette person: x,y = head centre, s = head radius
function silPerson(c, x, y, s, o = {}) {
  const col = o.col || '#f2c230', low = o.low || '#2a3a6a', neckY = y + .95 * s, hipY = neckY + 2.4 * s, footY = hipY + 2.6 * s;
  ell(c, x, footY + .05 * s, .9 * s, .14 * s, 'rgba(0,0,0,.35)');
  for (const d of [-1, 1]) { const st = o.walk ? Math.sin(o.walk + (d > 0 ? 0 : Math.PI)) * .6 * s : 0; c.lineCap = 'round'; c.lineWidth = .32 * s; c.strokeStyle = o.skirt ? SIL : low; c.beginPath(); c.moveTo(x + d * .25 * s, hipY); c.lineTo(x + d * .3 * s + st, footY); c.stroke(); }
  if (o.skirt) { c.fillStyle = o.skirt; c.beginPath(); c.moveTo(x - .55 * s, hipY - .3 * s); c.lineTo(x + .55 * s, hipY - .3 * s); c.lineTo(x + .85 * s, hipY + 1.4 * s); c.lineTo(x - .85 * s, hipY + 1.4 * s); c.fill(); }
  c.fillStyle = col; c.beginPath(); c.roundRect(x - .55 * s, neckY, 1.1 * s, hipY - neckY, [.3 * s, .3 * s, .1 * s, .1 * s]); c.fill();
  if (o.collar) poly(c, [x - .25 * s, neckY, x, neckY + .4 * s, x + .25 * s, neckY], o.collar);
  const A = o.arms || [[-.1, -.05], [.1, .05]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .55 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * 1.1 * s, ey = sy + Math.cos(a1) * 1.1 * s, hx = ex + Math.sin(a2) * 1.0 * s, hy = ey + Math.cos(a2) * 1.0 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .24 * s; c.strokeStyle = SIL; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); if (o.hold && d > 0) o.hold(c, hx, hy); }
  if (o.glow) { c.save(); c.globalCompositeOperation = "screen"; c.fillStyle = rg(c, x, y, s, s * 2.4, [[0, "rgba(248,200,80,.5)"], [1, "rgba(248,200,80,0)"]]); c.fillRect(x - 3 * s, y - 3 * s, 6 * s, 6 * s); c.restore(); }
  // head with a swept tuft (our own shape)
  c.fillStyle = SIL; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(x - .7 * s, y - .65 * s); c.quadraticCurveTo(x - .2 * s, y - 1.9 * s, x + .55 * s, y - 1.55 * s); c.quadraticCurveTo(x + .15 * s, y - 1.25 * s, x + .2 * s, y - .9 * s); c.quadraticCurveTo(x + .6 * s, y - 1.2 * s, x + .95 * s, y - 1.0 * s); c.quadraticCurveTo(x + .7 * s, y - .6 * s, x + .5 * s, y - .5 * s); c.closePath(); c.fill();
  if (o.bun) circ(c, x - .7 * s, y - .5 * s, .4 * s, SIL);
  if (o.cap) { c.fillStyle = o.cap; c.beginPath(); c.arc(x, y - .1 * s, s * 1.02, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill(); }
  if (o.glow) { c.beginPath(); c.arc(x, y, s * 1.05, 0, TAU); c.lineWidth = .05 * s; c.strokeStyle = 'rgba(248,200,80,.8)'; c.stroke(); }
  // line-eyes
  const m = o.mood || 'calm', lw = .09 * s; c.lineCap = 'round'; c.strokeStyle = GLOW; c.fillStyle = GLOW; c.lineWidth = lw;
  for (const d of [-1, 1]) { const ex = x + d * .38 * s, ey = y - .02 * s; c.beginPath();
    if (m === 'happy') c.arc(ex, ey + .08 * s, .18 * s, Math.PI * 1.15, Math.PI * 1.85);
    else if (m === 'angry') { c.moveTo(ex - .2 * s, ey - .1 * s * d); c.lineTo(ex + .2 * s, ey + .1 * s * d); }
    else if (m === 'shock') { c.arc(ex, ey, .2 * s, 0, TAU); c.stroke(); c.beginPath(); circ(c, ex, ey, .07 * s, GLOW); }
    else if (m === 'sad') { c.moveTo(ex - .18 * s, ey + .04 * s * d); c.lineTo(ex + .18 * s, ey - .04 * s * d); }
    else { circ(c, ex, ey, .11 * s, GLOW); }
    c.stroke(); }
  c.beginPath();
  if (m === 'happy') { c.arc(x, y + .35 * s, .3 * s, .15 * Math.PI, .85 * Math.PI); c.fill(); }
  else if (m === 'angry' || m === 'sad') { c.arc(x, y + .65 * s, .22 * s, 1.2 * Math.PI, 1.8 * Math.PI); c.stroke(); }
  else if (m === 'shock') { c.ellipse(x, y + .5 * s, .1 * s, .14 * s, 0, 0, TAU); c.stroke(); }
  else { c.moveTo(x - .15 * s, y + .45 * s); c.lineTo(x + .15 * s, y + .45 * s); c.stroke(); }
  if (o.tear) ell(c, x + .38 * s, y + .25 * s + (o.tear % 1) * .3 * s, .05 * s, .08 * s, 'rgba(180,220,255,.95)');
}
STYLE.draw = (c, x, y, s, look, o) => silPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  hero: { col: '#f2c230', low: '#2a3a6a', mood: 'calm' },
  father: { col: '#f2f0ea', low: '#f2f0ea', mood: 'happy', collar: '#d8d4c8' },
  mother: { col: '#e8402a', skirt: '#e8402a', bun: 1, mood: 'happy' },
  uncle: { col: '#f2f0ea', low: '#2a2a2a', cap: '#c0302a', mood: 'calm' },
  neighbour: { col: '#3a8ad8', low: '#2a2a3a', mood: 'shock' },
  friend: { col: '#9a5ac8', low: '#2a2a3a', mood: 'happy' },
};
// ---------- places ----------
function silDusk(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#2a3a4a'], [.5, '#c86a3a'], [1, '#3a2a1a']]); g.fillRect(0, 0, W, H); circ(g, 300, 520, 70, '#f8d890'); for (let i = 0; i < 8; i++) palm(g, i * 160 - 20, 1250, 380 + rnd(i) * 300, SIL, (rnd(i + 1) - .5) * .35); rr(g, 220, 900, 640, 350, 0, '#d8c8a8'); poly(g, [160, 920, 540, 760, 920, 920], '#8a3a24'); for (const wx of [300, 650]) { rr(g, wx, 1000, 120, 100, 4, '#f8d070'); for (let k = 0; k < 3; k++) line(g, wx + 30 + k * 30, 1000, wx + 30 + k * 30, 1100, 5, '#6a4a2a'); } rr(g, 490, 1000, 100, 250, 0, '#f8d070'); g.fillStyle = '#2a2018'; g.fillRect(0, 1250, W, 670); }
function silRoom(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#4a4440'], [1, '#2a2622']]); g.fillRect(0, 0, W, H); rr(g, 380, 280, 320, 360, 6, '#2a2018'); g.fillStyle = lg(g, 0, 290, 0, 630, [[0, '#f2a050'], [1, '#c86a3a']]); g.fillRect(392, 292, 296, 336); palm(g, 540, 630, 260, SIL, 0); rr(g, 780, 420, 120, 140, 4, '#e8e2d8'); rr(g, 780, 420, 120, 30, 0, '#c0302a'); rr(g, 480, 150, 120, 12, 4, '#e8e2d8'); g.fillStyle = '#1e1a16'; g.fillRect(0, 1350, W, 570); }
function silJunction(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#1e2230'], [1, '#3a3028']]); g.fillRect(0, 0, W, H); rr(g, 60, 360, 960, 520, 0, '#c8202a'); rr(g, 60, 760, 960, 120, 0, '#f2c230'); for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) { const fx = 160 + k * 150, fy = 470 + r * 150; circ(g, fx, fy, 38, '#3a2a20'); circ(g, fx, fy - 6, 26, '#2a1e18'); } text(g, 'അഭിനന്ദനങ്ങൾ', 540, 720, 54, '#fff6d8', { weight: '800' }); for (const px of [120, 960]) rr(g, px - 10, 880, 20, 600, 0, '#4a4a4a'); rr(g, 200, 1100, 360, 260, 6, '#3a3430'); rr(g, 220, 1120, 320, 200, 4, '#f2b860'); g.fillStyle = '#26221e'; g.fillRect(0, 1480, W, 440); }
function silSchool(g) { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, '#3a2a3a'], [1, '#e89048']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) palm(g, i * 150 - 10, 900, 300 + rnd(i) * 200, SIL, (rnd(i) - .5) * .3); rr(g, 80, 700, 920, 520, 0, '#b8682a'); rr(g, 80, 700, 920, 70, 0, '#3a4a6a'); text(g, 'GOVT. HIGHER SECONDARY SCHOOL', 540, 736, 30, '#f2e8d0', { font: 'Helvetica,Arial', weight: '700' }); for (let k = 0; k < 7; k++) rr(g, 120 + k * 125, 820, 80, 300, [40, 40, 0, 0], '#5a2a14'); g.fillStyle = '#3a2418'; g.fillRect(0, 1220, W, 700); }
function silFinish(g) { g.fillStyle = lg(g, 0, 0, 0, 1200, [[0, '#2a3a4a'], [1, '#e89048']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) palm(g, i * 150 - 10, 1000, 300 + rnd(i) * 200, SIL, (rnd(i) - .5) * .3); g.fillStyle = '#3a6a2a'; g.fillRect(0, 1000, W, H - 1000); g.fillStyle = '#8a3a24'; g.beginPath(); g.moveTo(500, 1000); g.lineTo(580, 1000); g.lineTo(800, H); g.lineTo(280, H); g.fill(); rr(g, 280, 700, 520, 90, 4, '#e8302a'); text(g, 'FINISH', 540, 746, 54, '#fff', { font: 'Helvetica,Arial', weight: '800' }); line(g, 300, 790, 300, 1350, 10, SIL); line(g, 780, 790, 780, 1350, 10, SIL); }
function silTeal(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#1e3a3e'], [1, '#2a4a40']]); g.fillRect(0, 0, W, H); }
STYLE.places = { dusk: ['Dusk house', silDusk, 0], room: ['Home', silRoom, 0], junction: ['Junction flex', silJunction, 0], school: ['School', silSchool, 0], finish: ['Finish line', silFinish, 0], teal: ['Plain teal', silTeal, 0] };
STYLE.castList = [['hero', 'Hero', 'dusk'], ['father', 'Achan', 'room'], ['mother', 'Amma', 'room'], ['uncle', 'Uncle', 'junction'], ['neighbour', 'Neighbour', 'junction'], ['friend', 'Friend', 'school']];
STYLE.cover = g => { silJunction(g); silPerson(g, 540, 1080, 80, F(STYLE.cast.hero, { mood: 'happy', glow: 1, arms: [[-2.5, -2.8], [2.5, 2.8]] })); silPerson(g, 250, 1180, 64, STYLE.cast.uncle); silPerson(g, 830, 1180, 64, F(STYLE.cast.neighbour, {})); };
