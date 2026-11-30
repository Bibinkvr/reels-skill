// style.js – SPOTLIGHT EXPLAINER: dark, theatrical flat scenes. Small minimal figures with real proportions,
// warm spotlight cones from above, shop counters and display rows, clean infographic cards (calendar, phone, chart),
// captions near the top with blue highlighted words. Good for business and life-lesson stories. Our own characters.
'use strict';
const STYLE = {
  id: 'spotlight', name: 'Spotlight Reels', tagline: 'dark stage · warm spotlights · minimal figures · clean info cards',
  caption: { y: 300, size: 42, color: '#f2f2ee', hi: '#6ab4ec', mode: 'plain', shadow: 'rgba(0,0,0,.8)', weight: 700 },
  grade: { warm: .06, glow: .1, vignette: .55, vigCol: '6,6,8', grain: .04 },
  ui: { bg: '#121418', head: '#1e2230', title: '#6ab4ec', shade: '10,10,14' },
  castFrame: { y: 520, s: 80, crop: [260, 360, 560, 900] },
  castNote: 'minimal figures · real proportions · posture over faces',
  placeNote: 'shop fronts, counters under spotlights, offices, beaches · plus info cards',
};
// a minimal figure: x,y = head centre, s = head radius (about 7.5 heads tall)
function spPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#8a5a3a', top = o.top || '#f2efe8', low = o.low || top, hair = o.hairCol || '#1a1410', neckY = y + 1.1 * s, hipY = neckY + 3.0 * s, footY = hipY + 3.4 * s;
  ell(c, x, footY + .1 * s, 1.0 * s, .2 * s, 'rgba(0,0,0,.3)');
  if (o.saree) { c.fillStyle = o.saree; c.beginPath(); c.moveTo(x - .9 * s, neckY + .3 * s); c.lineTo(x + .9 * s, neckY + .3 * s); c.lineTo(x + 1.1 * s, footY); c.lineTo(x - 1.1 * s, footY); c.fill(); line(c, x + .7 * s, neckY + .3 * s, x - .9 * s, hipY + .5 * s, .35 * s, o.border || '#d8a840'); }
  else for (const d of [-1, 1]) { const st = o.walk ? Math.sin(o.walk + (d > 0 ? 0 : Math.PI)) * .9 * s : 0; c.lineCap = 'round'; c.lineWidth = .62 * s; c.strokeStyle = low; c.beginPath(); c.moveTo(x + d * .38 * s, hipY); c.lineTo(x + d * .45 * s + st, footY - .2 * s); c.stroke(); ell(c, x + d * .5 * s + st, footY, .35 * s, .16 * s, '#2a2420'); }
  if (o.mundu && !o.saree) rr(c, x - 1.0 * s, hipY - .2 * s, 2.0 * s, footY - hipY, .2 * s, o.mundu);
  c.fillStyle = top; c.beginPath(); c.moveTo(x - .6 * s, neckY); c.lineTo(x - 1.05 * s, neckY + .35 * s); c.lineTo(x - .9 * s, hipY + .15 * s); c.lineTo(x + .9 * s, hipY + .15 * s); c.lineTo(x + 1.05 * s, neckY + .35 * s); c.lineTo(x + .6 * s, neckY); c.fill();
  c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x + .1 * s, neckY + .2 * s, .9 * s, hipY - neckY - .1 * s);
  if (o.collar) for (const d of [-1, 1]) poly(c, [x, neckY + .6 * s, x + d * .5 * s, neckY - .05 * s, x + d * .35 * s, neckY + .5 * s], o.collar);
  const A = o.arms || [[-.08, -.02], [.08, .02]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .95 * s, sy = neckY + .4 * s, ex = sx + Math.sin(a1) * 1.5 * s, ey = sy + Math.cos(a1) * 1.5 * s, hx = ex + Math.sin(a2) * 1.4 * s, hy = ey + Math.cos(a2) * 1.4 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .42 * s; c.strokeStyle = o.sleeve || top; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke(); c.strokeStyle = o.sleeve === 'short' ? sk : (o.sleeve || top); c.beginPath(); c.moveTo(ex, ey); c.lineTo(hx, hy); c.stroke(); circ(c, hx, hy, .25 * s, sk); if (o.hold && d > 0) o.hold(c, hx, hy); }
  rr(c, x - .22 * s, y + .6 * s, .44 * s, .6 * s, .1 * s, sk);
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .85 * s, 1.0 * s, 0, 0, TAU); c.fill();
  c.fillStyle = hair; c.beginPath();
  if (o.hair === 'bun' || o.hair === 'long') { c.ellipse(x, y - .2 * s, .92 * s, .9 * s, 0, Math.PI * .95, Math.PI * 2.05); c.fill(); if (o.hair === 'bun') circ(c, x + .5 * s, y - .6 * s, .4 * s, hair); else { c.beginPath(); c.roundRect(x - .95 * s, y - .2 * s, .4 * s, 2.0 * s, .2 * s); c.fill(); } }
  else if (o.hair === 'grey') { c.fillStyle = '#cfcac2'; c.ellipse(x, y - .35 * s, .9 * s, .7 * s, 0, Math.PI, 0); c.fill(); }
  else { c.ellipse(x, y - .35 * s, .9 * s, .72 * s, 0, Math.PI, 0); c.fill(); }
  if (o.face) { for (const d of [-1, 1]) circ(c, x + d * .3 * s, y + .05 * s, .09 * s, '#1a1410'); c.beginPath(); c.arc(x, y + .35 * s, .22 * s, .2 * Math.PI, .8 * Math.PI); c.lineWidth = .07 * s; c.strokeStyle = '#3a1a10'; c.stroke(); }
  if (o.bindi) circ(c, x, y - .35 * s, .08 * s, o.bindi);
}
STYLE.draw = (c, x, y, s, look, o) => spPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  owner: { skin: '#7a4a2e', top: '#f2efe8', mundu: '#f2efe8', hair: 'grey', face: 1 },
  son: { skin: '#8a5a3a', top: '#a8443a', low: '#2a2a3a', face: 1 },
  wife: { skin: '#8a5a3a', saree: '#a8303a', border: '#d8a840', top: '#a8303a', hair: 'bun', bindi: '#c0392b' },
  mentor: { skin: '#7a4a2e', top: '#f2efe8', low: '#1e2a48', collar: '#ffffff', face: 1 },
  staff: { skin: '#8a5a3a', top: '#3a5a8a', low: '#2a2a3a', sleeve: 'short' },
  customer: { skin: '#9a6a48', top: '#3a7a5a', saree: '#3a7a5a', border: '#f2c040', hair: 'long' },
};
// ---------- places ----------
function spCone(g, x, y, w, a = .28) { g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lg(g, 0, y, 0, y + 1500, [[0, `rgba(255,220,160,${a})`], [1, 'rgba(255,220,160,0)']]); g.beginPath(); g.moveTo(x - 30, y); g.lineTo(x + 30, y); g.lineTo(x + w, y + 1500); g.lineTo(x - w, y + 1500); g.fill(); g.restore(); }
function spRows(g, y0, n = 3) { for (let r = 0; r < n; r++) { const y = y0 + r * 150; rr(g, 120, y, 840, 8, 0, '#5a4a3a'); for (let k = 0; k < 12; k++) { circ(g, 170 + k * 66, y - 28, 13, '#e8c060'); circ(g, 170 + k * 66, y - 28, 6, '#2a1e10'); } for (let k = 0; k < 14; k++) line(g, 150 + k * 56, y + 40, 175 + k * 56, y + 60, 3, 'rgba(232,192,96,.5)'); } }
function spCounter(g) { g.fillStyle = '#16120e'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2018'; g.fillRect(80, 200, 920, 900); spRows(g, 360, 4); spCone(g, 540, 0, 500, .3); rr(g, 60, 1150, 960, 40, 4, '#3a3028'); rr(g, 80, 1190, 920, 400, 0, '#24201c'); for (let k = 0; k < 14; k++) line(g, 100 + k * 64, 1200, 120 + k * 64, 1220, 3, 'rgba(232,192,96,.4)'); }
function spShopFront(g) { g.fillStyle = lg(g, 0, 0, 0, 900, [[0, '#a8c8e0'], [1, '#e8e0d0']]); g.fillRect(0, 0, W, H); circ(g, 820, 260, 70, '#f8e8c0'); for (const px of [60, 1000]) palm(g, px, 900, 400, '#4a6a3a', 0); rr(g, 140, 420, 800, 900, 0, '#f2e0b8'); poly(g, [100, 440, 540, 300, 980, 440], '#c0502a'); for (const wx of [220, 640]) rr(g, wx, 500, 220, 170, 4, '#4a6a8a'); rr(g, 220, 720, 640, 70, 6, '#8a2a24'); text(g, 'SREE LAKSHMI JEWELLERY', 540, 755, 34, '#f2e0b0', { font: 'Helvetica,Arial', weight: '700' }); rr(g, 240, 820, 600, 500, 0, '#1e1812'); spRows(g, 960, 2); g.fillStyle = '#9a9a9a'; g.fillRect(0, 1320, W, 600); for (let k = 0; k < 8; k++) rr(g, k * 150 + 20, 1640, 90, 14, 4, '#e8e8e8'); }
function spStage(g) { g.fillStyle = '#0e0e12'; g.fillRect(0, 0, W, H); spCone(g, 540, 0, 420, .35); ell(g, 540, 1500, 420, 60, 'rgba(255,220,160,.12)'); }
function spOffice(g) { g.fillStyle = '#e8e6e0'; g.fillRect(0, 0, W, H); rr(g, 180, 300, 720, 420, 8, '#ffffff'); g.lineWidth = 6; g.strokeStyle = '#3a3a4a'; g.strokeRect(180, 300, 720, 420); g.fillStyle = '#d0ccc4'; g.fillRect(0, 1250, W, 670); rr(g, 120, 1350, 840, 50, 6, '#8a6a4a'); }
function spBeach(g) { g.fillStyle = lg(g, 0, 0, 0, 1000, [[0, '#f2a050'], [1, '#f8d8a0']]); g.fillRect(0, 0, W, H); circ(g, 540, 1000, 160, '#fff0c8'); g.fillStyle = '#4a88b8'; g.fillRect(0, 1000, W, 260); g.fillStyle = '#f0d8a8'; g.fillRect(0, 1260, W, 660); }
function spRow(g) { g.fillStyle = '#0e0e12'; g.fillRect(0, 0, W, H); for (let k = 0; k < 4; k++) { const x = 30 + k * 260; rr(g, x, 600, 240, 800, 0, '#1e1a16'); rr(g, x, 600, 240, 40, 0, '#a8302a'); spCone(g, x + 120, 560, 160, .22); } }
// info cards
function spCalendar(c, x, y, s, days, mark) { rr(c, x - 220 * s, y - 180 * s, 440 * s, 360 * s, 10 * s, '#f2ece0'); rr(c, x - 220 * s, y - 180 * s, 440 * s, 70 * s, [10 * s, 10 * s, 0, 0], '#a8302a'); text(c, 'THIS WEEK', x, y - 145 * s, 28 * s, '#fff', { font: 'Helvetica,Arial', weight: '700' }); (days || ['10', '11', '12', '13', '14', '15', '16']).forEach((d, i) => { const cx = x - 160 * s + (i % 4) * 106 * s, cy = y - 50 * s + Math.floor(i / 4) * 130 * s; rr(c, cx - 44 * s, cy - 50 * s, 88 * s, 100 * s, 6 * s, '#ffffff'); text(c, d, cx, cy + 10 * s, 40 * s, '#2a2a2a', { font: 'Helvetica,Arial', weight: '600' }); if (i === mark) { c.beginPath(); c.arc(cx, cy, 60 * s, -1.2, 2.4); c.lineWidth = 6 * s; c.strokeStyle = '#3a8ad8'; c.stroke(); } }); }
function spBars(c, x, y, s, vals, labels) { rr(c, x - 300 * s, y, 600 * s, 6 * s, 2, '#8a8a8a'); vals.forEach((v, i) => rr(c, x - 270 * s + i * 60 * s, y - v * 400 * s, 36 * s, v * 400 * s, 4 * s, '#f2efe8')); (labels || []).forEach((l, i) => text(c, l, x - 240 * s + i * 160 * s, y + 40 * s, 22 * s, '#c8c8c8', { font: 'Helvetica,Arial', weight: 'normal' })); }
STYLE.places = { counter: ['Shop counter', spCounter, 0], shopfront: ['Shop front', spShopFront, 0], stage: ['Spotlight stage', spStage, 0], office: ['Classroom office', spOffice, 0], beach: ['Beach sunset', spBeach, 0], rows: ['Row of shops', spRow, 0] };
STYLE.castList = [['owner', 'Shop owner', 'counter'], ['son', 'Son', 'stage'], ['wife', 'Wife', 'stage'], ['mentor', 'Mentor', 'office'], ['staff', 'Staff', 'counter'], ['customer', 'Customer', 'shopfront']];
STYLE.cover = g => { spCounter(g); spPerson(g, 540, 760, 60, F(STYLE.cast.owner, { arms: [[-.1, -.02], [.6, 1.2]] })); spPerson(g, 250, 1050, 50, STYLE.cast.customer); spPerson(g, 830, 1060, 50, STYLE.cast.son); };
