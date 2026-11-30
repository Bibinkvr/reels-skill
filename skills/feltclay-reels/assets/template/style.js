// style.js – FELT CLAY: chunky characters that look made of felt and clay. Big round heads with speckled texture,
// big white eyes with heavy lids, tiny bodies, moody warm-and-purple sets, dark caption pills with gold words. Our own characters.
'use strict';
const STYLE = {
  id: 'feltclay', name: 'Felt Clay Reels', tagline: 'felt-and-clay texture · big round heads · moody sets · gold-word pills',
  caption: { y: 1720, size: 40, color: '#fff2dc', hi: '#f2c04a', mode: 'pill', box: 'rgba(30,18,14,.82)', border: 'rgba(242,192,74,.35)', weight: 700 },
  grade: { warm: .1, glow: .2, vignette: .55, vigCol: '18,10,14', grain: .1 },
  ui: { bg: '#1e1416', head: '#3a2420', title: '#f2c04a', shade: '20,10,12' },
  castFrame: { y: 760, s: 200, crop: [200, 420, 680, 1000] },
  castNote: 'felt texture · big heads · tiny bodies · one preset per character',
  placeNote: 'shelves of photos, lit streets, warm rooms · moody light',
};
// speckle texture for the felt look
const FELT = (() => { const k = document.createElement('canvas'); k.width = k.height = 256; const q = k.getContext('2d'); for (let i = 0; i < 2600; i++) { q.fillStyle = rnd(i) > .5 ? `rgba(255,255,255,${rnd(i + 1) * .18})` : `rgba(0,0,0,${rnd(i + 2) * .18})`; q.fillRect(rnd(i + 3) * 256, rnd(i + 4) * 256, 1 + rnd(i + 5) * 3, 1 + rnd(i + 6) * 3); } return k; })();
function felt(c, pathFn, col, shade = .25) { c.save(); pathFn(); c.fillStyle = col; c.fill(); c.clip(); c.fillStyle = c.createPattern(FELT, 'repeat'); c.fillRect(0, 0, W, H); c.restore(); }
const fEll = (c, x, y, rx, ry) => () => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); };
const fRect = (c, x, y, w, h, r) => () => { c.beginPath(); c.roundRect(x, y, w, h, r); };
function feltShade(c, x, y, rx, ry, a = .3) { c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.clip(); c.fillStyle = rg(c, x - rx * .4, y - ry * .5, rx * .1, rx * 1.4, [[0, 'rgba(255,240,220,.18)'], [.6, 'rgba(0,0,0,0)'], [1, `rgba(20,8,0,${a})`]]); c.fillRect(x - rx, y - ry, rx * 2, ry * 2); c.restore(); }
// a felt person: x,y = between the eyes, s = head radius (heads are huge; bodies small)
function feltPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#d08a5a', hair = o.hairCol || '#1e1612', cloth = o.cloth || '#6a4a3a', bodyTop = y + .85 * s;
  // body (small, under the head)
  felt(c, fRect(c, x - .55 * s, bodyTop, 1.1 * s, 1.2 * s, .35 * s), cloth);
  if (o.shawl) felt(c, () => { c.beginPath(); c.moveTo(x - .5 * s, bodyTop + .1 * s); c.lineTo(x + .1 * s, bodyTop + 1.15 * s); c.lineTo(x - .5 * s, bodyTop + 1.15 * s); c.closePath(); }, o.shawl);
  if (o.mundu) felt(c, fRect(c, x - .5 * s, bodyTop + 1.0 * s, 1.0 * s, .7 * s, .1 * s), o.mundu);
  if (o.vest) felt(c, fRect(c, x - .55 * s, bodyTop, .35 * s, 1.2 * s, .2 * s), o.vest), felt(c, fRect(c, x + .2 * s, bodyTop, .35 * s, 1.2 * s, .2 * s), o.vest);
  if (o.legs !== false) for (const d of [-1, 1]) { felt(c, fRect(c, x + d * .22 * s - .1 * s, bodyTop + 1.15 * s, .2 * s, .55 * s, .08 * s), sk); felt(c, fEll(c, x + d * .25 * s, bodyTop + 1.72 * s, .16 * s, .08 * s), '#2a1e18'); }
  // arms: small stubs
  for (const d of [-1, 1]) { const up = o.armsUp && (o.armsUp === true || o.armsUp === d); felt(c, fEll(c, x + d * .62 * s, bodyTop + (up ? -.05 : .45) * s, .14 * s, .34 * s), cloth); felt(c, fEll(c, x + d * .64 * s, bodyTop + (up ? -.38 : .82) * s, .12 * s, .12 * s), sk); }
  // head
  if (o.hair === 'long' || o.hair === 'bun') felt(c, fEll(c, x, y - .1 * s, 1.08 * s, 1.08 * s), hair);
  if (o.hair === 'bun') felt(c, fEll(c, x, y - 1.1 * s, .3 * s, .26 * s), hair);
  for (const d of [-1, 1]) felt(c, fEll(c, x + d * 1.0 * s, y + .12 * s, .14 * s, .2 * s), sk);
  felt(c, fEll(c, x, y, 1.02 * s, .96 * s), sk); feltShade(c, x, y, 1.02 * s, .96 * s, .35);
  // hair cap
  if (o.hair !== 'bald') felt(c, () => { c.beginPath(); c.ellipse(x, y - .25 * s, 1.04 * s, .78 * s, 0, Math.PI * 1.02, Math.PI * 1.98); if (o.hair === 'long' || o.hair === 'bun') { c.quadraticCurveTo(x + .5 * s, y - .55 * s, x, y - .62 * s); c.quadraticCurveTo(x - .5 * s, y - .55 * s, x - 1.02 * s, y - .4 * s); } else { c.quadraticCurveTo(x + .3 * s, y - .58 * s, x - .2 * s, y - .55 * s); c.quadraticCurveTo(x - .7 * s, y - .5 * s, x - 1.02 * s, y - .4 * s); } c.closePath(); }, hair);
  if (o.hair === 'bald' || o.grey) for (const d of [-1, 1]) felt(c, fEll(c, x + d * .9 * s, y - .25 * s, .16 * s, .3 * s), o.grey || '#cfcac2');
  if (o.cap) felt(c, () => { c.beginPath(); c.ellipse(x, y - .62 * s, .9 * s, .35 * s, 0, Math.PI, 0); c.closePath(); }, o.cap), rr(c, x - .9 * s, y - .66 * s, 1.8 * s, .1 * s, .05 * s, '#d8a840');
  // face
  const open = o.open == null ? 1 : o.open, lx = (o.lookX || 0) * .06 * s, sm = o.smile || 0;
  for (const d of [-1, 1]) {
    const ex = x + d * .34 * s, ey = y + .02 * s, r = .25 * s;
    if (o.specs) { circ(c, ex, ey, r * 1.18, 'rgba(200,220,230,.25)'); c.beginPath(); c.arc(ex, ey, r * 1.18, 0, TAU); c.lineWidth = .045 * s; c.strokeStyle = '#2a2420'; c.stroke(); }
    circ(c, ex, ey, r, '#f8f4ec'); circ(c, ex + lx, ey + .03 * s, r * .5, '#1a1210'); circ(c, ex + lx + r * .18, ey - r * .12, r * .14, '#fff');
    const lidY = ey - r + 2 * r * (1 - open * .72); c.save(); c.beginPath(); c.arc(ex, ey, r * 1.02, 0, TAU); c.clip(); c.fillStyle = sk; c.fillRect(ex - r * 1.1, ey - r * 1.1, r * 2.2, lidY - ey + r * 1.1); c.fillStyle = "rgba(0,0,0,.12)"; c.fillRect(ex - r * 1.1, lidY - r * .12, r * 2.2, r * .12); c.restore(); line(c, ex - r * .95, lidY, ex + r * .95, lidY, .05 * s, "rgba(40,20,10,.75)");
    if (o.tired) ell(c, ex, ey + r * 1.05, r * .7, r * .2, 'rgba(90,40,30,.3)');
    line(c, ex - d * .2 * s, ey - .38 * s + (o.worry ? -.06 * s : o.angry ? .06 * s : 0), ex + d * .22 * s, ey - .4 * s, .07 * s, hair);
  }
  felt(c, fEll(c, x, y + .3 * s, .14 * s, .1 * s), o.nose || '#c07448');
  if (o.moustache) felt(c, () => { c.beginPath(); c.moveTo(x - .4 * s, y + .5 * s); c.quadraticCurveTo(x, y + .32 * s, x + .4 * s, y + .5 * s); c.quadraticCurveTo(x, y + .45 * s, x - .4 * s, y + .5 * s); }, o.moustache);
  if (o.talk) { ell(c, x, y + .6 * s, .16 * s, .05 * s + .12 * s * o.talk, '#5a1e1a'); ell(c, x, y + .64 * s + .05 * s * o.talk, .09 * s, .03 * s + .04 * s * o.talk, '#d0605a'); }
  else { c.beginPath(); c.arc(x, y + .5 * s + (sm < 0 ? .2 * s : 0), .18 * s, sm < 0 ? Math.PI * 1.15 : Math.PI * .15, sm < 0 ? Math.PI * 1.85 : Math.PI * .85); c.lineWidth = .05 * s; c.strokeStyle = '#5a2a1e'; c.stroke(); }
  if (o.tear) ell(c, x + .36 * s, y + .3 * s + (o.tear % 1) * .35 * s, .05 * s, .08 * s, 'rgba(200,230,255,.9)');
  if (o.bindi) circ(c, x, y - .32 * s, .06 * s, o.bindi);
  circ(c, x - .62 * s, y + .3 * s, .14 * s, 'rgba(220,90,80,.22)'); circ(c, x + .62 * s, y + .3 * s, .14 * s, 'rgba(220,90,80,.22)');
}
STYLE.draw = (c, x, y, s, look, o) => feltPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  hero: { skin: '#d08a5a', hair: 'short', cloth: '#5a3a2e', shawl: '#c8a878', mundu: '#efe6d4', tired: 1 },
  shopkeeper: { skin: '#d8a07a', hair: 'bald', grey: '#cfcac2', cloth: '#2a2e3a', vest: '#c8a040', specs: 1, moustache: '#e8e4dc', cap: '#2a2e3a' },
  mother: { skin: '#c88458', hair: 'bun', cloth: '#8a2a3a', bindi: '#c0392b' },
  father: { skin: '#b87048', hair: 'short', grey: '#cfcac2', cloth: '#e8e0d0', moustache: '#2a1e18' },
  girl: { skin: '#d8946a', hair: 'long', cloth: '#d84a5a' },
  boy: { skin: '#c88458', hair: 'short', cloth: '#3a6ab0' },
  oldwoman: { skin: '#c88458', hair: 'bun', hairCol: '#d8d4cc', cloth: '#efe6d4', specs: 1 },
};
// ---------- places ----------
function frameTile(g, x, y, w, h, face) { rr(g, x, y, w, h, 4, '#6a4a2a'); rr(g, x + 6, y + 6, w - 12, h - 12, 2, '#e8d8b8'); if (face) { circ(g, x + w / 2, y + h * .45, w * .2, '#c8a07a'); rr(g, x + w * .25, y + h * .65, w * .5, h * .3, w * .1, '#8a6a4a'); } }
function fcShelf(g) { g.fillStyle = '#2a1a12'; g.fillRect(0, 0, W, H); for (let r = 0; r < 9; r++) { rr(g, 0, 160 + r * 170, W, 14, 0, '#5a3a22'); for (let k = 0; k < 7; k++) frameTile(g, 30 + k * 150 + (r % 2) * 20, 30 + r * 170, 110, 125, 1); } g.fillStyle = rg(g, 540, 300, 30, 900, [[0, 'rgba(255,200,120,.35)'], [1, 'rgba(255,200,120,0)']]); g.fillRect(0, 0, W, H); rr(g, 0, 1450, W, 470, 0, '#3a2416'); rr(g, 0, 1450, W, 30, 0, '#6a4a2a'); }
function fcStreet(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#2a1e4a'], [1, '#5a3a6a']]); g.fillRect(0, 0, W, H); for (let k = 0; k < 2; k++) { g.beginPath(); for (let x = 0; x <= W; x += 20) g.lineTo(x, 150 + k * 90 + Math.sin(x / W * Math.PI) * 60); g.lineWidth = 2; g.strokeStyle = 'rgba(255,230,180,.4)'; g.stroke(); for (let x = 30; x < W; x += 70) circ(g, x, 150 + k * 90 + Math.sin(x / W * Math.PI) * 60 + 8, 6, '#ffd890'); } for (const d of [-1, 1]) for (let r = 0; r < 4; r++) { const bx = d < 0 ? 0 : 760, by = 700 + r * 160; rr(g, bx, by, 320, 150, 0, r % 2 ? '#3a4a6a' : '#4a5a7a'); for (let k = 0; k < 3; k++) frameTile(g, bx + 20 + k * 100, by + 15, 80, 110, 1); } g.fillStyle = lg(g, 0, 1300, 0, H, [[0, '#4a3a6a'], [1, '#2a2040']]); g.beginPath(); g.moveTo(380, 1300); g.lineTo(700, 1300); g.lineTo(900, H); g.lineTo(180, H); g.fill(); g.fillStyle = rg(g, 540, 600, 20, 500, [[0, 'rgba(255,200,140,.5)'], [1, 'rgba(255,200,140,0)']]); g.fillRect(0, 0, W, H); }
function fcWarm(g) { g.fillStyle = rg(g, 540, 800, 50, 1300, [[0, '#e8902a'], [.6, '#8a4a1a'], [1, '#3a1e10']]); g.fillRect(0, 0, W, H); }
function fcBlue(g) { g.fillStyle = rg(g, 540, 800, 50, 1300, [[0, '#4a6ab0'], [.7, '#1e2a5a'], [1, '#0e142e']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 10; i++) circ(g, rnd(i) * W, rnd(i + 1) * H, 80 + rnd(i + 2) * 100, 'rgba(120,150,230,.12)'); }
function fcDark(g) { g.fillStyle = rg(g, 540, 900, 50, 1200, [[0, '#3a2a20'], [1, '#0e0806']]); g.fillRect(0, 0, W, H); }
function fcSpot(g) { g.fillStyle = '#120a08'; g.fillRect(0, 0, W, H); for (let r = 0; r < 12; r++) for (let k = 0; k < 9; k++) frameTile(g, k * 125 - 20, r * 165 - 30, 100, 130, 1); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, H); g.fillStyle = rg(g, 540, 900, 30, 500, [[0, 'rgba(255,220,160,.55)'], [1, 'rgba(255,220,160,0)']]); g.fillRect(0, 0, W, H); }
STYLE.places = { shelf: ['Photo shop', fcShelf, 0], street: ['Night street', fcStreet, 0], warm: ['Warm glow', fcWarm, 0], blue: ['Blue mood', fcBlue, 0], dark: ['Dark room', fcDark, 0], spot: ['Spotlight wall', fcSpot, 0] };
STYLE.castList = [['hero', 'Hero', 'warm', { lookX: .3 }], ['shopkeeper', 'Shopkeeper', 'shelf', { smile: .4 }], ['mother', 'Amma', 'warm', { smile: .3 }], ['father', 'Achan', 'blue', { smile: .2 }], ['girl', 'Girl', 'street', { smile: .7 }], ['boy', 'Boy', 'street', { smile: .7 }], ['oldwoman', 'Old woman', 'dark', { smile: .2, tear: .4 }]];
STYLE.cover = g => { fcShelf(g); feltPerson(g, 760, 820, 150, F(STYLE.cast.shopkeeper, { smile: .4, lookX: -.6 })); feltPerson(g, 330, 960, 170, F(STYLE.cast.hero, { smile: .2, lookX: .7 })); };
// a framed photo that can glow (the style's recurring object)
function fcPhoto(c, x, y, s, glow = 0) { if (glow) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = rg(c, x, y, 10, 400 * s, [[0, `rgba(255,220,150,${.6 * glow})`], [1, 'rgba(255,220,150,0)']]); c.fillRect(0, 0, W, H); c.restore(); } frameTile(c, x - 110 * s, y - 140 * s, 220 * s, 280 * s, 1); }
