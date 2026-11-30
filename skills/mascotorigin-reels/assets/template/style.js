// style.js – MASCOT ORIGIN: a cheerful talking product mascot (a bar of soap with a face, little arms and shoes) tells
// the history of where it came from. Cream, teal and night-blue palette, flat vector shapes with soft shading, era panels
// (an old factory, a steamship, a village bathing ghat, a modern shelf), year badges and sticker labels. Our own mascot.
'use strict';
const STYLE = {
  id: 'mascotorigin', name: 'Mascot Origin Reels', tagline: 'talking product mascot · era panels · year badges · history',
  caption: { y: 1560, size: 40, color: '#ffffff', hi: '#ffd24a', mode: 'pill', box: 'rgba(20,48,72,.92)', weight: 800, shadow: null, maxW: 820 },
  grade: { warm: .05, glow: .1, vignette: .25, vigCol: '10,30,40', grain: .04 },
  ui: { bg: '#143048', head: '#1e4a5e', title: '#ffd24a', shade: '16,40,56' },
  castFrame: { y: 760, s: 130, crop: [200, 300, 680, 1180] },
  castNote: 'one product mascot leads · old-time people appear in the history panels',
  placeNote: 'era panels: old factory, steamship, bathing ghat, shop shelf, studio',
};
// mascot: x,y = centre of the product body, s = size unit (body is ~2.6s wide, 1.8s tall)
function moMascot(c, x, y, s, o = {}) {
  const kind = o.kind || 'soap', col = o.col || '#f2ead8', ink = '#143048', t = o.t || 0, bob = Math.sin(t * 4) * .05 * s;
  y += bob; c.lineCap = 'round';
  // legs and shoes
  for (const d of [-1, 1]) { const st = o.walk ? Math.sin(o.walk + (d > 0 ? 0 : Math.PI)) * .25 * s : 0; line(c, x + d * .45 * s, y + .8 * s, x + d * .5 * s + st, y + 1.6 * s, .12 * s, ink); ell(c, x + d * .62 * s + st, y + 1.65 * s, .3 * s, .14 * s, o.shoe || '#e8603a'); }
  // arms
  const A = o.arms || [-.6, -.6]; // elevation of each arm in radians, + = raised
  for (const d of [-1, 1]) { const a = A[d > 0 ? 1 : 0], sx = x + d * 1.25 * s, sy = y, hx = sx + d * Math.cos(a) * .9 * s, hy = sy - Math.sin(a) * .9 * s; line(c, sx, sy, hx, hy, .12 * s, ink); circ(c, hx, hy, .17 * s, '#ffffff'); c.beginPath(); c.arc(hx, hy, .17 * s, 0, TAU); c.lineWidth = .05 * s; c.strokeStyle = ink; c.stroke(); }
  c.save(); c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = .3 * s; c.shadowOffsetY = .1 * s;
  if (kind === 'soap') { rr(c, x - 1.3 * s, y - .9 * s, 2.6 * s, 1.8 * s, .7 * s, col); }
  else if (kind === 'bottle') { rr(c, x - .9 * s, y - 1.3 * s, 1.8 * s, 2.4 * s, .5 * s, col); rr(c, x - .35 * s, y - 1.8 * s, .7 * s, .6 * s, .1 * s, '#2a8a8a'); }
  else { rr(c, x - 1.1 * s, y - 1.1 * s, 2.2 * s, 2.2 * s, .3 * s, col); }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x - .6 * s, y - .5 * s, .4 * s, .14 * s, -.3, 0, TAU); c.fill();
  
  if (o.label) { rr(c, x - .9 * s, y - .62 * s, 1.8 * s, .44 * s, .2 * s, '#2a8a8a'); text(c, o.label, x, y - .4 * s, .28 * s, '#ffffff', { font: 'Helvetica,Arial', weight: '800' }); }
  // face
  const m = o.mood || 'happy', ey = y + .05 * s, blink = o.blink ? .15 : 1;
  for (const d of [-1, 1]) { ell(c, x + d * .38 * s, ey, .16 * s, .2 * s * blink, ink); if (blink > .5) circ(c, x + d * .38 * s + .05 * s, ey - .07 * s, .05 * s, '#ffffff'); if (m === 'worried') line(c, x + d * .55 * s, ey - .38 * s, x + d * .22 * s, ey - .3 * s, .05 * s, ink); }
  for (const d of [-1, 1]) ell(c, x + d * .72 * s, y + .3 * s, .14 * s, .08 * s, 'rgba(232,96,58,.45)');
  if (m === 'talk' || o.talk) ell(c, x, y + .4 * s, .16 * s, .06 * s + .1 * s * (o.talk || .6), '#7a1e1a');
  else if (m === 'worried') { c.beginPath(); c.arc(x, y + .52 * s, .14 * s, Math.PI + .3, -.3); c.lineWidth = .05 * s; c.strokeStyle = ink; c.stroke(); }
  else { c.beginPath(); c.arc(x, y + .3 * s, .2 * s, .15 * Math.PI, .85 * Math.PI); c.lineWidth = .06 * s; c.strokeStyle = ink; c.stroke(); }
  if (o.bubbles) for (let k = 0; k < 6; k++) { const bx = x + (rnd(k) - .5) * 3 * s, by = y - 1.2 * s - ((t * .6 + rnd(k + 9)) % 1) * 1.6 * s; c.beginPath(); c.arc(bx, by, (.08 + rnd(k + 3) * .12) * s, 0, TAU); c.lineWidth = .03 * s; c.strokeStyle = 'rgba(255,255,255,.8)'; c.stroke(); }
}
// a flat old-time person for the history panels
function moPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a8703e', cl = o.cloth || '#efe6d4', neckY = y + .95 * s;
  rr(c, x - .95 * s, neckY, 1.9 * s, 3.2 * s, [.7 * s, .7 * s, .2 * s, .2 * s], cl);
  if (o.mundu) rr(c, x - .95 * s, neckY + 2 * s, 1.9 * s, 1.2 * s, 0, '#f6f2e8');
  rr(c, x - .2 * s, y + .6 * s, .4 * s, .5 * s, .1 * s, sk);
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .8 * s, .95 * s, 0, 0, TAU); c.fill();
  c.fillStyle = o.hairCol || '#1e1a18'; c.beginPath(); c.ellipse(x, y - .4 * s, .84 * s, .62 * s, 0, Math.PI, 0); c.fill();
  if (o.bun) circ(c, x + .5 * s, y - .8 * s, .3 * s, o.hairCol || '#1e1a18');
  if (o.hat) { rr(c, x - 1.0 * s, y - .72 * s, 2.0 * s, .14 * s, .05 * s, o.hat); rr(c, x - .6 * s, y - 1.3 * s, 1.2 * s, .62 * s, .1 * s, o.hat); }
  for (const d of [-1, 1]) circ(c, x + d * .3 * s, y + .05 * s, .08 * s, '#143048');
  if (o.moustache) { c.fillStyle = '#1e1a18'; c.beginPath(); c.ellipse(x, y + .42 * s, .26 * s, .06 * s, 0, 0, TAU); c.fill(); }
  c.beginPath(); c.arc(x, y + .42 * s, .15 * s, .2 * Math.PI, .8 * Math.PI); c.lineWidth = .045 * s; c.strokeStyle = '#4a2018'; c.stroke();
}
STYLE.draw = (c, x, y, s, look, o) => (look.kind ? moMascot : moPerson)(c, x, y, s, F(look, o));
STYLE.cast = {
  mascot: { kind: 'soap', col: '#f2ead8', label: 'SOAPY', mood: 'happy' },
  bottle: { kind: 'bottle', col: '#8ad0c8', label: 'OIL', mood: 'talk' },
  maker: { skin: '#e0b090', cloth: '#5a6a7a', hat: '#2a2a2a', moustache: 1 },
  villager: { skin: '#9a6440', cloth: '#efe6d4', mundu: 1 },
  amma: { skin: '#a8703e', cloth: '#c85a6a', bun: 1 },
};
// a year badge
function moYear(c, x, y, yr, s = 1) { c.save(); c.translate(x, y); c.rotate(-.06); circ(c, 0, 0, 90 * s, '#ffd24a'); c.beginPath(); c.arc(0, 0, 78 * s, 0, TAU); c.setLineDash([8 * s, 8 * s]); c.lineWidth = 4 * s; c.strokeStyle = '#143048'; c.stroke(); c.setLineDash([]); text(c, String(yr), 0, 4 * s, 52 * s, '#143048', { font: 'Georgia,serif', weight: '800' }); c.restore(); }
function moSticker(c, txt, x, y, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot || -.04); c.font = `800 ${o.size || 44}px ${ML}`; const w = c.measureText(txt).width + 60, h = (o.size || 44) * 1.7; rr(c, -w / 2 + 8, -h / 2 + 8, w, h, 16, '#143048'); rr(c, -w / 2, -h / 2, w, h, 16, o.col || '#ffffff'); text(c, txt, 0, 2, o.size || 44, o.ink || '#143048', { weight: '800' }); c.restore(); }
// ---------- era panels ----------
function moStudio(g) { g.fillStyle = rg(g, 540, 820, 100, 1200, [[0, '#2a8a8a'], [1, '#143048']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd(i) * W, rnd(i + 1) * H, 6 + rnd(i + 2) * 30, 0, TAU); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke(); } ell(g, 540, 1250, 380, 60, 'rgba(0,0,0,.25)'); }
function moFactory(g) { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, '#d8c8a8'], [1, '#f2ead8']]); g.fillRect(0, 0, W, H); for (const [x, h] of [[160, 520], [300, 600], [820, 560]]) { rr(g, x, 1000 - h, 60, h, 0, '#7a5a4a'); for (let k = 0; k < 4; k++) circ(g, x + 30 + k * 20, 1000 - h - 40 - k * 50, 40 + k * 14, 'rgba(120,110,100,.25)'); } rr(g, 80, 700, 920, 420, 0, '#a8604a'); for (let k = 0; k < 6; k++) poly(g, [80 + k * 153, 700, 80 + k * 153 + 76, 620, 80 + (k + 1) * 153, 700], '#8a4a3a'); for (let k = 0; k < 6; k++) rr(g, 120 + k * 150, 790, 80, 110, 4, '#f2d890'); rr(g, 460, 960, 160, 160, 0, '#4a2a20'); g.fillStyle = '#b8a888'; g.fillRect(0, 1120, W, 800); }
function moShip(g) { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, '#f2c890'], [1, '#f8e8c8']]); g.fillRect(0, 0, W, H); circ(g, 800, 640, 110, '#f8e0a0'); g.fillStyle = '#2a8a8a'; g.fillRect(0, 1060, W, 860); for (let k = 0; k < 14; k++) line(g, rnd(k) * W, 1100 + rnd(k + 1) * 600, rnd(k) * W + 80, 1100 + rnd(k + 1) * 600, 4, 'rgba(255,255,255,.3)'); poly(g, [160, 940, 920, 940, 840, 1080, 240, 1080], '#143048'); rr(g, 300, 840, 480, 100, 0, '#f2ead8'); for (let k = 0; k < 6; k++) circ(g, 350 + k * 76, 890, 16, '#2a8a8a'); for (const x of [420, 600]) { rr(g, x, 680, 60, 160, 0, '#c84a3a'); rr(g, x, 680, 60, 30, 0, '#143048'); } for (let k = 0; k < 5; k++) circ(g, 450 + k * 30, 640 - k * 40, 30 + k * 10, 'rgba(90,80,70,.25)'); }
function moGhat(g) { g.fillStyle = lg(g, 0, 0, 0, 1000, [[0, '#a8d8d0'], [1, '#e8f2e8']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) palm(g, i * 170 - 30, 960, 380 + rnd(i) * 160, '#2a7a5a', (rnd(i) - .5) * .3); for (let k = 0; k < 5; k++) rr(g, 0, 940 + k * 50, W, 50, 0, k % 2 ? '#c8b898' : '#b8a888'); g.fillStyle = '#4aa0a0'; g.fillRect(0, 1190, W, 730); for (let k = 0; k < 10; k++) line(g, rnd(k + 4) * W, 1240 + rnd(k) * 600, rnd(k + 4) * W + 90, 1240 + rnd(k) * 600, 4, 'rgba(255,255,255,.35)'); }
function moShelf(g) { g.fillStyle = '#f2ead8'; g.fillRect(0, 0, W, H); for (let r = 0; r < 4; r++) { const y = 380 + r * 300; rr(g, 60, y, 960, 24, 4, '#c89a5a'); for (let k = 0; k < 7; k++) { const cols = ['#2a8a8a', '#e8603a', '#ffd24a', '#8ad0c8', '#c85a6a']; rr(g, 90 + k * 132, y - 140 - (k % 2) * 30, 100, 140 + (k % 2) * 30, 14, cols[(k + r) % 5]); rr(g, 100 + k * 132, y - 90, 80, 30, 6, 'rgba(255,255,255,.7)'); } } g.fillStyle = 'rgba(20,48,72,.08)'; g.fillRect(0, 1300, W, 620); }
STYLE.places = { studio: ['Mascot studio', moStudio, 0], factory: ['Old factory', moFactory, 0], ship: ['Steamship era', moShip, 0], ghat: ['Bathing ghat', moGhat, 0], shelf: ['Shop shelf today', moShelf, 0] };
STYLE.castList = [['mascot', 'The mascot', 'studio'], ['bottle', 'Its friend', 'shelf'], ['maker', 'The maker', 'factory'], ['villager', 'Village buyer', 'ghat'], ['amma', 'Amma', 'ghat']];
STYLE.cover = g => { moStudio(g); moMascot(g, 540, 900, 150, F(STYLE.cast.mascot, { arms: [.9, .9], bubbles: 1, t: .3, talk: .7 })); moYear(g, 830, 560, 1894); moSticker(g, 'എവിടുന്ന് വന്നു?', 540, 1300, { col: '#ffd24a' }); };
