// style.js – STICKER STORY: retro paper-textured cartoon for "the story behind" things. A moustached shopkeeper with a
// shoulder towel behind a wooden counter, talking objects with little faces (a glass of shake, a blender), a sage-green
// tiled wall with shelves of jars, sticker-label captions with offset shadows, old maps and dates. Our own characters.
'use strict';
const STYLE = {
  id: 'stickerstory', name: 'Sticker Story Reels', tagline: 'retro paper cartoon · talking objects · sticker labels · origin stories',
  caption: { y: 1600, size: 34, color: '#2a1e14', mode: 'box', box: 'rgba(250,244,228,.98)', border: '#2a1e14', weight: 700, shadow: null, maxW: 800 },
  grade: { warm: .06, glow: .08, vignette: .2, vigCol: '40,30,20', grain: .1 },
  ui: { bg: '#2a3a30', head: '#3a4e40', title: '#f2b830', shade: '30,40,32' },
  castFrame: { y: 700, s: 130, crop: [220, 320, 640, 1100] },
  castNote: 'paper-textured cartoon people and talking objects',
  placeNote: 'juice-shop counters, old maps, cricket grounds, story cards',
};
const SS_INK = '#2a1e14';
function stOutline(c, w) { c.lineWidth = w; c.strokeStyle = SS_INK; c.stroke(); }
function stPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#8a5232', cl = o.cloth || '#efe6d4', neckY = y + 1.0 * s, hipY = neckY + 1.9 * s;
  // body behind a counter usually; draw down to hipY + 2s
  c.beginPath(); c.moveTo(x - .4 * s, neckY); c.quadraticCurveTo(x - 1.5 * s, neckY + .1 * s, x - 1.6 * s, neckY + 1.4 * s); c.lineTo(x - 1.6 * s, hipY + 2 * s); c.lineTo(x + 1.6 * s, hipY + 2 * s); c.lineTo(x + 1.6 * s, neckY + 1.4 * s); c.quadraticCurveTo(x + 1.5 * s, neckY + .1 * s, x + .4 * s, neckY); c.closePath(); c.fillStyle = cl; c.fill(); stOutline(c, .05 * s);
  if (o.towel) { c.beginPath(); c.moveTo(x + .2 * s, neckY - .05 * s); c.quadraticCurveTo(x + 1.0 * s, neckY + .2 * s, x + 1.2 * s, neckY + 1.6 * s); c.lineTo(x + .8 * s, neckY + 1.7 * s); c.quadraticCurveTo(x + .7 * s, neckY + .5 * s, x + .1 * s, neckY + .25 * s); c.closePath(); c.fillStyle = o.towel; c.fill(); stOutline(c, .04 * s); }
  if (o.shirtLines) for (let k = 0; k < 3; k++) line(c, x - .9 * s + k * .1 * s, neckY + .8 * s + k * .5 * s, x - .5 * s + k * .1 * s, neckY + .8 * s + k * .5 * s, .03 * s, 'rgba(42,30,20,.4)');
  if (o.armsOnHips) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(x + d * 1.4 * s, neckY + .6 * s); c.quadraticCurveTo(x + d * 2.1 * s, neckY + 1.4 * s, x + d * 1.2 * s, hipY + .3 * s); c.lineWidth = .4 * s; c.strokeStyle = SS_INK; c.lineCap = 'round'; c.stroke(); c.lineWidth = .3 * s; c.strokeStyle = sk; c.stroke(); }
  c.beginPath(); c.roundRect(x - .25 * s, y + .65 * s, .5 * s, .5 * s, .1 * s); c.fillStyle = sk; c.fill(); stOutline(c, .04 * s);
  for (const d of [-1, 1]) { c.beginPath(); c.ellipse(x + d * .88 * s, y + .1 * s, .16 * s, .22 * s, 0, 0, TAU); c.fillStyle = sk; c.fill(); stOutline(c, .04 * s); }
  c.beginPath(); c.ellipse(x, y, .88 * s, 1.0 * s, 0, 0, TAU); c.fillStyle = sk; c.fill(); stOutline(c, .05 * s);
  if (o.hair !== 'bald') { c.beginPath(); c.ellipse(x, y - .4 * s, .9 * s, .68 * s, 0, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(x + .3 * s, y - .62 * s, x - .3 * s, y - .58 * s); c.quadraticCurveTo(x - .7 * s, y - .5 * s, x - .88 * s, y - .48 * s); c.closePath(); c.fillStyle = o.hairCol || '#1e1410'; c.fill(); }
  if (o.grey) for (const d of [-1, 1]) { c.beginPath(); c.ellipse(x + d * .8 * s, y - .2 * s, .14 * s, .3 * s, 0, 0, TAU); c.fillStyle = '#e8e2d8'; c.fill(); }
  const open = o.open == null ? 1 : o.open;
  for (const d of [-1, 1]) { const ex = x + d * .32 * s, ey = y + .02 * s; if (open > .2) { c.beginPath(); c.ellipse(ex, ey, .17 * s, .19 * s * open, 0, 0, TAU); c.fillStyle = '#fbf6ea'; c.fill(); stOutline(c, .035 * s); circ(c, ex + (o.lookX || 0) * .05 * s, ey + .02 * s, .08 * s, SS_INK); } else { c.beginPath(); c.arc(ex, ey, .13 * s, .2, Math.PI - .2); stOutline(c, .045 * s); } line(c, ex - d * .14 * s, ey - .28 * s, ex + d * .17 * s, ey - .3 * s, .07 * s, SS_INK); }
  c.beginPath(); c.moveTo(x, y + .1 * s); c.quadraticCurveTo(x + .12 * s, y + .38 * s, x - .04 * s, y + .4 * s); stOutline(c, .035 * s);
  if (o.moustache) { c.beginPath(); c.moveTo(x - .42 * s, y + .58 * s); c.quadraticCurveTo(x - .2 * s, y + .36 * s, x, y + .46 * s); c.quadraticCurveTo(x + .2 * s, y + .36 * s, x + .42 * s, y + .58 * s); c.quadraticCurveTo(x, y + .52 * s, x - .42 * s, y + .58 * s); c.fillStyle = o.moustache; c.fill(); }
  if (o.talk) { c.beginPath(); c.ellipse(x, y + .7 * s, .14 * s, .04 * s + .1 * s * o.talk, 0, 0, TAU); c.fillStyle = '#5a1a12'; c.fill(); } else { c.beginPath(); c.arc(x, y + .62 * s, .15 * s, Math.PI * .2, Math.PI * .8); stOutline(c, .04 * s); }
  if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * .32 * s, y + .02 * s, .24 * s, 0, TAU); stOutline(c, .04 * s); }
}
// a talking object: a glass of shake, a blender, a soap, a jar – with dot eyes and a small mouth
function stObject(c, x, y, s, kind = 'glass', o = {}) {
  c.save(); c.translate(x, y);
  if (kind === 'glass') { c.beginPath(); c.moveTo(-90 * s, -200 * s); c.lineTo(90 * s, -200 * s); c.lineTo(70 * s, 120 * s); c.lineTo(-70 * s, 120 * s); c.closePath(); c.fillStyle = '#f2d890'; c.fill(); stOutline(c, 5 * s); line(c, 30 * s, -200 * s, 70 * s, -330 * s, 14 * s, '#e8503a'); for (let k = 0; k < 4; k++) line(c, 34 * s + k * 10 * s, -220 * s - k * 30 * s, 44 * s + k * 10 * s, -222 * s - k * 30 * s, 6 * s, '#ffffff'); }
  else if (kind === 'blender') { c.beginPath(); c.roundRect(-110 * s, 40 * s, 220 * s, 110 * s, 16 * s); c.fillStyle = '#efe6d4'; c.fill(); stOutline(c, 5 * s); c.beginPath(); c.moveTo(-90 * s, 40 * s); c.lineTo(-100 * s, -220 * s); c.lineTo(100 * s, -220 * s); c.lineTo(90 * s, 40 * s); c.closePath(); c.fillStyle = 'rgba(200,220,230,.7)'; c.fill(); stOutline(c, 5 * s); c.beginPath(); c.roundRect(-110 * s, -260 * s, 220 * s, 50 * s, 10 * s); c.fillStyle = '#4a4a50'; c.fill(); stOutline(c, 4 * s); }
  else if (kind === 'soap') { c.beginPath(); c.roundRect(-150 * s, -90 * s, 300 * s, 180 * s, 50 * s); c.fillStyle = o.col || '#2a6a5a'; c.fill(); stOutline(c, 5 * s); c.beginPath(); c.roundRect(-100 * s, 10 * s, 200 * s, 50 * s, 10 * s); c.fillStyle = '#efe6d4'; c.fill(); stOutline(c, 3 * s); if (o.label) text(c, o.label, 0, 36 * s, 30 * s, SS_INK, { weight: '700' }); }
  const ey = kind === 'soap' ? -30 * s : kind === 'blender' ? -100 * s : -70 * s;
  for (const d of [-1, 1]) { circ(c, d * 34 * s, ey, 13 * s, SS_INK); circ(c, d * 34 * s + 4 * s, ey - 4 * s, 4 * s, '#fff'); }
  c.beginPath(); c.arc(0, ey + 30 * s, 18 * s, Math.PI * .15, Math.PI * .85); stOutline(c, 4 * s);
  if (o.arms) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 100 * s, ey + 40 * s); c.quadraticCurveTo(d * 160 * s, ey - 20 * s * (o.wave ? 3 : 0), d * 190 * s, ey + (o.wave ? -80 : 60) * s); stOutline(c, 6 * s); }
  c.restore();
}
STYLE.draw = (c, x, y, s, look, o) => stPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  shopkeeper: { skin: '#8a5232', cloth: '#efe6d4', towel: '#c8302a', moustache: SS_INK, armsOnHips: 1, shirtLines: 1 },
  vaidyar: { skin: '#7a4a2e', cloth: '#f2ece0', towel: '#e8c040', moustache: SS_INK, grey: 1 },
  guru: { skin: '#8a5a3a', cloth: '#e8902a', hair: 'bald', grey: 1, moustache: '#e8e2d8', specs: 1 },
  kid: { skin: '#9a6040', cloth: '#5a7a3a' },
  batsman: { skin: '#8a5232', cloth: '#3a5ab0' },
};
// ---------- places ----------
const STP = (() => { const k = document.createElement('canvas'); k.width = k.height = 200; const q = k.getContext('2d'); for (let i = 0; i < 1400; i++) { q.fillStyle = `rgba(${rnd(i) > .5 ? '255,255,255' : '60,40,20'},${rnd(i + 1) * .07})`; q.fillRect(rnd(i + 2) * 200, rnd(i + 3) * 200, 2, 2); } return k; })();
function stPaper(g) { g.save(); g.fillStyle = g.createPattern(STP, 'repeat'); g.fillRect(0, 0, W, H); g.restore(); }
function stShop(g) { g.fillStyle = '#a8c0a4'; g.fillRect(0, 0, W, H); for (let r = 0; r < 18; r++) for (let k = 0; k < 9; k++) g.strokeRect(k * 124 + (r % 2) * 62 - 62, r * 70, 124, 70), g.strokeStyle = 'rgba(80,100,80,.3)'; rr(g, 40, 380, 1000, 16, 4, '#6a4a2a'); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(520 + k * 120, 330, 44, 52, 0, 0, TAU); g.fillStyle = ['#e8a030', '#c86a3a', '#d8902a', '#b85a2a'][k]; g.fill(); g.lineWidth = 4; g.strokeStyle = SS_INK; g.stroke(); } for (let k = 0; k < 3; k++) { g.beginPath(); g.roundRect(80 + k * 90, 300, 70, 80, 6); g.fillStyle = 'rgba(240,250,250,.8)'; g.fill(); g.stroke(); } g.fillStyle = '#7a4a2a'; g.fillRect(0, 1240, W, 680); g.fillStyle = '#5a3418'; g.fillRect(0, 1240, W, 30); for (let k = 0; k < 7; k++) { g.beginPath(); g.roundRect(30 + k * 150, 1300, 130, 100, 8); g.fillStyle = '#6a3e20'; g.fill(); g.lineWidth = 3; g.strokeStyle = SS_INK; g.stroke(); circ(g, 95 + k * 150, 1350, 20, ['#e8a030', '#9a5ac8', '#e8c040'][k % 3]); } stPaper(g); }
function stMap(g) { g.fillStyle = '#d8e4e0'; g.fillRect(0, 0, W, H); g.fillStyle = '#efe0b8'; g.beginPath(); g.moveTo(200, 300); g.lineTo(520, 260); g.lineTo(700, 420); g.lineTo(640, 760); g.lineTo(560, 1180); g.lineTo(500, 1300); g.lineTo(440, 1180); g.lineTo(380, 860); g.lineTo(240, 700); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = SS_INK; g.stroke(); g.beginPath(); g.moveTo(760, 380); g.lineTo(980, 340); g.lineTo(1040, 600); g.lineTo(880, 700); g.lineTo(760, 560); g.closePath(); g.fillStyle = '#efe0b8'; g.fill(); g.stroke(); g.setLineDash([12, 12]); g.beginPath(); g.moveTo(480, 1080); g.quadraticCurveTo(700, 700, 880, 520); g.stroke(); g.setLineDash([]); stPaper(g); }
function stGround(g) { g.fillStyle = '#2a4a3a'; g.fillRect(0, 0, W, H); for (let r = 0; r < 4; r++) for (let i = 0; i < 60; i++) circ(g, rnd(r * 77 + i) * W, 560 + r * 60, 8, ['#f2e0a0', '#e8a030', '#efe6d4'][(i + r) % 3]); rr(g, 0, 820, W, 30, 0, '#c8302a'); g.fillStyle = '#4a8a3a'; g.fillRect(0, 850, W, H - 850); g.beginPath(); g.moveTo(470, 850); g.lineTo(610, 850); g.lineTo(700, H); g.lineTo(380, H); g.closePath(); g.fillStyle = '#d8c890'; g.fill(); stPaper(g); }
function stCard(g) { g.fillStyle = '#f4ead4'; g.fillRect(0, 0, W, H); stPaper(g); }
function stLabel(c, txt, x, y, opt = {}) { c.save(); c.translate(x, y); c.rotate(opt.rot || -.03); c.font = `800 ${opt.size || 44}px ${ML}`; const w = c.measureText(txt).width + 50, h = (opt.size || 44) * 1.6; rr(c, -w / 2 + 8, -h / 2 + 8, w, h, 8, SS_INK); rr(c, -w / 2, -h / 2, w, h, 8, opt.col || '#f2b830'); c.lineWidth = 4; c.strokeStyle = SS_INK; c.strokeRect(-w / 2, -h / 2, w, h); text(c, txt, 0, 2, opt.size || 44, opt.ink || SS_INK, { weight: '800' }); c.restore(); }
STYLE.places = { shop: ['Juice shop', stShop, 0], map: ['Old map', stMap, 0], ground: ['Cricket ground', stGround, 0], card: ['Story card', stCard, 0] };
STYLE.castList = [['shopkeeper', 'Shopkeeper', 'shop'], ['vaidyar', 'Vaidyar', 'shop', { talk: .5 }], ['guru', 'Guru', 'card'], ['kid', 'Curious kid', 'shop', { talk: .6 }], ['batsman', 'Batsman', 'ground']];
STYLE.castFrame.y = 640;
STYLE.cover = g => { stShop(g); stPerson(g, 680, 860, 150, STYLE.cast.shopkeeper); stObject(g, 280, 1180, 1.1, 'glass', {}); g.fillStyle = '#7a4a2a'; g.fillRect(0, 1240, W, 680); stLabel(g, 'കഥയ്ക്ക് പിന്നിൽ', 540, 560, { size: 60, col: '#f2b830' }); };
