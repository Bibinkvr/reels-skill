// style.js – KERALA FLAT: clean flat vector. Round faces with big bright eyes, warm brown skin, red-earth paths,
// mango trees, sunset palms, comic-burst Malayalam exclamations, hands-and-objects close-ups. Our own characters.
'use strict';
const STYLE = {
  id: 'keralaflat', name: 'Kerala Flat Reels', tagline: 'clean flat vector · bright eyes · red earth & palms · comic bursts',
  caption: { y: 1300, size: 42, color: '#ffffff', mode: 'plain', shadow: 'rgba(0,0,0,.7)', weight: 600 },
  grade: { warm: .1, glow: .2, vignette: .3, grain: .03 },
  ui: { bg: '#3a1e14', head: '#6a2e1a', title: '#ffd27a', shade: '40,16,8' },
  castFrame: { y: 700, s: 130, crop: [220, 300, 640, 1150] },
  castNote: 'flat vector people · big bright eyes · one preset per character',
  placeNote: 'red-earth paths, tharavadu, mango trees, sunset palms',
};
const KF_SKIN = { brown: ['#8a5634', '#74462a'], deep: ['#6a4028', '#56321e'], light: ['#b07a52', '#966440'] };
// a flat vector person: x,y = between the eyes, s = head radius; full figure
function kfPerson(c, x, y, s, o = {}) {
  const [sk, skD] = KF_SKIN[o.skin || 'brown'], hair = o.hairCol || '#1a100a', h = o.height || 1, neckY = y + 1.0 * s, hipY = neckY + 1.6 * s * h, footY = hipY + 1.6 * s * h;
  const shirt = o.shirt || '#2f8a6a', low = o.low || '#2a3a6a';
  ell(c, x, footY + .05 * s, .8 * s, .12 * s, 'rgba(0,0,0,.2)');
  for (const d of [-1, 1]) { const st = o.run ? Math.sin(o.run + (d > 0 ? 0 : Math.PI)) * .35 * s : 0; rr(c, x + d * .25 * s - .12 * s + st, hipY, .24 * s, footY - hipY, .1 * s, sk); ell(c, x + d * .25 * s + st, footY, .2 * s, .09 * s, '#2a1e18'); }
  if (o.mundu) { c.fillStyle = o.mundu; c.beginPath(); c.moveTo(x - .55 * s, hipY - .2 * s); c.lineTo(x + .55 * s, hipY - .2 * s); c.lineTo(x + .65 * s, footY - .1 * s); c.lineTo(x - .65 * s, footY - .1 * s); c.fill(); if (o.kara) rr(c, x - .65 * s, footY - .3 * s, 1.3 * s, .12 * s, 0, o.kara); }
  else if (o.skirt) { c.fillStyle = low; c.beginPath(); c.moveTo(x - .45 * s, hipY - .2 * s); c.lineTo(x + .45 * s, hipY - .2 * s); c.lineTo(x + .7 * s, hipY + .9 * s); c.lineTo(x - .7 * s, hipY + .9 * s); c.fill(); }
  else rr(c, x - .45 * s, hipY - .25 * s, .9 * s, .75 * s, .1 * s, low);
  c.fillStyle = shirt; c.beginPath(); c.moveTo(x - .3 * s, neckY); c.lineTo(x - .6 * s, neckY + .15 * s); c.lineTo(x - .55 * s, hipY + .05 * s); c.lineTo(x + .55 * s, hipY + .05 * s); c.lineTo(x + .6 * s, neckY + .15 * s); c.lineTo(x + .3 * s, neckY); c.fill();
  if (o.settu) { line(c, x + .35 * s, neckY + .05 * s, x - .45 * s, hipY, .14 * s, o.settu); }
  if (o.stripes) for (let k = 1; k < 5; k++) line(c, x - .55 * s, neckY + k * .3 * s, x + .55 * s, neckY + k * .3 * s, .07 * s, o.stripes);
  if (o.bag) { line(c, x - .45 * s, neckY + .1 * s, x - .45 * s, hipY, .1 * s, o.bag); line(c, x + .45 * s, neckY + .1 * s, x + .45 * s, hipY, .1 * s, o.bag); }
  const A = o.arms || [[-.12, -.05], [.12, .05]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .55 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .8 * s, ey = sy + Math.cos(a1) * .8 * s, hx = ex + Math.sin(a2) * .7 * s, hy = ey + Math.cos(a2) * .7 * s; c.lineCap = 'round'; c.lineWidth = .22 * s; c.strokeStyle = sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.lineWidth = .28 * s; c.strokeStyle = o.sleeve || shirt; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.sin(a1) * .35 * s, sy + Math.cos(a1) * .35 * s); c.stroke(); circ(c, hx, hy, .14 * s, sk); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  rr(c, x - .15 * s, y + .7 * s, .3 * s, .4 * s, .05 * s, skD);
  if (o.hair === 'plaits' || o.hair === 'long' || o.hair === 'bun') circ(c, x, y - .15 * s, 1.05 * s, hair);
  if (o.hair === 'plaits') for (const d of [-1, 1]) for (let k = 0; k < 5; k++) circ(c, x + d * .95 * s, y + .4 * s + k * .28 * s, .16 * s, hair);
  if (o.hair === 'bun') circ(c, x, y - 1.05 * s, .34 * s, hair);
  for (const d of [-1, 1]) circ(c, x + d * .97 * s, y + .1 * s, .17 * s, sk);
  circ(c, x, y, 1.0 * s, sk);
  c.fillStyle = hair; c.beginPath();
  if (o.hair === 'curly') { for (let k = 0; k < 12; k++) { const a = Math.PI * (1.0 + k / 11); c.moveTo(x + Math.cos(a) * .9 * s + .2 * s, y - .2 * s + Math.sin(a) * .85 * s); c.arc(x + Math.cos(a) * .9 * s, y - .2 * s + Math.sin(a) * .85 * s, .22 * s, 0, TAU); } }
  else if (o.hair === 'bald') { c.ellipse(x - .9 * s, y - .1 * s, .16 * s, .35 * s, 0, 0, TAU); c.ellipse(x + .9 * s, y - .1 * s, .16 * s, .35 * s, 0, 0, TAU); }
  else if (o.hair === 'plaits' || o.hair === 'long' || o.hair === 'bun') { c.ellipse(x, y - .3 * s, 1.04 * s, .8 * s, 0, Math.PI, 0); c.quadraticCurveTo(x + .5 * s, y - .5 * s, x, y - .6 * s); c.quadraticCurveTo(x - .5 * s, y - .5 * s, x - 1.04 * s, y - .3 * s); }
  else { c.ellipse(x, y - .3 * s, 1.05 * s, .82 * s, 0, Math.PI, 0); c.lineTo(x + 1.0 * s, y - .25 * s); c.quadraticCurveTo(x + .5 * s, y - .5 * s, x, y - .45 * s); c.quadraticCurveTo(x - .6 * s, y - .5 * s, x - 1.05 * s, y - .3 * s); }
  c.fill(); if (o.hairCol && o.hair === 'bald') { }
  if (o.beard) { c.fillStyle = o.beard; c.beginPath(); c.ellipse(x, y + .6 * s, .75 * s, .45 * s, 0, 0, Math.PI); c.fill(); }
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0, lx = (o.lookX || 0) * .06 * s;
  for (const d of [-1, 1]) { const ex = x + d * .36 * s, ey = y + .02 * s; if (open > .2) { ell(c, ex, ey, .19 * s, .21 * s * open, '#fbf7f0'); circ(c, ex + lx, ey + .02 * s, .12 * s * Math.min(1, open + .2), '#2a1608'); circ(c, ex + lx + .04 * s, ey - .03 * s, .04 * s, '#fff'); } else { c.beginPath(); c.arc(ex, ey, .15 * s, .2, Math.PI - .2); c.lineWidth = .05 * s; c.strokeStyle = '#1a0e08'; c.stroke(); } line(c, ex - d * .15 * s, ey - .33 * s - (o.worry ? .05 * s : 0) + (o.angry ? .07 * s : 0), ex + d * .18 * s, ey - .3 * s, .055 * s, o.browCol || hair); }
  if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * .36 * s, y + .02 * s, .25 * s, 0, TAU); c.lineWidth = .04 * s; c.strokeStyle = '#2a2018'; c.stroke(); }
  ell(c, x, y + .32 * s, .08 * s, .06 * s, skD);
  if (o.talk || o.shout) { c.fillStyle = '#4a1410'; c.beginPath(); c.ellipse(x, y + .6 * s, .18 * s, .06 * s + .16 * s * (o.shout ? 1 : o.talk), 0, 0, TAU); c.fill(); ell(c, x, y + .66 * s + .05 * s * (o.shout ? 1 : o.talk), .1 * s, .05 * s, '#d0605a'); }
  else { c.beginPath(); c.arc(x, y + .45 * s + (sm < 0 ? .2 * s : 0), .18 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .2, sm < 0 ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .05 * s; c.strokeStyle = '#4a1a10'; c.stroke(); }
  if (o.bindi) circ(c, x, y - .32 * s, .05 * s, o.bindi); if (o.earring) for (const d of [-1, 1]) circ(c, x + d * .97 * s, y + .3 * s, .07 * s, o.earring === true ? '#e8b840' : o.earring);
  if (o.tear) ell(c, x + .36 * s, y + .28 * s + (o.tear % 1) * .3 * s, .05 * s, .08 * s, 'rgba(200,230,255,.9)');
}
STYLE.draw = (c, x, y, s, look, o) => kfPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  boy: { skin: 'brown', hair: 'short', shirt: '#2f8ac0', low: '#3a3a5a', bag: '#c0392b', stripes: '#f2f2f2' },
  girl: { skin: 'brown', hair: 'plaits', shirt: '#e86a8a', low: '#e86a8a', skirt: 1, earring: true },
  cousin: { skin: 'deep', hair: 'curly', shirt: '#f2b830', low: '#2a3a6a' },
  ammoomma: { skin: 'deep', hair: 'bun', hairCol: '#e8e4dc', browCol: '#d8d4cc', shirt: '#f2ece0', mundu: '#f2ece0', kara: '#2f8a5a', settu: '#f2ece0', earring: '#e8b840', height: 1.15 },
  amma: { skin: 'brown', hair: 'bun', shirt: '#7a3a8a', mundu: '#7a3a8a', bindi: '#c0392b', earring: true, height: 1.25 },
  achan: { skin: 'deep', hair: 'short', beard: '#2a1e18', shirt: '#4a7a4a', mundu: '#f2ece0', specs: 1, height: 1.3 },
};
// ---------- places ----------
function kfSunset(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#3a2a5a'], [.5, '#c86a6a'], [1, '#f2a860']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) palm(g, i * 170 - 30, 1500, 400 + rnd(i) * 300, '#2a1a2a', (rnd(i + 1) - .5) * .3); g.fillStyle = '#3a2a3a'; g.fillRect(0, 1500, W, 420); }
function kfPath(g) { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, '#f2c070'], [1, '#f8e0a0']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) palm(g, i * 200 - 20, 1100, 420 + rnd(i) * 250, '#3a5a2a', (rnd(i) - .5) * .3); g.fillStyle = '#6a8a3a'; g.fillRect(0, 1100, W, H - 1100); g.fillStyle = '#b8582a'; g.beginPath(); g.moveTo(470, 1100); g.lineTo(610, 1100); g.lineTo(980, H); g.lineTo(100, H); g.fill(); }
function kfTharavadu(g) { kfPath(g); rr(g, 120, 820, 840, 300, 0, '#f2e6cc'); poly(g, [60, 840, 540, 640, 1020, 840], '#c0502a'); for (let k = 0; k < 9; k++) line(g, 80 + k * 105, 840, 540, 640, 3, 'rgba(80,20,10,.25)'); rr(g, 480, 930, 120, 190, 4, '#6a3a20'); for (const wx of [220, 760]) { rr(g, wx, 920, 120, 110, 4, '#4a3020'); for (let k = 0; k < 4; k++) line(g, wx + 20 + k * 27, 920, wx + 20 + k * 27, 1030, 6, '#2a1a10'); } rr(g, 100, 1120, 880, 30, 0, '#a8402a'); }
function kfMango(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#f8c870'], [1, '#e89a48']]); g.fillRect(0, 0, W, H); g.fillStyle = '#6a3a1e'; g.beginPath(); g.moveTo(500, 1500); g.quadraticCurveTo(520, 1000, 470, 800); g.lineTo(600, 800); g.quadraticCurveTo(560, 1000, 600, 1500); g.fill(); for (let i = 0; i < 9; i++) circ(g, 540 + (rnd(i) - .5) * 600, 650 + (rnd(i + 2) - .5) * 300, 180 + rnd(i + 4) * 60, i % 2 ? '#2f7a3a' : '#3a8a42'); for (let i = 0; i < 10; i++) ell(g, 540 + (rnd(i + 9) - .5) * 600, 700 + (rnd(i + 3) - .5) * 300, 20, 28, '#a8c03a'); g.fillStyle = '#b8582a'; g.fillRect(0, 1500, W, 420); }
function kfRoom(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#5a3a28'], [1, '#2e1e14']]); g.fillRect(0, 0, W, H); rr(g, 60, 500, 280, 500, 4, '#2a1e30'); g.fillStyle = lg(g, 0, 500, 0, 1000, [[0, '#4a3a6a'], [1, '#c86a5a']]); g.fillRect(70, 510, 260, 480); palm(g, 200, 990, 300, '#1a1420', -.1); for (let k = 0; k < 4; k++) rr(g, 760 + k * 40, 480, 22, 260, 4, '#d8a040'); g.fillStyle = '#3a2418'; g.fillRect(0, 1400, W, 520); }
function kfBurst(c, x, y, s, word, col = '#f2c040', ink = '#c0392b') { c.save(); c.translate(x, y); c.beginPath(); for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r = (k % 2 ? 140 : 210) * s; c.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r); } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 8 * s; c.strokeStyle = '#ffffff'; c.stroke(); text(c, word, 0, 6 * s, 110 * s, ink, { weight: '800' }); c.restore(); }
function kfRays(g) { g.fillStyle = '#f2a830'; g.fillRect(0, 0, W, H); for (let k = 0; k < 18; k++) { const a = k / 18 * TAU; g.fillStyle = k % 2 ? '#f8c050' : '#f2a830'; g.beginPath(); g.moveTo(540, 700); g.lineTo(540 + Math.cos(a) * 2000, 700 + Math.sin(a) * 2000); g.lineTo(540 + Math.cos(a + .17) * 2000, 700 + Math.sin(a + .17) * 2000); g.fill(); } }
STYLE.places = { path: ['Red-earth path', kfPath, 0], tharavadu: ['Tharavadu', kfTharavadu, 0], mango: ['Mango tree', kfMango, 0], sunset: ['Sunset palms', kfSunset, 0], room: ['Old room', kfRoom, 0], rays: ['Comic burst', kfRays, 0] };
STYLE.castList = [['boy', 'Boy', 'path', { smile: .7 }], ['girl', 'Girl', 'path', { smile: .8 }], ['cousin', 'Cousin', 'mango', { shout: 1 }], ['ammoomma', 'Ammoomma', 'room', { smile: .5 }], ['amma', 'Amma', 'tharavadu', { smile: .4 }], ['achan', 'Achan', 'sunset', { smile: .5 }]];
STYLE.cover = g => { kfTharavadu(g); kfBurst(g, 540, 560, .8, 'അവധി!'); [['girl', 300, 1180, 85], ['boy', 520, 1200, 90], ['cousin', 760, 1190, 88]].forEach(([k, x, y, s], i) => kfPerson(g, x, y, s, F(STYLE.cast[k], { smile: 1, run: i * 1.3 + .5, arms: [[-2.4, -2.8], [2.4, 2.8]] }))); };
