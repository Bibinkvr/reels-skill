// style.js – DOODLE DETECTIVE: a simple stick-doodle character (scribbly hair, dot eyes, white round face, thin black
// limbs, a brown trench coat) dropped into rich, warm painted backgrounds – old tharavadu at night, village lanes,
// police stations, cluttered evidence boards with photos and red string. Mystery and investigation stories. Our own art.
'use strict';
const STYLE = {
  id: 'doodledetective', name: 'Doodle Detective Reels', tagline: 'stick-doodle hero · painted backgrounds · evidence boards · mystery',
  caption: { y: 1600, size: 40, color: '#ffffff', hi: '#f2c040', mode: 'plain', shadow: 'rgba(0,0,0,.9)', weight: 700 },
  grade: { warm: .12, glow: .1, vignette: .45, vigCol: '20,12,6', grain: .04 },
  ui: { bg: '#1e160e', head: '#3a2a18', title: '#f2c040', shade: '24,16,8' },
  castFrame: { y: 660, s: 120, crop: [230, 300, 620, 1150] },
  castNote: 'stick doodles · scribbly hair · one coat for the hero',
  placeNote: 'painted homes, lanes, police stations, evidence boards',
};
// the doodle figure: x,y = head centre, s = head radius
function ddPerson(c, x, y, s, o = {}) {
  const coat = o.coat, neckY = y + 1.0 * s, hipY = neckY + 2.0 * s, footY = hipY + 2.3 * s, lw = .14 * s;
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const d of [-1, 1]) { const st = o.walk ? Math.sin(o.walk + (d > 0 ? 0 : Math.PI)) * .7 * s : 0; line(c, x + d * .15 * s, hipY, x + d * .3 * s + st, footY, lw, '#141414'); ell(c, x + d * .38 * s + st, footY, .3 * s, .12 * s, '#141414'); }
  if (coat) { c.fillStyle = coat; c.beginPath(); c.moveTo(x - .25 * s, neckY); c.lineTo(x - .95 * s, neckY + .3 * s); c.lineTo(x - 1.1 * s, hipY + 1.2 * s); c.lineTo(x + 1.1 * s, hipY + 1.2 * s); c.lineTo(x + .95 * s, neckY + .3 * s); c.lineTo(x + .25 * s, neckY); c.closePath(); c.fill(); c.lineWidth = .05 * s; c.strokeStyle = 'rgba(40,20,10,.7)'; c.stroke(); poly(c, [x - .25 * s, neckY, x, neckY + .8 * s, x + .25 * s, neckY], '#141414'); line(c, x - .9 * s, hipY - .1 * s, x + .9 * s, hipY - .1 * s, .1 * s, shade2(coat)); }
  else { line(c, x, neckY, x, hipY, lw, '#141414'); if (o.shirt) { rr(c, x - .5 * s, neckY + .1 * s, 1.0 * s, hipY - neckY, .3 * s, o.shirt); } }
  const A = o.arms || [[-.25, -.1], [.25, .1]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * (coat ? .8 : .1) * s, sy = neckY + .35 * s, ex = sx + Math.sin(a1) * 1.1 * s, ey = sy + Math.cos(a1) * 1.1 * s, hx = ex + Math.sin(a2) * 1.0 * s, hy = ey + Math.cos(a2) * 1.0 * s; if (coat) { c.lineWidth = .42 * s; c.strokeStyle = coat; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(ex + (hx - ex) * .6, ey + (hy - ey) * .6); c.stroke(); } line(c, ex + (hx - ex) * (coat ? .55 : 0), ey + (hy - ey) * (coat ? .55 : 0), hx, hy, lw, '#141414'); if (!coat) line(c, sx, sy, ex, ey, lw, '#141414'); circ(c, hx, hy, .14 * s, '#141414'); if (o.hold && d > 0) o.hold(c, hx, hy); }
  circ(c, x, y, s, '#f8f6f2'); c.beginPath(); c.arc(x, y, s, 0, TAU); c.lineWidth = .07 * s; c.strokeStyle = '#141414'; c.stroke();
  // scribbly hair
  const hs = o.hair || 'messy';
  if (hs !== 'bald') for (let k = 0; k < (hs === 'messy' ? 34 : 18); k++) { const a = Math.PI * (1.05 + rnd(k + (o.seed || 3)) * .9), r0 = .7 * s, len = (hs === 'messy' ? .32 + rnd(k) * .3 : .25) * s, x0 = x + Math.cos(a) * r0, y0 = y + Math.sin(a) * r0 - .05 * s; line(c, x0, y0, x0 + Math.cos(a + (rnd(k * 3) - .5) * .9) * len, y0 + Math.sin(a + (rnd(k * 3) - .5) * .9) * len, .09 * s, '#141414'); }
  if (hs === 'bun') circ(c, x + .1 * s, y - 1.2 * s, .32 * s, '#141414');
  if (o.long) for (const d of [-1, 1]) line(c, x + d * .9 * s, y - .2 * s, x + d * 1.0 * s, y + 1.3 * s, .18 * s, '#141414');
  const m = o.mood || 'calm';
  for (const d of [-1, 1]) { const ex = x + d * .32 * s, ey = y + .05 * s; circ(c, ex, ey, .09 * s, '#141414'); if (m === 'serious' || m === 'angry') line(c, ex - d * .2 * s, ey - .3 * s + (m === 'angry' ? .08 : 0) * s, ex + d * .2 * s, ey - .26 * s, .06 * s, '#141414'); if (m === 'sad') line(c, ex - d * .2 * s, ey - .22 * s, ex + d * .2 * s, ey - .32 * s, .06 * s, '#141414'); }
  if (m === 'happy') { c.beginPath(); c.arc(x, y + .35 * s, .25 * s, .2, Math.PI - .2); c.lineWidth = .06 * s; c.strokeStyle = '#141414'; c.stroke(); }
  else if (m === 'shock') circ(c, x, y + .5 * s, .12 * s, '#141414');
  else line(c, x - .18 * s, y + .48 * s + (m === 'sad' ? .04 : 0) * s, x + .18 * s, y + .48 * s, .06 * s, '#141414');
  if (o.cap) { c.fillStyle = o.cap; c.beginPath(); c.arc(x, y - .1 * s, s * 1.05, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill(); rr(c, x - .3 * s, y - .45 * s, 1.5 * s, .14 * s, .06 * s, o.cap); }
}
const shade2 = hex => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(v * .7); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
STYLE.draw = (c, x, y, s, look, o) => ddPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  detective: { coat: '#8a5a30', hair: 'messy', mood: 'serious', seed: 3 },
  witness: { hair: 'neat', shirt: '#d8d4c8', mood: 'shock', seed: 9 },
  woman: { hair: 'bun', long: 1, shirt: '#c85a5a', mood: 'sad', seed: 15 },
  police: { hair: 'neat', shirt: '#c8b080', cap: '#3a3a4a', mood: 'calm', seed: 21 },
  suspect: { hair: 'messy', shirt: '#4a5a6a', mood: 'angry', seed: 27 },
};
// ---------- painted places ----------
function ddPaint(g, n = 400) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '60,40,20'},${rnd(i + 1) * .05})`; g.fillRect(rnd(i + 2) * W, rnd(i + 3) * H, 4 + rnd(i + 4) * 40, 2 + rnd(i + 5) * 6); } }
function ddHouseNight(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#0e1424'], [1, '#1e2230']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) palm(g, i * 220 - 40, 1150, 500, '#0a0e14', (rnd(i) - .5) * .3); rr(g, 60, 760, 960, 420, 0, '#3a2a20'); poly(g, [0, 790, 540, 520, 1080, 790], '#2a1a14'); poly(g, [60, 1000, 540, 900, 1020, 1000], '#2a1a14'); for (let k = 0; k < 6; k++) { const wx = 120 + k * 150; rr(g, wx, 830, 90, 120, 4, '#f2b84a'); rr(g, wx, 1040, 90, 110, 4, k === 3 ? '#f8d070' : '#e8a040'); } g.fillStyle = rg(g, 540, 1000, 50, 700, [[0, 'rgba(255,190,90,.2)'], [1, 'rgba(255,190,90,0)']]); g.fillRect(0, 0, W, H); g.fillStyle = '#141008'; g.fillRect(0, 1180, W, 740); ddPaint(g); }
function ddLane(g) { g.fillStyle = lg(g, 0, 0, 0, 1000, [[0, '#8ac0e8'], [1, '#e8f0f0']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) palm(g, i * 150 - 20, 1000, 360 + rnd(i) * 200, '#3a7a3a', (rnd(i) - .5) * .3); for (const [x, w] of [[-40, 360], [760, 360]]) { rr(g, x, 760, w, 320, 0, '#efe2c8'); poly(g, [x - 30, 780, x + w / 2, 640, x + w + 30, 780], '#b8502a'); rr(g, x + w / 2 - 40, 900, 80, 180, 0, '#6a3a1a'); } g.fillStyle = '#c8b090'; g.fillRect(0, 1080, W, 840); g.fillStyle = '#a89070'; g.beginPath(); g.moveTo(420, 1080); g.lineTo(660, 1080); g.lineTo(900, H); g.lineTo(180, H); g.fill(); ddPaint(g); }
function ddRoom(g) { g.fillStyle = '#d8c09a'; g.fillRect(0, 0, W, H); rr(g, 640, 260, 300, 420, 6, '#6a4428'); rr(g, 656, 276, 268, 388, 4, '#8ac0a0'); for (let k = 0; k < 4; k++) line(g, 680 + k * 60, 276, 680 + k * 60, 664, 8, '#4a2a18'); rr(g, 140, 320, 200, 240, 4, '#7a5a3a'); rr(g, 156, 336, 168, 208, 2, '#c8b090'); for (let k = 0; k < 3; k++) circ(g, 200 + k * 40, 430, 22, '#8a6a4a'); g.fillStyle = '#7a3a2a'; g.fillRect(0, 1200, W, 720); for (let r = 0; r < 8; r++) for (let k = 0; k < 9; k++) if ((r + k) % 2) rr(g, k * 124, 1200 + r * 90, 124, 90, 0, 'rgba(240,230,210,.15)'); rr(g, 160, 1050, 760, 40, 6, '#5a3418'); for (const lx of [200, 860]) rr(g, lx, 1090, 20, 220, 0, '#4a2a14'); ddPaint(g); }
function ddBoard(g) { g.fillStyle = '#3a2a1e'; g.fillRect(0, 0, W, H); rr(g, 60, 240, 960, 1180, 10, '#6a4a2a'); rr(g, 80, 260, 920, 1140, 6, '#c89a5a'); for (let i = 0; i < 300; i++) circ(g, 80 + rnd(i) * 920, 260 + rnd(i + 1) * 1140, 2, 'rgba(90,60,30,.4)'); const pins = []; for (let i = 0; i < 9; i++) { const px = 160 + (i % 3) * 300 + (rnd(i) - .5) * 60, py = 360 + Math.floor(i / 3) * 340 + (rnd(i + 1) - .5) * 60; pins.push([px, py]); } g.lineWidth = 4; g.strokeStyle = '#c0302a'; g.beginPath(); [[0, 4], [4, 8], [1, 4], [4, 6], [2, 5], [3, 7]].forEach(([a, b]) => { g.moveTo(pins[a][0], pins[a][1]); g.lineTo(pins[b][0], pins[b][1]); }); g.stroke(); pins.forEach(([px, py], i) => { g.save(); g.translate(px, py + 70); g.rotate((rnd(i + 5) - .5) * .2); rr(g, -90, -80, 180, 200, 4, '#f2ece0'); rr(g, -76, -66, 152, 130, 2, ['#8a9aa8', '#a89878', '#7a8a7a'][i % 3]); circ(g, 0, -20, 28, '#d8c8b0'); rr(g, -30, 10, 60, 50, 12, '#d8c8b0'); g.restore(); circ(g, px, py, 10, '#c0302a'); }); g.fillStyle = 'rgba(255,220,160,.12)'; g.fillRect(0, 0, W, H); ddPaint(g, 200); }
function ddStation(g) { g.fillStyle = lg(g, 0, 0, 0, 1000, [[0, '#a8c8e0'], [1, '#e8eef0']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) rr(g, i * 230 - 30, 500 - rnd(i) * 200, 180, 600, 0, 'rgba(160,180,200,.5)'); rr(g, 180, 700, 720, 420, 0, '#efe6d4'); rr(g, 180, 680, 720, 40, 0, '#3a4a7a'); text(g, 'POLICE STATION', 540, 700, 30, '#ffffff', { font: 'Helvetica,Arial', weight: '700' }); for (let k = 0; k < 4; k++) rr(g, 230 + k * 170, 780, 110, 140, 4, '#4a6a8a'); rr(g, 470, 950, 140, 170, 0, '#3a2a20'); line(g, 900, 1120, 900, 560, 6, '#8a8a8a'); rr(g, 900, 560, 120, 70, 0, '#e8802a'); rr(g, 900, 600, 120, 30, 0, '#2a8a3a'); g.fillStyle = '#8a8a8a'; g.fillRect(0, 1120, W, 800); for (let k = 0; k < 6; k++) rr(g, k * 200 + 40, 1500, 110, 16, 4, '#f2f2f2'); ddPaint(g); }
function ddMagnifier(c, x, y, s) { c.beginPath(); c.arc(x, y, 90 * s, 0, TAU); c.fillStyle = 'rgba(220,240,255,.25)'; c.fill(); c.lineWidth = 14 * s; c.strokeStyle = '#2a2a2a'; c.stroke(); line(c, x + 64 * s, y + 64 * s, x + 170 * s, y + 170 * s, 22 * s, '#2a1a10'); }
STYLE.places = { house: ['Old house at night', ddHouseNight, 0], lane: ['Village lane', ddLane, 0], room: ['Dining room', ddRoom, 0], board: ['Evidence board', ddBoard, 0], station: ['Police station', ddStation, 0] };
STYLE.castList = [['detective', 'Detective', 'board'], ['witness', 'Witness', 'room'], ['woman', 'The mother', 'room'], ['police', 'Constable', 'station'], ['suspect', 'Suspect', 'lane']];
STYLE.cover = g => { ddBoard(g); ddPerson(g, 700, 760, 110, F(STYLE.cast.detective, { arms: [[-.25, -.1], [-1.2, -1.6]], hold: (q, hx, hy) => ddMagnifier(q, hx - 60, hy - 60, .8) })); };
