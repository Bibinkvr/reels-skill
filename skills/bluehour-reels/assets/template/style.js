// style.js – BLUE HOUR: quiet nostalgic flat art in dusky blue rooms. Soft figures with gentle realistic faces
// (almond eyes, thin brows, a nose line), warm lamp pools against blue shadows, an old antenna TV, wooden floors,
// grain and floating dust. Our own characters.
'use strict';
const STYLE = {
  id: 'bluehour', name: 'Blue Hour Reels', tagline: 'dusky blue rooms · gentle faces · warm lamps · old TV glow',
  caption: { y: 1500, size: 40, color: '#f2f2ee', hi: '#f2c070', mode: 'plain', shadow: 'rgba(10,14,30,.9)', weight: 600 },
  grade: { warm: .05, glow: .12, vignette: .5, vigCol: '10,14,30', grain: .09 },
  ui: { bg: '#141a2e', head: '#22305a', title: '#f2c070', shade: '14,18,34' },
  castFrame: { y: 700, s: 150, crop: [190, 360, 700, 1000] },
  castNote: 'soft flat people · gentle real faces · lamp-lit',
  placeNote: 'blue living rooms, TV corners, wooden floors, calendar walls',
};
// a soft half-figure: x,y = between the eyes, s = scale
function bhPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a87050', skD = o.skinD || '#8a5a3e', cloth = o.cloth || '#e8b030', hair = o.hairCol || '#1a1210', top = y + 1.2 * s;
  c.fillStyle = cloth; c.beginPath(); c.moveTo(x - .35 * s, top); c.quadraticCurveTo(x - 1.5 * s, top + .15 * s, x - 1.55 * s, top + 1.6 * s); c.lineTo(x - 1.6 * s, y + 7 * s); c.lineTo(x + 1.6 * s, y + 7 * s); c.lineTo(x + 1.55 * s, top + 1.6 * s); c.quadraticCurveTo(x + 1.5 * s, top + .15 * s, x + .35 * s, top); c.fill();
  c.fillStyle = 'rgba(0,0,0,.1)'; c.beginPath(); c.moveTo(x + .35 * s, top); c.quadraticCurveTo(x + 1.5 * s, top + .15 * s, x + 1.55 * s, top + 1.6 * s); c.lineTo(x + 1.6 * s, y + 7 * s); c.lineTo(x + .5 * s, y + 7 * s); c.fill();
  if (o.collar) for (const d of [-1, 1]) poly(c, [x, top + .5 * s, x + d * .45 * s, top - .05 * s, x + d * .4 * s, top + .4 * s], o.collar);
  if (o.buttons) for (let k = 0; k < 3; k++) circ(c, x, top + .7 * s + k * .45 * s, .05 * s, 'rgba(0,0,0,.25)');
  if (o.mundu) rr(c, x - 1.6 * s, y + 5.2 * s, 3.2 * s, 2 * s, 0, o.mundu);
  if (o.hair === "long") { c.fillStyle = hair; c.beginPath(); c.ellipse(x, y - .15 * s, .98 * s, 1.0 * s, 0, 0, TAU); c.roundRect(x - .98 * s, y - .3 * s, .42 * s, 1.9 * s, .2 * s); c.roundRect(x + .56 * s, y - .3 * s, .42 * s, 1.9 * s, .2 * s); c.fill(); }
  rr(c, x - .26 * s, y + .7 * s, .52 * s, .65 * s, .12 * s, skD);
  for (const d of [-1, 1]) ell(c, x + d * .86 * s, y + .1 * s, .14 * s, .22 * s, skD);
  c.fillStyle = sk; c.beginPath(); c.moveTo(x - .85 * s, y - .2 * s); c.bezierCurveTo(x - .9 * s, y - 1.2 * s, x + .9 * s, y - 1.2 * s, x + .85 * s, y - .2 * s); c.bezierCurveTo(x + .8 * s, y + .6 * s, x + .45 * s, y + 1.05 * s, x, y + 1.1 * s); c.bezierCurveTo(x - .45 * s, y + 1.05 * s, x - .8 * s, y + .6 * s, x - .85 * s, y - .2 * s); c.fill();
  c.fillStyle = hair; c.beginPath();
  if (o.hair === "long") { c.moveTo(x - .88 * s, y - .2 * s); c.bezierCurveTo(x - .95 * s, y - 1.3 * s, x + .95 * s, y - 1.3 * s, x + .88 * s, y - .2 * s); c.quadraticCurveTo(x + .5 * s, y - .55 * s, x, y - .62 * s); c.quadraticCurveTo(x - .5 * s, y - .55 * s, x - .88 * s, y - .2 * s); }
  else if (o.hair === 'spiky') { c.moveTo(x - .88 * s, y - .25 * s); for (let k = 0; k <= 8; k++) { const a = Math.PI * (1.05 + .9 * k / 8); c.lineTo(x + Math.cos(a) * 1.0 * s, y - .3 * s + Math.sin(a) * .95 * s); c.lineTo(x + Math.cos(a + .06) * .82 * s, y - .3 * s + Math.sin(a + .06) * .72 * s); } c.lineTo(x + .88 * s, y - .25 * s); c.quadraticCurveTo(x, y - .55 * s, x - .88 * s, y - .25 * s); }
  else { c.moveTo(x - .88 * s, y - .2 * s); c.bezierCurveTo(x - .95 * s, y - 1.3 * s, x + .95 * s, y - 1.3 * s, x + .88 * s, y - .2 * s); c.quadraticCurveTo(x + .6 * s, y - .62 * s, x + .1 * s, y - .58 * s); c.quadraticCurveTo(x - .5 * s, y - .6 * s, x - .88 * s, y - .2 * s); }
  c.fill();
  if (o.grey) { c.fillStyle = 'rgba(220,220,215,.55)'; c.fill(); }
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0;
  for (const d of [-1, 1]) { const ex = x + d * .34 * s, ey = y + .02 * s; if (open > .2) { c.fillStyle = '#f2ece4'; c.beginPath(); c.moveTo(ex - .17 * s, ey); c.quadraticCurveTo(ex, ey - .13 * s * open, ex + .17 * s, ey); c.quadraticCurveTo(ex, ey + .08 * s * open, ex - .17 * s, ey); c.fill(); circ(c, ex + (o.lookX || 0) * .05 * s, ey - .01 * s, .07 * s * Math.min(1, open + .3), '#24140c'); } c.beginPath(); c.moveTo(ex - .19 * s, ey); c.quadraticCurveTo(ex, ey - .15 * s * Math.max(.2, open), ex + .19 * s, ey); c.lineWidth = .028 * s; c.strokeStyle = '#1a0e08'; c.stroke(); line(c, ex - d * .14 * s, ey - .25 * s - (o.worry ? .04 * s : 0), ex + d * .2 * s, ey - .27 * s, .04 * s, hair); }
  c.beginPath(); c.moveTo(x + .02 * s, y + .05 * s); c.quadraticCurveTo(x + .1 * s, y + .4 * s, x - .04 * s, y + .45 * s); c.lineWidth = .03 * s; c.strokeStyle = skD; c.stroke();
  if (o.moustache) { c.fillStyle = o.moustache; c.beginPath(); c.ellipse(x, y + .62 * s, .22 * s, .05 * s, 0, 0, TAU); c.fill(); }
  if (o.talk) ell(c, x, y + .72 * s, .1 * s, .03 * s + .07 * s * o.talk, '#4a1a12'); else { c.beginPath(); c.arc(x, y + .6 * s + (sm < 0 ? .16 * s : 0), .16 * s, sm < 0 ? Math.PI * 1.25 : Math.PI * .25, sm < 0 ? Math.PI * 1.75 : Math.PI * .75); c.lineWidth = .035 * s; c.strokeStyle = '#6a3024'; c.stroke(); }
  if (o.tear) ell(c, x + .34 * s, y + .25 * s + (o.tear % 1) * .3 * s, .04 * s, .06 * s, 'rgba(200,225,255,.9)');
}
STYLE.draw = (c, x, y, s, look, o) => bhPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  boy: { skin: '#a87050', skinD: '#8a5a3e', hair: 'spiky', cloth: '#e8b030' },
  man: { skin: '#9a6444', skinD: '#7a4c32', hair: 'short', cloth: '#4a6aa0', collar: '#3a5a90', buttons: 1, moustache: '#2a1a10', mundu: '#f2ece0' },
  mother: { skin: '#a87050', skinD: '#8a5a3e', hair: 'long', cloth: '#9a4a5a' },
  father: { skin: '#8a5a3e', skinD: '#6a4430', hair: 'short', grey: 1, cloth: '#e8e2d4', moustache: '#d8d4cc' },
  girl: { skin: '#b07a58', skinD: '#906044', hair: 'long', cloth: '#5aa08a' },
};
// ---------- places ----------
function bhRoom(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#2a3a6a'], [1, '#1a2244']]); g.fillRect(0, 0, W, H); for (let k = 0; k < 10; k++) line(g, k * 120, 0, k * 120, 1200, 3, 'rgba(255,255,255,.03)'); rr(g, 760, 260, 160, 200, 4, '#6a5a4a'); rr(g, 772, 272, 136, 176, 2, '#8a7a6a'); g.fillStyle = '#3a2a22'; g.fillRect(0, 1200, W, 720); rr(g, 120, 1100, 840, 40, 6, '#5a3a2a'); g.fillStyle = rg(g, 860, 520, 20, 500, [[0, 'rgba(255,200,130,.25)'], [1, 'rgba(255,200,130,0)']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) circ(g, rnd(i) * W, rnd(i + 1) * 1200, 3, 'rgba(255,240,210,.3)'); }
function bhTV(c, x, y, s, t = 0, screen) { line(c, x - 30 * s, y - 230 * s, x - 150 * s, y - 420 * s, 5 * s, '#c8c8c8'); line(c, x + 30 * s, y - 230 * s, x + 150 * s, y - 420 * s, 5 * s, '#c8c8c8'); rr(c, x - 300 * s, y - 230 * s, 600 * s, 440 * s, 30 * s, '#7a4a28'); rr(c, x - 270 * s, y - 200 * s, 440 * s, 380 * s, 24 * s, '#1a1a1a'); c.save(); c.beginPath(); c.roundRect(x - 255 * s, y - 185 * s, 410 * s, 350 * s, 20 * s); c.clip(); if (screen) screen(c, x - 50 * s, y - 10 * s, s, t); else { c.fillStyle = lg(c, 0, y - 185 * s, 0, y + 165 * s, [[0, '#2a3a6a'], [.35, '#3a8a4a'], [1, '#2a7a3a']]); c.fillRect(x - 260 * s, y - 190 * s, 420 * s, 360 * s); for (let i = 0; i < 60; i++) circ(c, x - 250 * s + rnd(i) * 400 * s, y - 180 * s + rnd(i + 1) * 80 * s, 3 * s, ['#f2f2f2', '#e8443a', '#3a8ae8'][i % 3]); c.beginPath(); c.ellipse(x - 50 * s, y + 40 * s, 120 * s, 40 * s, 0, 0, TAU); c.lineWidth = 3 * s; c.strokeStyle = 'rgba(255,255,255,.6)'; c.stroke(); } for (let k = 0; k < 40; k++) line(c, x - 260 * s, y - 185 * s + k * 9 * s, x + 160 * s, y - 185 * s + k * 9 * s, 1, 'rgba(255,255,255,.04)'); c.restore(); for (let k = 0; k < 2; k++) circ(c, x + 225 * s, y - 120 * s + k * 90 * s, 22 * s, '#c8b090'); for (let k = 0; k < 6; k++) line(c, x + 195 * s, y + 40 * s + k * 18 * s, x + 255 * s, y + 40 * s + k * 18 * s, 4 * s, '#3a2414'); }
function bhTVCorner(g) { bhRoom(g); bhTV(g, 540, 820, 1.0, 0); }
function bhFloor(g) { g.fillStyle = '#c8823e'; g.fillRect(0, 0, W, H); for (let k = 0; k < 16; k++) line(g, 0, k * 130, W, k * 130, 3, 'rgba(90,50,20,.3)'); for (let i = 0; i < 30; i++) ell(g, rnd(i) * W, rnd(i + 1) * H, 120, 6, 'rgba(255,220,170,.06)'); g.fillStyle = rg(g, 540, 900, 50, 900, [[0, 'rgba(255,220,160,.25)'], [1, 'rgba(255,220,160,0)']]); g.fillRect(0, 0, W, H); }
function bhNight(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#1a2448'], [1, '#2a2240']]); g.fillRect(0, 0, W, H); rr(g, 320, 300, 440, 520, 6, '#2a2030'); rr(g, 336, 316, 408, 488, 4, '#33467a'); circ(g, 640, 420, 45, '#e8eaf0'); g.fillStyle = '#4a2a3a'; g.fillRect(0, 1250, W, 670); rr(g, 120, 1150, 840, 120, 30, '#6a2a3a'); g.fillStyle = rg(g, 860, 250, 10, 300, [[0, 'rgba(255,220,160,.35)'], [1, 'rgba(255,220,160,0)']]); g.fillRect(0, 0, W, H); poly(g, [820, 200, 900, 200, 880, 160, 840, 160], '#f2e0b0'); }
function bhCalendar(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#e8d8b8'], [1, '#c8b090']]); g.fillRect(0, 0, W, H); g.fillStyle = rg(g, 540, 800, 50, 900, [[0, 'rgba(255,240,210,.6)'], [1, 'rgba(255,240,210,0)']]); g.fillRect(0, 0, W, H); rr(g, 300, 560, 480, 700, 8, '#fbf8f2'); rr(g, 300, 560, 480, 140, [8, 8, 0, 0], '#d8382a'); circ(g, 540, 540, 14, '#5a4a3a'); }
STYLE.places = { room: ['Blue room', bhRoom, 0], tv: ['TV corner', bhTVCorner, 0], floor: ['Wooden floor', bhFloor, 0], night: ['Bedroom night', bhNight, 0], calendar: ['Calendar wall', bhCalendar, 0] };
STYLE.castList = [['boy', 'Boy · 7', 'room', { smile: .4 }], ['man', 'Grown-up him', 'room', { smile: .2 }], ['mother', 'Amma', 'room', { smile: .3 }], ['father', 'Achan', 'night', { smile: .3 }], ['girl', 'Sister', 'room', { smile: .5 }]];
STYLE.cover = g => { bhTVCorner(g); bhPerson(g, 540, 1260, 150, F(STYLE.cast.boy, { lookX: 0, smile: .5 })); };
// a tear-off calendar page with a big year/number (the time-jump beat)
function bhYear(c, x, y, s, label, num) { text(c, label, x, y - 40 * s, 64 * s, '#2a2a2a', {}); text(c, num, x, y + 140 * s, 170 * s, '#d8382a', { font: 'Helvetica,Arial', weight: '700' }); }
