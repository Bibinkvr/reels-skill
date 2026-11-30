// style.js – NIGHT ROUTE: a journey told on a map. Dark satellite-style terrain, a glowing route line that draws itself,
// city lights at night, a clock + distance HUD at the top, bold condensed title words (white with orange highlights),
// and small vehicles moving along the road. Our own map art (no real map imagery).
'use strict';
const STYLE = {
  id: 'nightroute', name: 'Night Route Reels', tagline: 'journey on a map · glowing route · clock & km HUD · bold titles',
  caption: { y: 1560, size: 38, color: '#ffffff', hi: '#f2a03a', mode: 'plain', shadow: 'rgba(0,0,0,.9)', weight: 700 },
  grade: { warm: .05, glow: .08, vignette: .5, vigCol: '4,6,10', grain: .04 },
  ui: { bg: '#0a0e14', head: '#141c28', title: '#f2a03a', shade: '6,8,12' },
  castFrame: { y: 700, s: 150, crop: [210, 320, 660, 1100] },
  castNote: 'vehicles and travellers · small on the map, big in close-ups',
  placeNote: 'coast at dusk, city lights at night, mountain ghats, sunrise',
};
// travellers (simple flat figures used in close-ups)
function nrPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a8703e', cl = o.cloth || '#3a5a8a', neckY = y + .95 * s, hipY = neckY + 1.6 * s;
  rr(c, x - .7 * s, neckY, 1.4 * s, hipY - neckY + 2 * s, [.5 * s, .5 * s, 0, 0], cl);
  if (o.collar) poly(c, [x - .3 * s, neckY, x, neckY + .45 * s, x + .3 * s, neckY], o.collar);
  rr(c, x - .2 * s, y + .6 * s, .4 * s, .5 * s, .1 * s, sk);
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .85 * s, 1.0 * s, 0, 0, TAU); c.fill();
  c.fillStyle = o.hairCol || '#1a120c'; c.beginPath(); c.ellipse(x, y - .35 * s, .9 * s, .72 * s, 0, Math.PI, 0); c.fill();
  if (o.cap) { c.fillStyle = o.cap; c.beginPath(); c.ellipse(x, y - .5 * s, .92 * s, .55 * s, 0, Math.PI, 0); c.fill(); rr(c, x - .2 * s, y - .58 * s, 1.3 * s, .14 * s, .06 * s, o.cap); }
  const open = o.open == null ? 1 : o.open;
  for (const d of [-1, 1]) { if (open > .2) { circ(c, x + d * .32 * s, y + .05 * s, .09 * s, '#1a100a'); } else line(c, x + d * .32 * s - .1 * s, y + .05 * s, x + d * .32 * s + .1 * s, y + .05 * s, .04 * s, '#1a100a'); line(c, x + d * .32 * s - .14 * s, y - .22 * s, x + d * .32 * s + .14 * s, y - .24 * s, .05 * s, '#1a120c'); }
  if (o.moustache) { c.fillStyle = o.moustache; c.beginPath(); c.ellipse(x, y + .48 * s, .25 * s, .06 * s, 0, 0, TAU); c.fill(); }
  c.beginPath(); c.arc(x, y + .45 * s, .18 * s, Math.PI * (.2 - (o.smile || .3) * .1), Math.PI * (.8 + (o.smile || .3) * .1)); c.lineWidth = .045 * s; c.strokeStyle = '#4a1a10'; c.stroke();
  if (o.talk) ell(c, x, y + .55 * s, .1 * s, .03 * s + .08 * s * o.talk, '#4a1410');
  if (o.window) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rg(c, x + s, y, s * .2, s * 3, [[0, 'rgba(255,190,110,.35)'], [1, 'rgba(255,190,110,0)']]); c.fillRect(x - 3 * s, y - 3 * s, 6 * s, 6 * s); c.restore(); }
}
STYLE.draw = (c, x, y, s, look, o) => nrPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  driver: { skin: '#9a6440', cloth: '#5a7aa8', collar: '#4a6a98', moustache: '#1a100a', cap: '#2a3a5a' },
  conductor: { skin: '#a8703e', cloth: '#6a88b8', collar: '#5a78a8', moustache: '#1a100a' },
  traveller: { skin: '#b07848', cloth: '#c8503a', window: 1, smile: .4 },
  pilgrim: { skin: '#9a6440', cloth: '#f2ece0', hairCol: '#d8d4cc', window: 1 },
  student: { skin: '#b07848', cloth: '#2f8a6a', window: 1, smile: .5 },
};
// ---------- map art ----------
// the coastline used everywhere: a gentle S running from the bottom right to the top left (screen coords at zoom 1)
const NR_COAST = [[1080, 1960], [980, 1700], [930, 1460], [860, 1240], [820, 1020], [760, 820], [700, 620], [640, 420], [580, 220], [520, -40]];
function nrLand(g, night) {
  g.fillStyle = night ? '#060a12' : '#16263a'; g.fillRect(0, 0, W, H);                                   // sea
  g.beginPath(); g.moveTo(NR_COAST[0][0] + 200, NR_COAST[0][1]); NR_COAST.forEach(([x, y]) => g.lineTo(x - 120, y)); g.lineTo(-100, -40); g.lineTo(-100, 1960); g.closePath();
  g.save(); g.clip(); g.fillStyle = night ? '#0c1210' : '#3a4a2e'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) { const x = rnd(i) * W, y = rnd(i + 1) * H; ell(g, x, y, 30 + rnd(i + 2) * 90, 14 + rnd(i + 3) * 40, night ? `rgba(30,40,30,${.3 + rnd(i) * .3})` : ['rgba(120,90,50,.35)', 'rgba(60,80,40,.4)', 'rgba(150,120,70,.3)'][i % 3], rnd(i) * 3); }
  if (night) for (let i = 0; i < 70; i++) { const k = Math.floor(rnd(i + 7) * (NR_COAST.length - 1)), [x, y] = NR_COAST[k], r = 4 + rnd(i) * 22; g.fillStyle = rg(g, x - 180 - rnd(i + 3) * 200, y + rnd(i + 4) * 160, 2, r * 2, [[0, 'rgba(255,190,90,.8)'], [1, 'rgba(255,170,70,0)']]); g.beginPath(); g.arc(x - 180 - rnd(i + 3) * 200, y + rnd(i + 4) * 160, r * 2, 0, TAU); g.fill(); }
  g.restore();
  g.beginPath(); NR_COAST.forEach(([x, y], i) => i ? g.lineTo(x - 120, y) : g.moveTo(x - 120, y)); g.lineWidth = 6; g.strokeStyle = night ? 'rgba(160,190,220,.25)' : 'rgba(200,220,230,.35)'; g.stroke();
}
// a route line that has drawn itself to fraction u (0..1), with a glowing head
function nrRoute(c, u, pts = NR_COAST.map(([x, y]) => [x - 200, y]), col = '#f2a03a') {
  let total = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); total += l; }
  let left = total * clamp(u), hx = pts[0][0], hy = pts[0][1]; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seg[i - 1]); hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); c.lineTo(hx, hy); left -= seg[i - 1]; }
  c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 22; c.strokeStyle = 'rgba(242,160,58,.25)'; c.stroke(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  circ(c, hx, hy, 26, 'rgba(255,220,150,.4)'); circ(c, hx, hy, 11, '#fff6e0'); return [hx, hy];
}
function nrPin(c, x, y, label, time) { circ(c, x, y, 9, '#ffffff'); rr(c, x + 18, y - 22, 20 + label.length * 15 + (time ? 110 : 0), 40, 6, 'rgba(10,14,20,.8)'); text(c, label.toUpperCase() + (time ? ' · ' + time : ''), x + 28 + (label.length * 15 + (time ? 110 : 0)) / 2, y, 22, '#ffffff', { font: 'Helvetica,Arial', weight: '700' }); }
// the HUD at the top: a clock and a kilometre counter
function nrHUD(c, time, km) { rr(c, 300, 120, 480, 96, 18, 'rgba(10,14,20,.78)'); line(c, 540, 140, 540, 196, 2, 'rgba(255,255,255,.3)'); text(c, time, 420, 170, 54, '#ffffff', { font: '"Helvetica Neue",Helvetica,Arial', weight: '700' }); text(c, km + ' KM', 660, 170, 54, '#ffffff', { font: '"Helvetica Neue",Helvetica,Arial', weight: '700' }); }
// big condensed title words: parts in [white, orange] alternation, e.g. nrTitle(c, ['SUNSET', ' · ALAPPUZHA'])
function nrTitle(c, parts, y = 300, size = 72) { c.save(); c.font = `800 ${size}px "Arial Narrow","Helvetica Neue",Helvetica,sans-serif`; const ws = parts.map(p => c.measureText(p).width), tot = ws.reduce((a, b) => a + b, 0); let x = 540 - tot / 2; c.textBaseline = 'middle'; c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 14; parts.forEach((p, i) => { c.fillStyle = i % 2 ? '#f2a03a' : '#ffffff'; c.fillText(p, x, y); x += ws[i]; }); c.restore(); }
function nrBus(c, x, y, s, rot = 0, lit) { c.save(); c.translate(x, y); c.rotate(rot); rr(c, -200 * s, -60 * s, 400 * s, 120 * s, 22 * s, '#f2f2f0'); rr(c, -180 * s, -40 * s, 300 * s, 40 * s, 6 * s, '#2a3a4a'); rr(c, -200 * s, 10 * s, 400 * s, 14 * s, 0, '#c8302a'); rr(c, -200 * s, 26 * s, 400 * s, 8 * s, 0, '#2a5ab0'); for (const wx of [-120, 120]) { circ(c, wx * s, 60 * s, 26 * s, '#1a1a1a'); circ(c, wx * s, 60 * s, 10 * s, '#888'); } if (lit) { c.fillStyle = rg(c, 220 * s, 0, 5, 260 * s, [[0, 'rgba(255,240,190,.7)'], [1, 'rgba(255,240,190,0)']]); c.beginPath(); c.moveTo(200 * s, -20 * s); c.lineTo(520 * s, -120 * s); c.lineTo(520 * s, 120 * s); c.lineTo(200 * s, 30 * s); c.fill(); } c.restore(); }
// ---------- places ----------
function nrDusk(g) { nrLand(g, 0); g.fillStyle = 'rgba(255,140,60,.12)'; g.fillRect(0, 0, W, H); }
function nrNight(g) { nrLand(g, 1); }
function nrAerial(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#f2a868'], [.3, '#8a6a5a'], [1, '#2a2a24']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 120; i++) { const y = 600 + Math.pow(rnd(i), 1.5) * 1300, x = rnd(i + 1) * W, s = .3 + (y - 600) / 1300; rr(g, x, y, 40 * s * 3, 30 * s * 3, 3, ['#6a5a4a', '#8a7a6a', '#4a4a3a', '#a8987a'][i % 4]); } g.fillStyle = '#3a3a3a'; g.beginPath(); g.moveTo(500, 600); g.lineTo(580, 600); g.lineTo(900, H); g.lineTo(200, H); g.fill(); for (let k = 0; k < 10; k++) rr(g, 535 + k * 5, 700 + k * 120, 10, 50 + k * 8, 2, 'rgba(255,255,255,.6)'); }
function nrGhats(g) { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, '#2a3a5a'], [.6, '#e88a5a'], [1, '#f8c890']]); g.fillRect(0, 0, W, H); for (let r = 0; r < 4; r++) { g.fillStyle = ['#4a4a6a', '#3a3a52', '#2a2a3e', '#1e1e2c'][r]; g.beginPath(); g.moveTo(0, 1000 + r * 120); for (let x = 0; x <= W; x += 60) g.lineTo(x, 900 + r * 130 - Math.abs(Math.sin(x / 150 + r)) * 140); g.lineTo(W, H); g.lineTo(0, H); g.fill(); } circ(g, 760, 980, 60, '#ffe8b0'); }
function nrTemple(g) { nrAerial(g); g.fillStyle = 'rgba(255,180,90,.15)'; g.fillRect(0, 0, W, H); }
STYLE.places = { dusk: ['Coast at dusk', nrDusk, 0], night: ['City lights', nrNight, 0], aerial: ['Aerial road', nrAerial, 0], ghats: ['Ghats sunrise', nrGhats, 0], arrive: ['Arrival town', nrTemple, 0] };
STYLE.castList = [['driver', 'Driver', 'night', { smile: .4 }], ['conductor', 'Conductor', 'night'], ['traveller', 'Traveller', 'night', { smile: .5 }], ['pilgrim', 'Pilgrim', 'ghats'], ['student', 'Student', 'dusk']];
STYLE.cover = g => { nrNight(g); const [hx, hy] = nrRoute(g, .62); nrBus(g, hx + 40, hy - 10, .45, -1.1, 1); g.save(); g.translate(0, 360); nrHUD(g, '12:31', '452'); nrTitle(g, ['THE ', 'LONGEST', ' ROUTE'], 330, 76); g.restore(); nrPin(g, 380, 1650, 'START', '2:15 PM'); };
