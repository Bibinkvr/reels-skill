// style.js – CANDLE LORE: folk legends told by candlelight. Flat devotional figures in red with gold sashes, a tiled
// shrine under a moon, night crowds as silhouettes, a many-armed shadow spirit with red eyes, glowing yantra diagrams,
// parchment caption banners at the top, red stamp labels. Our own characters and symbols.
'use strict';
const STYLE = {
  id: 'candlelore', name: 'Candle Lore Reels', tagline: 'folk legends · candlelit shrines · shadow spirits · parchment banners',
  caption: { y: 210, size: 34, color: '#3a2414', mode: 'box', box: 'rgba(242,228,196,.97)', border: 'rgba(120,80,30,.6)', weight: 600, shadow: null, maxW: 820 },
  grade: { warm: .1, glow: .12, vignette: .55, vigCol: '10,4,4', grain: .06 },
  ui: { bg: '#140c0a', head: '#2a1610', title: '#e8c070', shade: '14,8,6', font: 'Georgia,"Times New Roman",serif' },
  castFrame: { y: 640, s: 110, crop: [240, 280, 600, 1150] },
  castNote: 'flat devotional figures · red and gold · candlelit',
  placeNote: 'shrines under the moon, night crowds, temple yards, reading rooms',
};
function clPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a86a40', cl = o.cloth || '#d8402a', sash = o.sash || '#e8b040', neckY = y + .95 * s, hipY = neckY + 1.9 * s, footY = hipY + 2.0 * s;
  if (o.silhouette) { c.fillStyle = '#0a0606'; c.beginPath(); c.ellipse(x, y, .85 * s, 1.0 * s, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x - .9 * s, footY); c.quadraticCurveTo(x - 1.0 * s, neckY + .2 * s, x, neckY); c.quadraticCurveTo(x + 1.0 * s, neckY + .2 * s, x + .9 * s, footY); c.fill(); if (o.sickle) { c.beginPath(); c.arc(x + .9 * s, y - 1.6 * s, .6 * s, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = .14 * s; c.strokeStyle = '#0a0606'; c.stroke(); line(c, x + .6 * s, neckY + .6 * s, x + .6 * s, y - 1.4 * s, .14 * s, '#0a0606'); } return; }
  ell(c, x, footY + .05 * s, .9 * s, .14 * s, 'rgba(0,0,0,.35)');
  for (const d of [-1, 1]) { rr(c, x + d * .25 * s - .12 * s, footY - .3 * s, .24 * s, .32 * s, .08 * s, sk); }
  c.fillStyle = cl; c.beginPath(); c.moveTo(x - .6 * s, neckY + .1 * s); c.lineTo(x + .6 * s, neckY + .1 * s); c.lineTo(x + .8 * s, footY - .25 * s); c.lineTo(x - .8 * s, footY - .25 * s); c.closePath(); c.fill();
  rr(c, x - .8 * s, footY - .45 * s, 1.6 * s, .2 * s, 0, sash);
  line(c, x + .45 * s, neckY + .1 * s, x - .55 * s, hipY + .4 * s, .2 * s, sash);
  if (o.belt) rr(c, x - .62 * s, hipY - .1 * s, 1.24 * s, .14 * s, .04 * s, sash);
  const A = o.arms || [[-.1, -.05], [.1, .05]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .58 * s, sy = neckY + .25 * s, ex = sx + Math.sin(a1) * .95 * s, ey = sy + Math.cos(a1) * .95 * s, hx = ex + Math.sin(a2) * .85 * s, hy = ey + Math.cos(a2) * .85 * s; c.lineCap = 'round'; c.lineWidth = .24 * s; c.strokeStyle = sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); for (let k = 0; k < 2; k++) circ(c, ex + (hx - ex) * (.8 + k * .08), ey + (hy - ey) * (.8 + k * .08), .1 * s, sash); if (o.sickle && d > 0) { line(c, hx, hy + .1 * s, hx, hy - .35 * s, .1 * s, "#6a4a2a"); c.beginPath(); c.arc(hx + .42 * s, hy - .35 * s, .42 * s, Math.PI, Math.PI * 1.85); c.lineWidth = .12 * s; c.strokeStyle = "#e8c860"; c.stroke(); } if (o.hold && d > 0) o.hold(c, hx, hy); }
  rr(c, x - .18 * s, y + .6 * s, .36 * s, .45 * s, .08 * s, sk);
  if (o.veil) { c.fillStyle = o.veil; c.beginPath(); c.ellipse(x, y - .1 * s, 1.05 * s, 1.15 * s, 0, 0, TAU); c.fill(); }
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .82 * s, .98 * s, 0, 0, TAU); c.fill();
  c.fillStyle = o.hairCol || '#1a100a'; c.beginPath(); c.ellipse(x, y - .35 * s, .86 * s, .7 * s, 0, Math.PI, 0); c.quadraticCurveTo(x + .4 * s, y - .5 * s, x, y - .58 * s); c.quadraticCurveTo(x - .4 * s, y - .5 * s, x - .86 * s, y - .35 * s); c.fill();
  if (o.redcloth) { rr(c, x - .85 * s, y - .85 * s, 1.0 * s, .35 * s, .15 * s, '#c8302a'); }
  const open = o.open == null ? 1 : o.open;
  for (const d of [-1, 1]) { const ex = x + d * .3 * s, ey = y + .05 * s; if (open > .2) { ell(c, ex, ey, .14 * s, .1 * s, '#f6efe4'); circ(c, ex, ey, .06 * s, '#1a100a'); } else { c.beginPath(); c.arc(ex, ey - .03 * s, .12 * s, .25, Math.PI - .25); c.lineWidth = .04 * s; c.strokeStyle = '#1a100a'; c.stroke(); } line(c, ex - d * .1 * s, ey - .23 * s, ex + d * .15 * s, ey - .25 * s, .04 * s, '#1a100a'); }
  if (o.moustache) { c.fillStyle = '#1a100a'; c.beginPath(); c.moveTo(x - .35 * s, y + .5 * s); c.quadraticCurveTo(x, y + .32 * s, x + .35 * s, y + .5 * s); c.quadraticCurveTo(x, y + .42 * s, x - .35 * s, y + .5 * s); c.fill(); }
  if (o.talk) ell(c, x, y + .58 * s, .1 * s, .03 * s + .08 * s * o.talk, '#4a1410'); else { c.beginPath(); c.arc(x, y + .45 * s, .14 * s, Math.PI * .2, Math.PI * .8); c.lineWidth = .04 * s; c.strokeStyle = '#4a1a10'; c.stroke(); }
  if (o.mark) { rr(c, x - .04 * s, y - .5 * s, .08 * s, .2 * s, .04 * s, o.mark); }
}
STYLE.draw = (c, x, y, s, look, o) => clPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  oracle: { skin: '#a86a40', cloth: '#d8402a', sash: '#e8b040', sickle: 1, belt: 1, veil: '#f2ece0', mark: '#c0302a' },
  devotee: { skin: '#9a6040', cloth: '#d8402a', sash: '#e8b040', sickle: 1, redcloth: 1, moustache: 1 },
  elder: { skin: '#8a5a38', cloth: '#f2ece0', sash: '#c8a040', hairCol: '#d8d4cc', moustache: 1, mark: '#f2e0c0' },
  narrator: { skin: '#b07848', cloth: '#f2ece0', sash: '#d8a840', redcloth: 1 },
  crowd: { silhouette: 1, sickle: 1 },
};
// ---------- props & places ----------
function clMoonSky(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#0e1a2e'], [1, '#1a1a24']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 70; i++) circ(g, rnd(i) * W, rnd(i + 1) * 900, 1.5, 'rgba(255,255,240,.6)'); circ(g, 820, 260, 60, '#f2ecd0'); g.fillStyle = rg(g, 820, 260, 40, 300, [[0, 'rgba(240,230,190,.3)'], [1, 'rgba(240,230,190,0)']]); g.fillRect(0, 0, W, H); }
function clShrine(g, x = 540, y = 1250, s = 1) { poly(g, [x - 330 * s, y - 330 * s, x, y - 560 * s, x + 330 * s, y - 330 * s], '#8a5034'); for (let k = 0; k < 14; k++) line(g, x - 320 * s + k * 46 * s, y - 330 * s, x, y - 560 * s, 2, 'rgba(40,20,10,.3)'); line(g, x, y - 560 * s, x, y - 620 * s, 6, '#e8c060'); circ(g, x, y - 625 * s, 9 * s, '#f2d070'); rr(g, x - 280 * s, y - 330 * s, 560 * s, 330 * s, 0, '#2a4a6a'); for (let k = 0; k < 8; k++) line(g, x - 280 * s + k * 80 * s, y - 330 * s, x - 280 * s + k * 80 * s, y, 3, 'rgba(0,0,0,.25)'); rr(g, x - 40 * s, y - 160 * s, 80 * s, 160 * s, 4, '#2a1a10'); rr(g, x - 30 * s, y - 150 * s, 60 * s, 140 * s, 2, '#f2b040'); g.fillStyle = rg(g, x, y - 80 * s, 10, 180 * s, [[0, 'rgba(255,190,90,.5)'], [1, 'rgba(255,190,90,0)']]); g.fillRect(x - 300 * s, y - 300 * s, 600 * s, 400 * s); }
function clCandle(c, x, y, s = 1, t = 0) { rr(c, x - 10 * s, y - 70 * s, 20 * s, 70 * s, 3, '#f2ecd8'); const f = 1 + Math.sin(t * 9 + x) * .1; ell(c, x, y - 86 * s, 7 * s, 16 * s * f, '#ffc850'); ell(c, x, y - 82 * s, 3 * s, 8 * s, '#fff6d8'); c.fillStyle = rg(c, x, y - 85 * s, 2, 120 * s, [[0, 'rgba(255,200,110,.35)'], [1, 'rgba(255,200,110,0)']]); c.fillRect(x - 130 * s, y - 210 * s, 260 * s, 260 * s); }
function clNight(g) { clMoonSky(g); for (let i = 0; i < 5; i++) palm(g, 80 + i * 240, 1260, 380, '#0a0e14', (rnd(i) - .5) * .3); clShrine(g); g.fillStyle = '#16100c'; g.fillRect(0, 1250, W, 670); clCandle(g, 230, 1240, 1.3); clCandle(g, 850, 1240, 1.3); }
function clEmber(g) { g.fillStyle = rg(g, 540, 900, 60, 1200, [[0, '#7a2414'], [.6, '#3a1008'], [1, '#140604']]); g.fillRect(0, 0, W, H); g.fillStyle = '#100806'; g.fillRect(0, 1300, W, 620); }
function clDawn(g) { g.fillStyle = '#e88a2a'; g.fillRect(0, 0, W, H); for (let k = 0; k < 20; k++) { const a = k / 20 * TAU; g.fillStyle = k % 2 ? '#f2a83a' : '#e88a2a'; g.beginPath(); g.moveTo(540, 520); g.lineTo(540 + Math.cos(a) * 2000, 520 + Math.sin(a) * 2000); g.lineTo(540 + Math.cos(a + .16) * 2000, 520 + Math.sin(a + .16) * 2000); g.fill(); } circ(g, 540, 520, 120, '#fff0b0'); clShrine(g, 540, 1300, 1); g.fillStyle = '#7a3a1a'; g.fillRect(0, 1300, W, 620); }
function clStudy(g) { g.fillStyle = '#1a2230'; g.fillRect(0, 0, W, H); for (let r = 0; r < 5; r++) { rr(g, 60, 400 + r * 170, 420, 12, 0, '#4a3020'); for (let k = 0; k < 12; k++) rr(g, 70 + k * 34, 290 + r * 170, 26, 108, 3, ['#7a2a2a', '#2a5a6a', '#8a6a2a', '#3a4a3a'][(r + k) % 4]); } rr(g, 640, 360, 300, 380, 150, '#3a2a20'); g.fillStyle = '#1e3050'; g.beginPath(); g.arc(790, 520, 130, 0, TAU); g.fill(); circ(g, 790, 520, 46, '#f2ecd0'); g.fillStyle = '#2a1a12'; g.fillRect(0, 1400, W, 520); rr(g, 100, 1380, 880, 40, 6, '#5a3a22'); clCandle(g, 860, 1380, 1.4); }
function clSpirit(c, x, y, s, t = 0) { c.fillStyle = '#060404'; for (let k = 0; k < 12; k++) { const a = Math.PI * (1.08 + .84 * k / 11) + Math.sin(t * 1.5 + k) * .05; c.save(); c.translate(x, y - 120 * s); c.rotate(a + Math.PI / 2); rr(c, -14 * s, -420 * s, 28 * s, 420 * s, 14 * s, '#060404'); circ(c, 0, -420 * s, 22 * s, '#060404'); c.restore(); } c.beginPath(); c.ellipse(x, y + 200 * s, 230 * s, 420 * s, 0, 0, TAU); c.fill(); circ(c, x, y - 150 * s, 120 * s, '#060404'); for (const d of [-1, 1]) { circ(c, x + d * 40 * s, y - 165 * s, 13 * s, '#ff3a2a'); } poly(c, [x - 15 * s, y - 115 * s, x + 15 * s, y - 115 * s, x, y - 80 * s], '#ff3a2a'); }
function clYantra(c, x, y, s, glow = 1) { c.save(); c.globalAlpha = glow; c.strokeStyle = '#f2c860'; c.lineWidth = 3 * s; c.strokeRect(x - 280 * s, y - 280 * s, 560 * s, 560 * s); for (let r = 0; r < 3; r++) { c.beginPath(); c.arc(x, y, (240 - r * 30) * s, 0, TAU); c.stroke(); } for (const k of [0, 1]) { c.beginPath(); for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + k * Math.PI + i * TAU / 3; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * 180 * s, y + Math.sin(a) * 180 * s); } c.closePath(); c.stroke(); } circ(c, x, y, 8 * s, '#f2c860'); c.fillStyle = rg(c, x, y, 10, 400 * s, [[0, 'rgba(242,200,96,.3)'], [1, 'rgba(242,200,96,0)']]); c.fillRect(x - 400 * s, y - 400 * s, 800 * s, 800 * s); c.restore(); }
function clStamp(c, x, y, txt, rot = -.06, col = '#c0302a') { c.save(); c.translate(x, y); c.rotate(rot); c.font = `700 52px ${ML}`; const w = c.measureText(txt).width + 60; rr(c, -w / 2, -42, w, 84, 10, col); text(c, txt, 0, 2, 52, '#fff6e8', { weight: '700' }); c.restore(); }
STYLE.places = { night: ['Shrine at night', clNight, 0], ember: ['Ember dark', clEmber, 0], dawn: ['Dawn rays', clDawn, 0], study: ['Reading room', clStudy, 0], sky: ['Moon sky', clMoonSky, 0] };
STYLE.castList = [['oracle', 'Oracle', 'night', { arms: [[-.1, -.05], [-2.6, -2.9]] }], ['devotee', 'Devotee', 'night'], ['elder', 'Elder', 'study'], ['narrator', 'Narrator', 'study', { talk: .5 }], ['crowd', 'Night crowd', 'night']];
STYLE.cover = g => { clNight(g); for (let i = 0; i < 7; i++) clPerson(g, 90 + i * 150, 1360 + (i % 2) * 40, 46, F(STYLE.cast.crowd, {})); clPerson(g, 540, 820, 100, F(STYLE.cast.oracle, { arms: [[-.1, -.05], [2.6, 2.9]] })); clStamp(g, 540, 560, 'ഭരണി'); };
