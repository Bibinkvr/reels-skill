// style.js – COMIC STRIP: bright Saturday-cartoon village life. Round-headed kids with dot-and-arc faces,
// bold flat colours with dark outlines, palms, tiled houses, fields; speech bubbles and comic shouts; brown caption boxes
// with gold speaker labels. Our own characters.
'use strict';
const STYLE = {
  id: 'comicstrip', name: 'Comic Strip Reels', tagline: 'bright cartoon village · speech bubbles · comic shouts · caption boxes',
  caption: { y: 1600, size: 40, color: '#fff6e8', hi: '#f8c040', mode: 'box', box: 'rgba(92,60,38,.92)', weight: 700, shadow: null, maxW: 820 },
  grade: { warm: .05, glow: .12, vignette: .18, grain: .02 },
  ui: { bg: '#5c3c26', head: '#7a4e30', title: '#f8c040', shade: '60,36,20' },
  castFrame: { y: 720, s: 120, crop: [230, 320, 620, 1100] },
  castNote: 'round cartoon kids · outlined · bold colours',
  placeNote: 'village roads, kitchens, cricket fields, dusk lanes',
};
const CS_OUT = '#3a2414';
function csPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a8693e', shirt = o.shirt || '#f2b830', low = o.low || '#2a3a8a', neckY = y + .95 * s, hipY = neckY + 1.25 * s * (o.height || 1), footY = hipY + 1.15 * s * (o.height || 1);
  const ow = .05 * s, outline = () => { c.lineWidth = ow; c.strokeStyle = CS_OUT; c.stroke(); };
  ell(c, x, footY + .06 * s, .85 * s, .13 * s, 'rgba(0,0,0,.18)');
  for (const d of [-1, 1]) { const st = o.run ? Math.sin(o.run + (d > 0 ? 0 : Math.PI)) * .35 * s : 0; c.beginPath(); c.roundRect(x + d * .25 * s - .12 * s + st, hipY, .24 * s, footY - hipY, .1 * s); c.fillStyle = sk; c.fill(); outline(); c.beginPath(); c.ellipse(x + d * .28 * s + st, footY, .2 * s, .1 * s, 0, 0, TAU); c.fillStyle = o.shoe || '#2a1e18'; c.fill(); }
  if (o.saree) { c.beginPath(); c.moveTo(x - .55 * s, neckY + .15 * s); c.lineTo(x + .55 * s, neckY + .15 * s); c.lineTo(x + .75 * s, footY); c.lineTo(x - .75 * s, footY); c.closePath(); c.fillStyle = o.saree; c.fill(); outline(); }
  else { c.beginPath(); c.roundRect(x - .48 * s, hipY - .25 * s, .96 * s, .6 * s, .12 * s); c.fillStyle = low; c.fill(); outline(); }
  c.beginPath(); c.roundRect(x - .55 * s, neckY, 1.1 * s, hipY - neckY + .05 * s, [.35 * s, .35 * s, .1 * s, .1 * s]); c.fillStyle = shirt; c.fill(); outline();
  if (o.stripes) for (let k = 1; k < 4; k++) line(c, x - .53 * s, neckY + k * .3 * s, x + .53 * s, neckY + k * .3 * s, .08 * s, o.stripes);
  if (o.border) line(c, x + .4 * s, neckY + .1 * s, x - .45 * s, hipY + .1 * s, .12 * s, o.border);
  const A = o.arms || [[-.18, -.05], [.18, .05]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .55 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .65 * s, ey = sy + Math.cos(a1) * .65 * s, hx = ex + Math.sin(a2) * .6 * s, hy = ey + Math.cos(a2) * .6 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .28 * s; c.strokeStyle = CS_OUT; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.lineWidth = .2 * s; c.strokeStyle = sk; c.stroke(); circ(c, hx, hy, .14 * s, sk); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  if (o.hair === 'bun' || o.hair === 'long') { c.beginPath(); c.arc(x, y - .1 * s, 1.04 * s, 0, TAU); c.fillStyle = o.hairCol || '#1e140e'; c.fill(); }
  if (o.hair === 'bun') { c.beginPath(); c.arc(x, y - 1.05 * s, .3 * s, 0, TAU); c.fillStyle = o.hairCol || '#1e140e'; c.fill(); outline(); }
  for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * .95 * s, y + .1 * s, .17 * s, 0, TAU); c.fillStyle = sk; c.fill(); outline(); }
  c.beginPath(); c.arc(x, y, .97 * s, 0, TAU); c.fillStyle = sk; c.fill(); outline();
  c.beginPath(); c.ellipse(x, y - .35 * s, .98 * s, .7 * s, 0, Math.PI * 1.02, Math.PI * 1.98); if (o.hair === 'bun' || o.hair === 'long') { c.quadraticCurveTo(x + .4 * s, y - .5 * s, x, y - .6 * s); c.quadraticCurveTo(x - .4 * s, y - .5 * s, x - .97 * s, y - .38 * s); } else { c.quadraticCurveTo(x + .6 * s, y - .45 * s, x + .1 * s, y - .5 * s); c.quadraticCurveTo(x - .5 * s, y - .55 * s, x - .97 * s, y - .38 * s); } c.closePath(); c.fillStyle = o.hairCol || '#1e140e'; c.fill();
  // face: big eyes with pupils and brows
  const open = o.open == null ? 1 : o.open, lx = (o.lookX || 0) * .06 * s, sm = o.smile == null ? .4 : o.smile;
  for (const d of [-1, 1]) { const ex = x + d * .33 * s, ey = y + .02 * s; if (open > .2) { c.beginPath(); c.ellipse(ex, ey, .19 * s, .22 * s * open, 0, 0, TAU); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = .03 * s; c.strokeStyle = CS_OUT; c.stroke(); circ(c, ex + lx, ey + .03 * s, .1 * s, '#1a0e08'); circ(c, ex + lx + .03 * s, ey, .03 * s, '#fff'); } else { c.beginPath(); c.arc(ex, ey, .14 * s, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = .05 * s; c.strokeStyle = CS_OUT; c.stroke(); } line(c, ex - d * .15 * s, ey - .32 * s + (o.angry ? .06 * s : 0), ex + d * .17 * s, ey - .33 * s - (o.worry ? .05 * s : 0), .06 * s, '#1e140e'); }
  if (o.shout || o.talk) { c.beginPath(); c.ellipse(x, y + .55 * s, .2 * s, .07 * s + .16 * s * (o.shout ? 1 : o.talk), 0, 0, TAU); c.fillStyle = '#5a1a12'; c.fill(); c.lineWidth = .03 * s; c.strokeStyle = CS_OUT; c.stroke(); }
  else { c.beginPath(); c.arc(x, y + .38 * s + (sm < 0 ? .25 * s : 0), .22 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .15, sm < 0 ? Math.PI * 1.8 : Math.PI * .85); c.lineWidth = .05 * s; c.strokeStyle = CS_OUT; c.stroke(); }
  if (o.bindi) circ(c, x, y - .32 * s, .06 * s, o.bindi); if (o.earring) for (const d of [-1, 1]) circ(c, x + d * .95 * s, y + .3 * s, .06 * s, '#f2c040');
}
STYLE.draw = (c, x, y, s, look, o) => csPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  appu: { skin: '#a8693e', shirt: '#f2b830', low: '#2a3a8a' },
  friend1: { skin: '#9a5e36', shirt: '#2fa0b0', low: '#2a3a8a' },
  friend2: { skin: '#b0703e', shirt: '#9a5ac8', low: '#3a3a3a' },
  friend3: { skin: '#8a5230', shirt: '#f2f2f2', stripes: '#2f6ab0', low: '#2a3a8a' },
  amma: { skin: '#a8693e', hair: 'bun', saree: '#2f8a8a', shirt: '#2f8a8a', border: '#f2c040', bindi: '#c0392b', earring: 1, height: 1.25 },
  appooppan: { skin: '#8a5230', hairCol: '#e8e4dc', shirt: '#f2ece0', low: '#f2ece0', height: 1.2 },
};
function csBubble(c, x, y, w, h, txt, tailX, tailY, size = 34) { c.save(); c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 26); c.moveTo(x - 30, y + h / 2 - 2); c.lineTo(tailX, tailY); c.lineTo(x + 10, y + h / 2 - 2); c.fillStyle = '#ffffff'; c.fill(); c.lineWidth = 5; c.strokeStyle = CS_OUT; c.stroke(); text(c, txt, x, y, size, '#1e140e', { weight: '700' }); c.restore(); }
function csShout(c, x, y, s, txt) { c.save(); c.translate(x, y); c.beginPath(); for (let k = 0; k < 20; k++) { const a = k / 20 * TAU, r = (k % 2 ? 110 : 170) * s; c.lineTo(Math.cos(a) * r * 1.35, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#e83a2a'; c.fill(); c.lineWidth = 6 * s; c.strokeStyle = '#ffffff'; c.stroke(); text(c, txt, 0, 4 * s, 64 * s, '#fff6c0', { weight: '800' }); c.restore(); }
// ---------- places ----------
function csSky(g, a = '#5aa8e8', b = '#a8d8f8') { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, a], [1, b]]); g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { const cx = rnd(i + 7) * W, cy = 150 + rnd(i) * 300; for (let k = 0; k < 3; k++) circ(g, cx + k * 40, cy - (k % 2) * 20, 40, '#ffffff'); } }
function csField(g) { csSky(g); for (let i = 0; i < 6; i++) palm(g, i * 200 + 20, 1050, 420 + rnd(i) * 200, '#2a7a3a', (rnd(i) - .5) * .3); for (let i = 0; i < 14; i++) circ(g, rnd(i + 3) * W, 1050 + rnd(i) * 30, 70 + rnd(i + 1) * 40, i % 2 ? '#3a9a3a' : '#2f8a34'); g.fillStyle = '#d8b878'; g.fillRect(0, 1080, W, H - 1080); for (let i = 0; i < 40; i++) ell(g, rnd(i) * W, 1150 + rnd(i + 1) * 700, 30, 8, 'rgba(150,110,50,.25)'); }
function csRoad(g) { csSky(g, '#f29a4a', '#f8d090'); circ(g, 760, 780, 90, '#ffe0a0'); for (let i = 0; i < 6; i++) palm(g, i * 200 + 20, 1000, 420 + rnd(i) * 200, '#2a6a3a', (rnd(i) - .5) * .3); rr(g, 520, 720, 460, 300, 0, '#f2e2c0'); poly(g, [480, 740, 750, 600, 1020, 740], '#c0502a'); rr(g, 700, 840, 110, 180, 50, '#6a3a20'); g.fillStyle = '#2f8a3a'; g.fillRect(0, 1000, W, 60); g.fillStyle = '#c8945a'; g.fillRect(0, 1060, W, H - 1060); }
function csKitchen(g) { g.fillStyle = '#f2c890'; g.fillRect(0, 0, W, H); rr(g, 640, 380, 300, 340, 6, '#7a4a2a'); rr(g, 656, 396, 268, 308, 4, '#f8b860'); palm(g, 790, 700, 200, '#3a6a3a', 0); for (let k = 0; k < 4; k++) { line(g, 140 + k * 70, 120, 140 + k * 70, 220, 3, '#5a3a2a'); circ(g, 140 + k * 70, 230, 14, '#8a8a8a'); } rr(g, 100, 320, 380, 20, 4, '#7a4a2a'); for (let k = 0; k < 4; k++) rr(g, 120 + k * 90, 260, 60, 60, 8, ['#c0392b', '#2f8a3a', '#e8a020', '#5a5a5a'][k]); g.fillStyle = '#a8703e'; g.fillRect(0, 1200, W, 720); rr(g, 80, 1050, 520, 160, 8, '#6a4228'); }
function csDusk(g) { csSky(g, '#3a3a6a', '#c86a6a'); for (let i = 0; i < 6; i++) palm(g, i * 200 + 20, 1050, 420 + rnd(i) * 200, '#1e2a2a', (rnd(i) - .5) * .3); for (let k = 0; k < 5; k++) { rr(g, k * 230 + 30, 900, 180, 150, 0, '#4a3a4a'); poly(g, [k * 230 + 10, 910, k * 230 + 120, 840, k * 230 + 230, 910], '#3a2a3a'); rr(g, k * 230 + 90, 960, 40, 40, 4, '#f8d070'); } g.fillStyle = '#5a4a5a'; g.fillRect(0, 1050, W, H - 1050); }
STYLE.places = { field: ['Cricket field', csField, 0], road: ['Village road', csRoad, 0], kitchen: ['Kitchen', csKitchen, 0], dusk: ['Dusk lane', csDusk, 0] };
STYLE.castList = [['appu', 'Appu', 'field', { smile: .8 }], ['friend1', 'Friend', 'field', { smile: .6 }], ['friend2', 'Friend', 'field', { shout: 1 }], ['friend3', 'Friend', 'field', { smile: .6 }], ['amma', 'Amma', 'kitchen', { talk: .5 }], ['appooppan', 'Appooppan', 'road', { smile: .6 }]];
STYLE.cover = g => { csField(g); [['friend1', 240], ['friend2', 420], ['appu', 600], ['friend3', 800]].forEach(([k, x], i) => csPerson(g, x, 1220 + (i % 2) * 20, 70, F(STYLE.cast[k], { smile: .8, shout: i === 1 ? 1 : 0, arms: i === 2 ? [[-.2, -.1], [-2.6, -2.2]] : null }))); csShout(g, 540, 640, .9, 'ഔട്ട്!'); csBubble(g, 300, 880, 360, 120, 'ഒരു ഓവർ കൂടി!', 300, 1060, 36); };
