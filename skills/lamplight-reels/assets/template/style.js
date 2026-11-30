// style.js – LAMPLIGHT: a soft 3D-render look made with gradients. Smooth shaded figures lit by warm oil lamps,
// calm faces, white kasavu clothes, brass and wood interiors, night blues for the city. Our own characters.
'use strict';
const STYLE = {
  id: 'lamplight', name: 'Lamplight Reels', tagline: 'soft 3D look · oil-lamp glow · calm faces · gentle captions',
  caption: { y: 1300, size: 42, color: '#fff8ec', mode: 'plain', shadow: 'rgba(40,20,10,.85)', weight: 500 },
  grade: { warm: .18, glow: .35, vignette: .4, grain: .03 },
  ui: { bg: '#2a160c', head: '#4a2814', title: '#f4d49a', shade: '30,14,6' },
  castFrame: { y: 700, s: 150, crop: [190, 330, 700, 1150] },
  castNote: 'smooth shaded people · lit by lamps · one preset per character',
  placeNote: 'pooja rooms, verandas, city nights · glowing light',
};
const L3_SKIN = { warm: ['#c48a5e', '#8a5434', '#e0aa7c'], deep: ['#9a6440', '#62381e', '#b47a50'], fair: ['#d6a07a', '#a06c48', '#ecc09a'] };
function l3Ball(c, x, y, rx, ry, [base, dark, light], lx = -.35, ly = -.45) { c.fillStyle = rg(c, x + lx * rx, y + ly * ry, rx * .1, Math.max(rx, ry) * 1.25, [[0, light], [.55, base], [1, dark]]); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); }
function l3Tube(c, x1, y1, x2, y2, w, col) { const a = Math.atan2(y2 - y1, x2 - x1), l = Math.hypot(x2 - x1, y2 - y1); c.save(); c.translate(x1, y1); c.rotate(a); c.fillStyle = lg(c, 0, -w / 2, 0, w / 2, [[0, col[2]], [.45, col[0]], [1, col[1]]]); c.beginPath(); c.roundRect(-w / 2, -w / 2, l + w, w, w / 2); c.fill(); c.restore(); }
const shadeOf = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
const tri = hex => [hex, shadeOf(hex, .62), shadeOf(hex, 1.18)];
// a soft-3D person from the waist up: x,y = between the eyes, s = scale
function l3Person(c, x, y, s, o = {}) {
  const SKc = L3_SKIN[o.skin || 'warm'], hair = o.hairCol || '#22140c', cl = tri(o.cloth || '#f2ece0');
  const top = y + 1.25 * s;
  // body
  c.fillStyle = lg(c, x - 1.4 * s, 0, x + 1.4 * s, 0, [[0, cl[2]], [.5, cl[0]], [1, cl[1]]]); c.beginPath(); c.moveTo(x - .35 * s, top); c.quadraticCurveTo(x - 1.35 * s, top + .1 * s, x - 1.45 * s, top + 1.2 * s); c.lineTo(x - 1.55 * s, y + 8 * s); c.lineTo(x + 1.55 * s, y + 8 * s); c.lineTo(x + 1.45 * s, top + 1.2 * s); c.quadraticCurveTo(x + 1.35 * s, top + .1 * s, x + .35 * s, top); c.fill();
  if (o.border) { c.lineWidth = .14 * s; c.strokeStyle = o.border; c.beginPath(); c.moveTo(x + .3 * s, top + .05 * s); c.lineTo(x - 1.2 * s, top + 3.2 * s); c.stroke(); }
  if (o.blouse) { c.fillStyle = lg(c, x - 1 * s, 0, x + 1 * s, 0, [[0, shadeOf(o.blouse, 1.15)], [1, shadeOf(o.blouse, .7)]]); for (const d of [-1, 1]) { c.beginPath(); c.moveTo(x + d * .35 * s, top); c.quadraticCurveTo(x + d * 1.35 * s, top + .1 * s, x + d * 1.45 * s, top + 1.0 * s); c.lineTo(x + d * 1.0 * s, top + 1.0 * s); c.quadraticCurveTo(x + d * .8 * s, top + .4 * s, x + d * .35 * s, top + .25 * s); c.fill(); } }
  if (o.chain) { c.beginPath(); c.ellipse(x, top + .1 * s, .45 * s, .7 * s, 0, .2, Math.PI - .2); c.lineWidth = .04 * s; c.strokeStyle = '#e8c060'; c.stroke(); }
  if (o.buttons) for (let k = 0; k < 3; k++) circ(c, x, top + .6 * s + k * .45 * s, .05 * s, shadeOf(o.cloth || '#f2ece0', .7));
  // neck & head
  l3Tube(c, x, y + .6 * s, x, top + .2 * s, .5 * s, SKc);
  if (o.hair === 'bun' || o.hair === 'long' || o.hair === 'plait') l3Ball(c, x, y - .15 * s, .98 * s, 1.08 * s, [hair, '#0a0604', shadeOf(hair, 1.6)]);
  if (o.hair === 'bun') l3Ball(c, x + .1 * s, y - 1.12 * s, .42 * s, .36 * s, [hair, '#0a0604', shadeOf(hair, 1.6)]);
  if (o.hair === 'plait') for (let k = 0; k < 6; k++) l3Ball(c, x + .85 * s, y + .4 * s + k * .32 * s, .2 * s, .2 * s, [hair, '#0a0604', shadeOf(hair, 1.5)]);
  for (const d of [-1, 1]) l3Ball(c, x + d * .86 * s, y + .1 * s, .14 * s, .22 * s, SKc);
  l3Ball(c, x, y, .88 * s, 1.08 * s, SKc);
  // hair cap
  c.fillStyle = lg(c, x, y - 1.2 * s, x, y, [[0, shadeOf(hair, 1.7)], [.5, hair], [1, '#0a0604']]); c.beginPath();
  if (o.hair === 'short' || !o.hair) { c.ellipse(x, y - .35 * s, .95 * s, .82 * s, 0, Math.PI * .98, Math.PI * 2.02); c.quadraticCurveTo(x + .5 * s, y - .58 * s, x - .1 * s, y - .62 * s); c.quadraticCurveTo(x - .6 * s, y - .55 * s, x - .93 * s, y - .25 * s); }
  else if (o.hair === 'bald') { c.ellipse(x - .82 * s, y - .1 * s, .14 * s, .32 * s, 0, 0, TAU); c.ellipse(x + .82 * s, y - .1 * s, .14 * s, .32 * s, 0, 0, TAU); }
  else { c.ellipse(x, y - .32 * s, .92 * s, .84 * s, 0, Math.PI, 0); c.quadraticCurveTo(x + .5 * s, y - .58 * s, x, y - .7 * s); c.quadraticCurveTo(x - .5 * s, y - .58 * s, x - .92 * s, y - .32 * s); }
  c.fill(); if (o.hair && o.hair !== 'short' && o.hair !== 'bald') line(c, x, y - 1.15 * s, x, y - .72 * s, .03 * s, 'rgba(255,220,200,.25)');
  if (o.sandal) rr(c, x - .04 * s, y - .62 * s, .08 * s, .24 * s, .04 * s, '#f0e0c0');
  // face
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0;
  for (const d of [-1, 1]) { const ex = x + d * .33 * s, ey = y + .05 * s; if (open > .2) { ell(c, ex, ey, .13 * s, .1 * s * open, '#f6efe6'); circ(c, ex + (o.lookX || 0) * .04 * s, ey + .01 * s, .075 * s, '#2a1810'); circ(c, ex + .02 * s, ey - .02 * s, .02 * s, '#fff'); c.beginPath(); c.ellipse(ex, ey, .14 * s, .11 * s, 0, Math.PI * 1.05, Math.PI * 1.95); c.lineWidth = .03 * s; c.strokeStyle = '#2a1810'; c.stroke(); } else { c.beginPath(); c.arc(ex, ey - .04 * s, .12 * s, .25, Math.PI - .25); c.lineWidth = .03 * s; c.strokeStyle = '#3a2214'; c.stroke(); } line(c, ex - d * .12 * s, ey - .24 * s - (o.worry ? .05 * s : 0), ex + d * .15 * s, ey - .25 * s, .04 * s, hair); }
  if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.roundRect(x + d * .33 * s - .2 * s, y - .08 * s, .4 * s, .28 * s, .1 * s); c.lineWidth = .035 * s; c.strokeStyle = '#4a3a2a'; c.stroke(); }
  c.fillStyle = SKc[1]; c.globalAlpha = .45; c.beginPath(); c.ellipse(x + .05 * s, y + .4 * s, .08 * s, .14 * s, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
  if (o.talk) ell(c, x, y + .65 * s, .13 * s, .04 * s + .08 * s * o.talk, '#5a2418'); else { c.beginPath(); c.arc(x, y + .52 * s, .16 * s, Math.PI * (.2 - sm * .05), Math.PI * (.8 + sm * .05)); c.lineWidth = .035 * s; c.strokeStyle = '#7a3a2a'; c.stroke(); }
  if (o.bindi) circ(c, x, y - .3 * s, .05 * s, o.bindi); if (o.earring) for (const d of [-1, 1]) circ(c, x + d * .86 * s, y + .35 * s, .06 * s, '#e8c060');
  if (o.tear) ell(c, x + .34 * s, y + .3 * s + (o.tear % 1) * .3 * s, .04 * s, .06 * s, 'rgba(210,235,255,.9)');
  circ(c, x - .5 * s, y + .35 * s, .16 * s, 'rgba(230,110,90,.15)'); circ(c, x + .5 * s, y + .35 * s, .16 * s, 'rgba(230,110,90,.15)');
  // arms (o.arms 'down' | 'hold' | 'phone' | 'read')
  const arms = o.arms || 'down', skc = SKc;
  if (arms === 'phone') { l3Tube(c, x + 1.25 * s, top + .4 * s, x + 1.1 * s, top + 2.0 * s, .42 * s, o.sleeve ? tri(o.sleeve) : skc); l3Tube(c, x + 1.1 * s, top + 2.0 * s, x + .6 * s, y + .3 * s, .36 * s, skc); rr(c, x + .3 * s, y - .3 * s, .38 * s, .7 * s, .06 * s, '#1a1c22'); rr(c, x + .34 * s, y - .25 * s, .3 * s, .58 * s, .04 * s, '#4a6a9a'); }
  if (arms === 'hold' || arms === 'read') { for (const d of [-1, 1]) { l3Tube(c, x + d * 1.25 * s, top + .4 * s, x + d * 1.0 * s, top + 2.2 * s, .42 * s, o.sleeve ? tri(o.sleeve) : skc); l3Tube(c, x + d * 1.0 * s, top + 2.2 * s, x + d * .35 * s, top + 2.4 * s, .36 * s, skc); } if (arms === 'read') { rr(c, x - 1.0 * s, top + 1.8 * s, 2.0 * s, 1.1 * s, .04 * s, '#ece6d4'); for (let k = 0; k < 5; k++) rr(c, x - .85 * s, top + 1.95 * s + k * .18 * s, .7 * s, .06 * s, .02 * s, 'rgba(60,60,60,.3)'); } }
}
STYLE.draw = (c, x, y, s, look, o) => l3Person(c, x, y, s, F(look, o));
STYLE.cast = {
  grandma: { skin: 'warm', hair: 'bun', hairCol: '#e8e2d8', cloth: '#f4eee2', border: '#d8a840', bindi: '#c0392b', earring: 1, specs: 1, chain: 1 },
  mother: { skin: 'warm', hair: 'bun', cloth: '#f2ece0', border: '#d8a840', blouse: '#2f7a5a', bindi: '#c0392b', earring: 1 },
  girl: { skin: 'warm', hair: 'plait', cloth: '#c83040', blouse: '#2f8a5a', earring: 1, bindi: '#2a1a10' },
  woman: { skin: 'warm', hair: 'bun', cloth: '#2f4a9a', sleeve: '#2f4a9a', bindi: '#a02a2a', earring: 1 },
  grandpa: { skin: 'deep', hair: 'bald', hairCol: '#e8e4dc', cloth: '#f4f0e6', sandal: 1, specs: 1 },
  father: { skin: 'deep', hair: 'short', cloth: '#e8b84a', buttons: 1 },
  boy: { skin: 'warm', hair: 'short', cloth: '#3a6ab0' },
  techie: { skin: 'warm', hair: 'short', cloth: '#5a6a7a', buttons: 1, specs: 1 },
};
// ---------- places ----------
function l3Lamp(g, x, y, s, t = 0) { g.fillStyle = lg(g, x - 40 * s, 0, x + 40 * s, 0, [[0, '#7a5418'], [.4, '#f4d070'], [1, '#6a4410']]); ell(g, x, y, 90 * s, 22 * s, '#b48a30'); rr(g, x - 12 * s, y - 380 * s, 24 * s, 380 * s, 8 * s, g.fillStyle); ell(g, x, y - 380 * s, 70 * s, 16 * s, '#d8aa4a'); for (const d of [-1, 0, 1]) { const fx = x + d * 50 * s, fy = y - 395 * s; ell(g, fx, fy - 20 * s, 9 * s, 26 * s * (1 + Math.sin(t * 9 + d) * .08), '#ffd870'); ell(g, fx, fy - 14 * s, 4 * s, 12 * s, '#fff6d8'); } g.fillStyle = rg(g, x, y - 400 * s, 10, 500 * s, [[0, 'rgba(255,200,110,.45)'], [1, 'rgba(255,200,110,0)']]); g.fillRect(0, 0, W, H); }
function l3Pooja(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#e8d0a8'], [1, '#c8a070']]); g.fillRect(0, 0, W, H); rr(g, 140, 0, 60, 1100, 0, '#6a3a1a'); rr(g, 880, 0, 60, 1100, 0, '#6a3a1a'); rr(g, 360, 640, 360, 300, 6, '#7a4a22'); rr(g, 420, 380, 240, 260, 6, '#b88a40'); rr(g, 436, 396, 208, 228, 4, '#f4e8d0'); circ(g, 540, 500, 60, '#e8a060'); g.fillStyle = lg(g, 0, 1100, 0, H, [[0, '#a8402a'], [1, '#7a2a1a']]); g.fillRect(0, 1100, W, H - 1100); for (let k = 0; k < 8; k++) rr(g, 200 + k * 40, 1300, 20, 360, 6, k % 2 ? '#d8c090' : '#b89060'); l3Lamp(g, 240, 1150, 1.1); ell(g, 760, 1260, 160, 50, '#b8862a'); ell(g, 760, 1250, 140, 40, '#e8dcc0'); }
function l3Veranda(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#f0e2c8'], [1, '#d8c0a0']]); g.fillRect(0, 0, W, H); rr(g, 760, 200, 220, 280, 6, '#4a3424'); rr(g, 776, 216, 188, 248, 4, '#c8b090'); rr(g, 120, 260, 160, 200, 4, '#e8e0d0'); for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) rr(g, 136 + k * 18, 330 + r * 28, 12, 18, 2, 'rgba(120,80,60,.4)'); rr(g, 120, 260, 160, 50, 0, '#c0392b'); rr(g, 0, 0, 90, H, 0, '#5a3a22'); g.fillStyle = lg(g, 0, 1150, 0, H, [[0, '#b44a32'], [1, '#8a3424']]); g.fillRect(0, 1150, W, H - 1150); rr(g, 520, 900, 420, 40, 10, '#6a4428'); for (let k = 0; k < 6; k++) rr(g, 540 + k * 66, 940, 40, 360, 12, k % 2 ? '#f0e8d8' : '#c84a3a'); }
function l3Room(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#3a2418'], [1, '#22140c']]); g.fillRect(0, 0, W, H); rr(g, 600, 160, 380, 640, 6, '#4a3020'); rr(g, 620, 180, 340, 600, 4, '#2a1a10'); circ(g, 820, 120, 14, '#ffe0a0'); g.fillStyle = rg(g, 820, 160, 10, 500, [[0, 'rgba(255,210,140,.45)'], [1, 'rgba(255,210,140,0)']]); g.fillRect(0, 0, W, H); rr(g, 100, 1150, 880, 60, 8, '#e8e0d0'); rr(g, 100, 1210, 880, 700, 0, '#d0c6b4'); }
function l3City(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#0e1430'], [1, '#22284a']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { const bx = rnd(i) * W, bw = 60 + rnd(i + 1) * 100, bh = 400 + rnd(i + 2) * 700; g.fillStyle = '#161c38'; g.fillRect(bx, 1300 - bh, bw, bh); for (let k = 0; k < bh / 34; k++) for (let j = 0; j < bw / 22; j++) if (rnd(i * 50 + k * 7 + j) > .6) { g.fillStyle = 'rgba(255,220,150,.6)'; g.fillRect(bx + 6 + j * 22, 1300 - bh + 10 + k * 34, 9, 14); } } rr(g, 0, 1300, W, 620, 0, '#2a2a3a'); rr(g, 80, 1250, 920, 50, 8, '#5a5a6a'); circ(g, 200, 1100, 10, '#ffe0a0'); g.fillStyle = rg(g, 200, 1100, 10, 400, [[0, 'rgba(255,220,160,.35)'], [1, 'rgba(255,220,160,0)']]); g.fillRect(0, 0, W, H); }
function l3Lane(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#f2c890'], [1, '#e8a868']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) palm(g, i * 210 - 40, 1150, 420 + rnd(i) * 200, '#4a5a34', (rnd(i) - .5) * .3); rr(g, 120, 820, 460, 330, 0, '#f0e4cc'); poly(g, [80, 840, 350, 680, 620, 840], '#a84a2a'); rr(g, 300, 940, 100, 210, 0, '#6a4428'); g.fillStyle = '#c8945a'; g.fillRect(0, 1150, W, H - 1150); }
STYLE.places = { pooja: ['Pooja room', l3Pooja, 0], veranda: ['Veranda', l3Veranda, 0], room: ['Room at night', l3Room, 0], city: ['City night', l3City, 0], lane: ['Village home', l3Lane, 0] };
STYLE.castList = [['grandma', 'Ammoomma', 'veranda', { smile: .5 }], ['mother', 'Amma', 'pooja', { smile: .4 }], ['girl', 'Little girl', 'pooja', { smile: .7 }], ['woman', 'Young woman', 'city', { smile: .2, arms: 'phone' }], ['grandpa', 'Appooppan', 'veranda', { smile: .4, arms: 'read' }], ['father', 'Achan', 'lane', { smile: .3 }], ['boy', 'Boy', 'lane', { smile: .6 }], ['techie', 'Techie', 'room', { smile: .1 }]];
STYLE.cover = g => { l3Pooja(g); [["mother", 800, 740, 95, { smile: .3 }], ["grandma", 300, 820, 120, { smile: .5 }], ["girl", 640, 1000, 105, { smile: .8 }]].forEach(([k, x, y, s, o]) => l3Person(g, x, y, s, F(STYLE.cast[k], o))); };
// a plate of rice with letters traced in it (the Vidyarambham moment); `word` is Malayalam, `prog` 0..1 how much is written
function l3RicePlate(c, x, y, s, word, prog = 1) { ell(c, x, y, 330 * s, 300 * s, '#a87a2a'); c.fillStyle = rg(c, x - 60 * s, y - 60 * s, 20 * s, 320 * s, [[0, '#f4ead0'], [1, '#c8b08a']]); c.beginPath(); c.ellipse(x, y, 300 * s, 270 * s, 0, 0, TAU); c.fill(); for (let i = 0; i < 300; i++) ell(c, x + (rnd(i) - .5) * 540 * s, y + (rnd(i + 1) - .5) * 480 * s, 6 * s, 3 * s, 'rgba(255,255,240,.5)', rnd(i) * 3); c.save(); c.beginPath(); c.rect(x - 280 * s, y - 200 * s, 560 * s * prog, 400 * s); c.clip(); text(c, word, x, y, 150 * s, '#9a6a2a'); c.restore(); }
