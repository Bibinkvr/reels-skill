// style.js – NEON DUSK: an expressive flat cartoon in purple rooms strung with fairy lights and magenta-orange sunsets
// over palm villages. Kids with big expressive faces (brows, eye bags, tears), football jerseys, a big TV, a muddy field
// with sunset puddles, serif captions near the top for years and ages. Our own characters.
'use strict';
const STYLE = {
  id: 'neondusk', name: 'Neon Dusk Reels', tagline: 'expressive cartoon · fairy-light rooms · magenta sunsets · year stamps',
  caption: { y: 320, size: 46, color: '#ffffff', hi: '#ffd060', mode: 'pill', box: 'rgba(30,20,50,.55)', weight: 700, font: 'Georgia,"Times New Roman",' + '"Malayalam Sangam MN","Noto Serif Malayalam",serif', shadow: 'rgba(0,0,0,.6)' },
  grade: { warm: .08, glow: .18, vignette: .4, vigCol: '20,10,30', grain: .03 },
  ui: { bg: '#1e1430', head: '#3a2450', title: '#ffd060', shade: '24,14,36' },
  castFrame: { y: 700, s: 140, crop: [210, 320, 660, 1100] },
  castNote: 'expressive cartoon faces · jerseys and checks',
  placeNote: 'fairy-light rooms, sunset fields, studies, stadium screens',
};
function ndPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#b07848', skD = o.skinD || '#946038', cl = o.cloth || '#d8303a', low = o.low || '#2a8a4a', neckY = y + .95 * s, hipY = neckY + 1.3 * s * (o.height || 1), footY = hipY + 1.2 * s * (o.height || 1);
  ell(c, x, footY + .05 * s, .9 * s, .14 * s, 'rgba(20,0,20,.25)');
  for (const d of [-1, 1]) { const st = o.run ? Math.sin(o.run + (d > 0 ? 0 : Math.PI)) * .35 * s : 0; rr(c, x + d * .26 * s - .12 * s + st, hipY, .24 * s, footY - hipY, .1 * s, o.socks || sk); if (o.socks) rr(c, x + d * .26 * s - .13 * s + st, footY - .4 * s, .26 * s, .3 * s, .08 * s, '#ffffff'); ell(c, x + d * .3 * s + st, footY, .22 * s, .1 * s, o.shoe || '#f2f2f2'); }
  rr(c, x - .5 * s, hipY - .25 * s, 1.0 * s, .65 * s, .12 * s, low);
  rr(c, x - .58 * s, neckY, 1.16 * s, hipY - neckY + .05 * s, [.35 * s, .35 * s, .1 * s, .1 * s], cl);
  if (o.check) { c.save(); c.beginPath(); c.roundRect(x - .58 * s, neckY, 1.16 * s, hipY - neckY, .3 * s); c.clip(); for (let k = 0; k < 10; k++) { line(c, x - .6 * s + k * .14 * s, neckY, x - .6 * s + k * .14 * s, hipY, .06 * s, o.check); line(c, x - .6 * s, neckY + k * .14 * s, x + .6 * s, neckY + k * .14 * s, .06 * s, o.check); } c.restore(); }
  if (o.number) text(c, o.number, x, neckY + .6 * s, .55 * s, '#ffffff', { font: 'Georgia,serif', weight: '700' });
  if (o.collar) poly(c, [x - .22 * s, neckY, x, neckY + .3 * s, x + .22 * s, neckY], o.collar);
  const A = o.arms || [[-.15, -.05], [.15, .05]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .56 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .65 * s, ey = sy + Math.cos(a1) * .65 * s, hx = ex + Math.sin(a2) * .6 * s, hy = ey + Math.cos(a2) * .6 * s; c.lineCap = 'round'; c.lineWidth = .22 * s; c.strokeStyle = sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.lineWidth = .28 * s; c.strokeStyle = cl; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.sin(a1) * .3 * s, sy + Math.cos(a1) * .3 * s); c.stroke(); circ(c, hx, hy, .14 * s, sk); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  if (o.hair === 'long') { c.fillStyle = o.hairCol || '#1a100a'; c.beginPath(); c.ellipse(x, y - .1 * s, 1.0 * s, 1.0 * s, 0, 0, TAU); c.roundRect(x - 1.0 * s, y - .2 * s, .4 * s, 1.7 * s, .2 * s); c.roundRect(x + .6 * s, y - .2 * s, .4 * s, 1.7 * s, .2 * s); c.fill(); }
  for (const d of [-1, 1]) ell(c, x + d * .9 * s, y + .1 * s, .15 * s, .2 * s, skD);
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .92 * s, 1.0 * s, 0, 0, TAU); c.fill();
  c.fillStyle = o.hairCol || '#1a100a'; c.beginPath(); c.ellipse(x, y - .35 * s, .96 * s, .72 * s, 0, Math.PI, 0); if (o.hair === 'long') { c.quadraticCurveTo(x + .5 * s, y - .55 * s, x, y - .62 * s); c.quadraticCurveTo(x - .5 * s, y - .55 * s, x - .96 * s, y - .35 * s); } else { c.quadraticCurveTo(x + .5 * s, y - .5 * s, x + .1 * s, y - .48 * s); c.quadraticCurveTo(x - .5 * s, y - .55 * s, x - .96 * s, y - .35 * s); } c.fill();
  const open = o.open == null ? 1 : o.open, m = o.mood || 'calm';
  for (const d of [-1, 1]) {
    const ex = x + d * .33 * s, ey = y + .02 * s;
    if (open > .2) { c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(ex, ey, .19 * s, .2 * s * open * (m === 'sad' ? .8 : 1), 0, 0, TAU); c.fill(); circ(c, ex + (o.lookX || 0) * .05 * s, ey + (m === 'sad' ? -.05 * s : .02 * s), .11 * s, '#2a1608'); circ(c, ex + .04 * s, ey - .03 * s, .035 * s, '#fff'); if (m === 'sad' || m === 'determined') { c.fillStyle = sk; c.fillRect(ex - .22 * s, ey - .24 * s, .44 * s, .12 * s); } } else { c.beginPath(); c.arc(ex, ey, .14 * s, .2, Math.PI - .2); c.lineWidth = .05 * s; c.strokeStyle = '#1a0e08'; c.stroke(); }
    if (m === 'sad' || o.tired) { c.beginPath(); c.arc(ex, ey + .24 * s, .14 * s, .3, Math.PI - .3); c.lineWidth = .025 * s; c.strokeStyle = skD; c.stroke(); }
    const bi = m === 'sad' ? -.12 : m === 'determined' || m === 'angry' ? .1 : 0; line(c, ex - d * .16 * s, ey - .32 * s + bi * s, ex + d * .18 * s, ey - .36 * s - bi * .3 * s, .07 * s, '#1a100a');
  }
  c.beginPath(); c.moveTo(x + .03 * s, y + .1 * s); c.quadraticCurveTo(x + .12 * s, y + .35 * s, x - .03 * s, y + .38 * s); c.lineWidth = .035 * s; c.strokeStyle = skD; c.stroke();
  if (m === 'joy' || o.talk) { c.fillStyle = '#5a1418'; c.beginPath(); c.moveTo(x - .28 * s, y + .52 * s); c.quadraticCurveTo(x, y + (m === 'joy' ? .95 : .7 + .2 * (o.talk || 0)) * s, x + .28 * s, y + .52 * s); c.closePath(); c.fill(); if (m === 'joy') rr(c, x - .22 * s, y + .52 * s, .44 * s, .08 * s, .03 * s, '#ffffff'); }
  else { const sad = m === 'sad'; c.beginPath(); c.arc(x, y + (sad ? .78 : .45) * s, .2 * s, sad ? Math.PI * 1.2 : Math.PI * .2, sad ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .05 * s; c.strokeStyle = '#5a2414'; c.stroke(); }
  if (o.tear) ell(c, x + .36 * s, y + .3 * s + (o.tear % 1) * .35 * s, .05 * s, .08 * s, 'rgba(200,230,255,.95)');
}
STYLE.draw = (c, x, y, s, look, o) => ndPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  boy: { skin: '#b07848', cloth: '#f2a830', check: 'rgba(200,90,30,.45)', low: '#2a3a6a' },
  jersey: { skin: '#b07848', cloth: '#d8303a', number: '7', low: '#2a8a4a', socks: '#d8303a', mood: 'determined' },
  student: { skin: '#b07848', cloth: '#8a9aa8', low: '#2a2a3a', collar: '#ffffff' },
  officeHim: { skin: '#a87040', cloth: '#a8c8e8', low: '#2a3050', collar: '#ffffff', tired: 1 },
  sister: { skin: '#b88050', hair: 'long', cloth: '#e86a9a', low: '#3a3a6a' },
  dad: { skin: '#9a6440', cloth: '#f2f0ea', low: '#f2f0ea', height: 1.25 },
};
// ---------- places ----------
function ndLights(g, y0 = 120) { for (let k = 0; k < 2; k++) { g.beginPath(); for (let x = 0; x <= W; x += 20) g.lineTo(x, y0 + k * 110 + Math.sin(x / W * Math.PI) * 50); g.lineWidth = 2; g.strokeStyle = 'rgba(20,10,10,.6)'; g.stroke(); for (let x = 25; x < W; x += 60) { const yy = y0 + k * 110 + Math.sin(x / W * Math.PI) * 50 + 10; circ(g, x, yy, 16, 'rgba(255,210,120,.25)'); circ(g, x, yy, 7, '#ffd890'); } } }
function ndRoom(g) { g.fillStyle = '#3a2a5a'; g.fillRect(0, 0, W, H); for (let k = 0; k < 14; k++) line(g, k * 80, 0, k * 80, 1300, 14, 'rgba(255,255,255,.04)'); rr(g, 60, 360, 200, 330, 6, '#2a1a3a'); g.fillStyle = '#1a2040'; g.fillRect(70, 370, 180, 310); circ(g, 200, 430, 30, '#f0eacc'); rr(g, 50, 350, 50, 360, 6, '#a83040'); rr(g, 220, 350, 50, 360, 6, '#a83040'); ndLights(g); g.fillStyle = '#2a1e3a'; g.fillRect(0, 1300, W, 620); rr(g, -40, 1150, W + 80, 300, 30, '#6a2a3a'); }
function ndTV(c, x, y, s, t = 0) { rr(c, x - 330 * s, y - 210 * s, 660 * s, 400 * s, 12 * s, '#1a1a1e'); c.fillStyle = lg(c, 0, y - 190 * s, 0, y + 170 * s, [[0, '#2a3a6a'], [.3, '#2f8a3a'], [1, '#2a7a34']]); c.fillRect(x - 310 * s, y - 190 * s, 620 * s, 360 * s); for (let i = 0; i < 80; i++) circ(c, x - 300 * s + rnd(i) * 600 * s, y - 185 * s + rnd(i + 1) * 70 * s, 3 * s, ['#f2f2f2', '#e8443a', '#3a8ae8', '#f2c040'][i % 4]); c.beginPath(); c.ellipse(x, y + 60 * s, 120 * s, 40 * s, 0, 0, TAU); c.lineWidth = 3 * s; c.strokeStyle = 'rgba(255,255,255,.5)'; c.stroke(); rr(c, x - 40 * s, y - 40 * s, 30 * s, 90 * s, 6 * s, '#d8303a'); circ(c, x - 25 * s, y - 55 * s, 14 * s, '#a87048'); rr(c, x - 340 * s, y + 190 * s, 680 * s, 40 * s, 6 * s, '#3a2a2a'); }
function ndTVRoom(g) { ndRoom(g); ndTV(g, 600, 760, 1.0); }
function ndSunset(g) { g.fillStyle = lg(g, 0, 0, 0, 1150, [[0, '#4a2a7a'], [.45, '#c8507a'], [.8, '#f2985a'], [1, '#f8c870']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) ell(g, rnd(i + 3) * W, 260 + rnd(i) * 300, 200, 40, 'rgba(120,60,140,.45)'); circ(g, 700, 1100, 90, '#ffe0a0'); for (let k = 0; k < 14; k++) { rr(g, k * 80, 1060, 60, 70, 0, '#3a2a5a'); poly(g, [k * 80 - 10, 1065, k * 80 + 30, 1030, k * 80 + 70, 1065], '#3a2a5a'); } for (let i = 0; i < 9; i++) palm(g, i * 130 - 20, 1120, 220 + rnd(i) * 160, '#2a1a3a', (rnd(i) - .5) * .3); }
function ndField(g) { ndSunset(g); g.fillStyle = '#5a3a2a'; g.fillRect(0, 1130, W, 790); for (let i = 0; i < 8; i++) { const px = rnd(i) * W, py = 1250 + rnd(i + 1) * 600; ell(g, px, py, 120 + rnd(i) * 60, 26, '#e8907a'); ell(g, px, py - 4, 110 + rnd(i) * 50, 20, '#c86a8a'); } rr(g, 640, 980, 220, 120, 4, 'rgba(255,255,255,0)'); g.lineWidth = 6; g.strokeStyle = '#f2f2f2'; g.strokeRect(640, 990, 220, 110); for (let i = 0; i < 4; i++) { rr(g, 640 + i * 40, 1120, 30, 70, 10, '#2a5ab0'); } }
function ndGreen(g) { ndSunset(g); g.fillStyle = lg(g, 0, 1120, 0, H, [[0, '#3a8a3a'], [1, '#2a6a2a']]); g.fillRect(0, 1120, W, 800); }
function ndJerseyWall(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#e8e2e8'], [1, '#b8b0c0']]); g.fillRect(0, 0, W, H); line(g, 540, 120, 540, 200, 4, '#5a5a5a'); g.fillStyle = '#a83a4a'; g.beginPath(); g.moveTo(380, 220); g.lineTo(700, 220); g.lineTo(820, 340); g.lineTo(740, 420); g.lineTo(700, 380); g.lineTo(700, 760); g.lineTo(380, 760); g.lineTo(380, 380); g.lineTo(340, 420); g.lineTo(260, 340); g.closePath(); g.fill(); text(g, '7', 540, 520, 220, '#ffffff', { font: 'Georgia,serif', weight: '700' }); }
STYLE.places = { room: ['Fairy-light room', ndRoom, 0], tv: ['Big TV', ndTVRoom, 0], field: ['Muddy field', ndField, 0], green: ['Green field', ndGreen, 0], sunset: ['Village sunset', ndSunset, 0], jersey: ['Jersey wall', ndJerseyWall, 0] };
STYLE.castList = [['boy', 'Boy · 13', 'room', { mood: 'calm' }], ['jersey', 'Number 7', 'field'], ['student', 'Student', 'room', { mood: 'calm' }], ['officeHim', 'Grown-up', 'green', { mood: 'calm' }], ['sister', 'Sister', 'room', { mood: 'joy' }], ['dad', 'Achan', 'sunset', { mood: 'calm' }]];
STYLE.cover = g => { ndField(g); ndPerson(g, 540, 940, 130, F(STYLE.cast.jersey, { mood: 'determined', arms: [[-.15, -.05], [.15, .05]] })); for (let i = 0; i < 4; i++) ndPerson(g, 140 + i * 260 + (i > 1 ? 40 : -40), 1260, 55, F(STYLE.cast.boy, { cloth: ['#2a5ab0', '#f2c030', '#2aa0a0', '#8a5ac8'][i], check: null, number: String([10, 9, 11, 5][i]), mood: 'joy', arms: [[-2.5, -2.8], [2.5, 2.8]] })); };
