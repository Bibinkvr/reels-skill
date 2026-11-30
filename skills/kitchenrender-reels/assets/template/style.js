// style.js – KITCHEN RENDER: glossy, soft-lit 3D-style food renders for recipes and food facts. Close-ups on a dark
// wooden counter, steam, a pair of hands only (no faces), copper and steel vessels, spice bowls, small clean white
// captions, a big serif title card. Our own drawings of generic Kerala dishes.
'use strict';
const STYLE = {
  id: 'kitchenrender', name: 'Kitchen Render Reels', tagline: 'glossy food renders · hands only · steam · clean recipe cards',
  caption: { y: 1620, size: 38, color: '#ffffff', hi: '#ffc860', mode: 'plain', shadow: 'rgba(0,0,0,.85)', weight: 700, maxW: 860 },
  grade: { warm: .14, glow: .14, vignette: .5, vigCol: '14,8,4', grain: .03 },
  ui: { bg: '#1a120c', head: '#2e2016', title: '#ffc860', shade: '20,12,8' },
  castFrame: { y: 760, s: 120, crop: [140, 380, 800, 1000] },
  castNote: 'no faces: hands, vessels and dishes are the cast',
  placeNote: 'dark wood counters, stove tops, banana leaf, plating board',
};
// glossy helper: a shaded ellipse with a highlight
function krGloss(c, x, y, rx, ry, base, dark) { c.fillStyle = rg(c, x - rx * .3, y - ry * .4, rx * .1, Math.max(rx, ry) * 1.2, [[0, base], [1, dark]]); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x - rx * .35, y - ry * .45, rx * .25, ry * .12, -.2, 0, TAU); c.fill(); }
// a hand from the bottom or side of frame; x,y = finger-tip area, s = scale, ang = direction the arm comes from
function krHand(c, x, y, s, o = {}) { const sk = o.skin || '#b07a50', ang = o.ang == null ? Math.PI / 2 : o.ang; c.save(); c.translate(x, y); c.rotate(ang - Math.PI / 2); c.fillStyle = lg(c, -60 * s, 0, 60 * s, 0, [[0, '#8a5a38'], [.5, sk], [1, '#8a5a38']]); rr(c, -55 * s, 60 * s, 110 * s, 700 * s, 50 * s, sk); if (o.sleeve) rr(c, -70 * s, 260 * s, 140 * s, 600 * s, 30 * s, o.sleeve); c.fillStyle = sk; c.beginPath(); c.ellipse(0, 40 * s, 70 * s, 80 * s, 0, 0, TAU); c.fill(); for (let k = 0; k < 4; k++) { rr(c, -58 * s + k * 30 * s, -60 * s + Math.abs(k - 1.5) * 10 * s, 26 * s, 90 * s, 13 * s, sk); circ(c, -45 * s + k * 30 * s, -52 * s + Math.abs(k - 1.5) * 10 * s, 8 * s, 'rgba(255,230,210,.5)'); } rr(c, 50 * s, -10 * s, 26 * s, 70 * s, 13 * s, sk); if (o.spoon) { line(c, -10 * s, -20 * s, -10 * s, -330 * s, 16 * s, '#8a5a30'); ell(c, -10 * s, -380 * s, 46 * s, 66 * s, '#9a6a38'); ell(c, -18 * s, -392 * s, 18 * s, 30 * s, 'rgba(255,230,190,.35)'); rr(c, -58 * s, -60 * s, 116 * s, 60 * s, 20 * s, sk); } if (o.hold) o.hold(c, 0, -40 * s, s); c.restore(); }
function krSteam(c, x, y, s, t) { for (let k = 0; k < 5; k++) { const p = (t * .4 + k / 5) % 1, sx = x + Math.sin(p * 6 + k) * 30 * s, sy = y - p * 400 * s; c.fillStyle = `rgba(255,255,255,${.18 * (1 - p)})`; c.beginPath(); c.ellipse(sx, sy, (40 + p * 60) * s, (30 + p * 40) * s, 0, 0, TAU); c.fill(); } }
// dishes: kind = 'curry' | 'rice' | 'appam' | 'payasam' | 'spice'
function krDish(c, x, y, s, kind = 'curry', o = {}) {
  ell(c, x, y + 70 * s, 300 * s, 60 * s, 'rgba(0,0,0,.35)');
  if (kind === 'appam') { krGloss(c, x, y, 280 * s, 120 * s, '#f6ead0', '#c89a60'); krGloss(c, x, y - 4 * s, 150 * s, 62 * s, '#fff6e2', '#e8d0a0'); for (let i = 0; i < 40; i++) circ(c, x + (rnd(i) - .5) * 460 * s, y + (rnd(i + 1) - .5) * 180 * s, 3 * s, 'rgba(160,110,60,.35)'); return; }
  const rim = kind === 'spice' ? '#c8a070' : (o.vessel || '#c87a3a'); // copper default
  krGloss(c, x, y, 260 * s, 90 * s, rim, '#5a2e14');
  const fill = { curry: ['#e8902a', '#a8401a'], rice: ['#fbf6ec', '#d8ccb8'], payasam: ['#f2dcb0', '#c8a070'], spice: ['#c8301a', '#7a1a10'] }[kind] || ['#e8902a', '#a8401a'];
  krGloss(c, x, y - 8 * s, 220 * s, 70 * s, fill[0], fill[1]);
  if (kind === 'curry') for (let i = 0; i < 14; i++) krGloss(c, x + (rnd(i) - .5) * 300 * s, y - 8 * s + (rnd(i + 2) - .5) * 80 * s, 22 * s, 14 * s, i % 3 ? '#f2c060' : '#4a8a3a', '#7a4a1a');
  if (kind === 'rice') for (let i = 0; i < 80; i++) ell(c, x + (rnd(i) - .5) * 380 * s, y - 8 * s + (rnd(i + 2) - .5) * 100 * s, 7 * s, 3 * s, 'rgba(200,180,150,.6)');
  if (kind === 'payasam') for (let i = 0; i < 10; i++) krGloss(c, x + (rnd(i) - .5) * 300 * s, y - 8 * s + (rnd(i + 2) - .5) * 70 * s, 14 * s, 9 * s, '#c88a3a', '#7a4a1a');
  if (o.steam != null) krSteam(c, x, y - 40 * s, s, o.steam);
}
function krTitle(c, title, kicker, y = 760) { c.save(); c.fillStyle = 'rgba(14,8,4,.55)'; c.fillRect(0, y - 170, W, 340); text(c, kicker || '', 540, y - 90, 30, '#ffc860', { font: 'Helvetica,Arial', weight: '600' }); text(c, title, 540, y + 20, 96, '#fff6e6', { font: 'Georgia,serif', weight: 'italic 600' }); line(c, 400, y + 100, 680, y + 100, 3, '#ffc860'); c.restore(); }
function krStep(c, n, txt, x = 140, y = 300) { circ(c, x, y, 46, '#ffc860'); text(c, String(n), x, y + 4, 52, '#1a120c', { font: 'Georgia,serif', weight: '800' }); text(c, txt, x + 80, y + 2, 40, '#ffffff', { align: 'left', weight: '700' }); }
STYLE.draw = (c, x, y, s, look, o) => { const L = F(look, o); if (L.hand) krHand(c, x, y + 240, s / 110, L); else krDish(c, x, y + 120, s / 130, L.kind, L); };
STYLE.cast = {
  curry: { kind: 'curry', steam: .3 },
  rice: { kind: 'rice', vessel: '#b8bcc0', steam: .5 },
  appam: { kind: 'appam' },
  payasam: { kind: 'payasam', vessel: '#b8bcc0', steam: .7 },
  hands: { hand: 1, sleeve: '#c8402a', spoon: 1 },
};
// ---------- places ----------
function krWood(g, top = '#3a2416', bot = '#1a0e08') { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#0e0806'], [.45, top], [1, bot]]); g.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { const y = 900 + i * 18; g.strokeStyle = `rgba(${rnd(i) > .5 ? '90,60,40' : '20,10,4'},.25)`; g.lineWidth = 2 + rnd(i + 1) * 4; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 60) g.lineTo(x, y + Math.sin(x / 140 + i) * 6); g.stroke(); } g.fillStyle = rg(g, 540, 700, 50, 900, [[0, 'rgba(255,200,130,.25)'], [1, 'rgba(255,200,130,0)']]); g.fillRect(0, 0, W, H); }
function krCounter(g) { krWood(g); }
function krStove(g) { krWood(g, '#2a2a2c', '#121214'); for (const x of [300, 780]) { c2(g, x); } function c2(q, x) { q.beginPath(); q.ellipse(x, 1200, 200, 70, 0, 0, TAU); q.lineWidth = 14; q.strokeStyle = '#3a3a3c'; q.stroke(); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; ell(q, x + Math.cos(a) * 120, 1200 + Math.sin(a) * 42, 10, 16, 'rgba(90,150,255,.8)'); } } }
function krLeaf(g) { krWood(g); g.save(); g.translate(540, 1100); g.rotate(-.1); g.fillStyle = lg(g, -500, 0, 500, 0, [[0, '#2a6a2a'], [.5, '#4a9a3a'], [1, '#2a6a2a']]); g.beginPath(); g.ellipse(0, 0, 520, 260, 0, 0, TAU); g.fill(); line(g, -520, 0, 520, 0, 6, '#8ac060'); for (let k = -6; k <= 6; k++) line(g, k * 70, 0, k * 70 + 60, -220 * Math.cos(k / 8), 2, 'rgba(160,210,120,.4)'); g.restore(); }
function krBoard(g) { krWood(g); rr(g, 140, 960, 800, 520, 40, '#c8945a'); for (let i = 0; i < 18; i++) line(g, 160, 990 + i * 26, 920, 990 + i * 26 + Math.sin(i) * 4, 2, 'rgba(120,70,30,.25)'); }
STYLE.places = { counter: ['Dark wood counter', krCounter, 0], stove: ['Stove top', krStove, 0], leaf: ['Banana leaf', krLeaf, 0], board: ['Plating board', krBoard, 0] };
STYLE.castList = [['curry', 'Curry', 'counter'], ['rice', 'Rice pot', 'stove'], ['appam', 'Appam', 'board'], ['payasam', 'Payasam', 'counter'], ['hands', 'The hands', 'board']];
STYLE.cover = g => { krCounter(g); krTitle(g, 'മീൻ കറി', 'ഒരു നാടൻ റെസിപ്പി', 720); krDish(g, 540, 1300, 1.4, 'curry', { steam: .4 }); krHand(g, 760, 1050, 1, { ang: -.45, sleeve: '#c8402a', spoon: 1 }); };
