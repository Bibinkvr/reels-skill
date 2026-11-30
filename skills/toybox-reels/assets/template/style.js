// style.js – TOYBOX 3D: sunny toy-figure comedy. Round pale heads with thick-outlined cartoon eyes and brows,
// stick-thin arms and legs, chunky props with soft 3D shading and drop shadows, bright plazas, one big word at a time.
'use strict';
const STYLE = {
  id: 'toybox', name: 'Toybox Reels', tagline: 'toy-figure comedy · outlined cartoon eyes · sunny plazas · one big word',
  caption: { y: 1420, size: 66, color: '#ffffff', hi: '#ffd84a', mode: 'word', shadow: 'rgba(0,0,0,.6)', weight: 800, font: '"Arial Black","Helvetica Neue",Helvetica,' + '"Malayalam Sangam MN","Noto Sans Malayalam",sans-serif' },
  grade: { warm: .08, glow: .25, vignette: .25, grain: .02 },
  ui: { bg: '#2a3a5a', head: '#3a5a8a', title: '#ffd84a', shade: '20,30,50' },
  castFrame: { y: 680, s: 150, crop: [210, 300, 660, 1200] },
  castNote: 'toy figures · outlined eyes · stick limbs · one preset per character',
  placeNote: 'sunny plazas, markets, palaces, hills · bright and clean',
};
const TB_OUT = '#1a1414';
function tbShade(c, x, y, rx, ry, a = .28) { c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.clip(); c.fillStyle = rg(c, x - rx * .4, y - ry * .5, rx * .1, rx * 1.4, [[0, 'rgba(255,255,255,.35)'], [.55, 'rgba(255,255,255,0)'], [1, `rgba(40,20,0,${a})`]]); c.fillRect(x - rx, y - ry, rx * 2, ry * 2); c.restore(); }
// a toy figure: x,y = between the eyes, s = head radius
function toyPerson(c, x, y, s, o = {}) {
  const skin = o.skin || '#e8d4c4', cloth = o.cloth || '#b84a3a', legC = o.legs || TB_OUT, neckY = y + .9 * s, hipY = neckY + 1.25 * s, footY = hipY + 1.5 * s;
  ell(c, x, footY + .05 * s, .9 * s, .16 * s, 'rgba(40,20,0,.25)');
  for (const d of [-1, 1]) { const st = o.walk ? Math.sin(o.walk + (d > 0 ? 0 : Math.PI)) * .3 * s : 0; line(c, x + d * .22 * s, hipY, x + d * .26 * s + st, footY, .09 * s, legC); ell(c, x + d * .3 * s + st, footY, .2 * s, .09 * s, o.shoe || '#5a3a22'); }
  // torso (rounded block) with an optional cape / sash / armour
  if (o.cape) { c.fillStyle = o.cape; c.beginPath(); c.moveTo(x - .55 * s, neckY + .1 * s); c.lineTo(x + .55 * s, neckY + .1 * s); c.lineTo(x + .75 * s, hipY + .5 * s); c.lineTo(x - .75 * s, hipY + .5 * s); c.fill(); }
  c.fillStyle = lg(c, x - .6 * s, 0, x + .6 * s, 0, [[0, shadeT(cloth, 1.2)], [.5, cloth], [1, shadeT(cloth, .7)]]); c.beginPath(); c.roundRect(x - .5 * s, neckY, 1.0 * s, hipY - neckY + .25 * s, [.3 * s, .3 * s, .2 * s, .2 * s]); c.fill();
  if (o.armour) { c.fillStyle = lg(c, x - .5 * s, neckY, x + .5 * s, hipY, [[0, '#f8d870'], [1, '#b8862a']]); c.beginPath(); c.roundRect(x - .45 * s, neckY + .05 * s, .9 * s, .9 * s, .2 * s); c.fill(); poly(c, [x, neckY + .25 * s, x + .1 * s, neckY + .45 * s, x + .3 * s, neckY + .47 * s, x + .14 * s, neckY + .6 * s, x + .2 * s, neckY + .8 * s, x, neckY + .68 * s, x - .2 * s, neckY + .8 * s, x - .14 * s, neckY + .6 * s, x - .3 * s, neckY + .47 * s, x - .1 * s, neckY + .45 * s], '#fff4c0'); }
  if (o.sash) line(c, x - .45 * s, neckY + .1 * s, x + .4 * s, hipY + .1 * s, .14 * s, o.sash);
  // arms (thin sticks) – angles from straight down, negative swings the left arm out
  const A = o.arms || [[-.2, -.1], [.2, .1]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .48 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .65 * s, ey = sy + Math.cos(a1) * .65 * s, hx = ex + Math.sin(a2) * .6 * s, hy = ey + Math.cos(a2) * .6 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .08 * s; c.strokeStyle = o.armCol || TB_OUT; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); circ(c, hx, hy, .13 * s, skin); if (o.hold && d > 0) o.hold(c, hx, hy); }
  // head
  if (o.helmet) { c.fillStyle = lg(c, x, y - 1.3 * s, x, y, [[0, '#f8d870'], [1, '#b8862a']]); c.beginPath(); c.arc(x, y - .1 * s, 1.08 * s, Math.PI * .95, Math.PI * 2.05); c.fill(); for (let k = 0; k < 9; k++) ell(c, x - .4 * s + k * .1 * s, y - 1.2 * s - Math.sin(k / 8 * Math.PI) * .25 * s, .07 * s, .18 * s, '#d83a2a'); }
  c.fillStyle = skin; c.beginPath(); c.ellipse(x, y, 1.0 * s, .98 * s, 0, 0, TAU); c.fill(); tbShade(c, x, y, 1.0 * s, .98 * s);
  if (o.hair === 'curls') for (let k = 0; k < 14; k++) { const a = Math.PI * (1.05 + .9 * k / 13); const cx = x + Math.cos(a) * .9 * s, cy = y - .1 * s + Math.sin(a) * .85 * s; circ(c, cx, cy, .2 * s, o.hairCol || '#e8b840'); circ(c, cx - .05 * s, cy - .05 * s, .07 * s, 'rgba(255,255,255,.4)'); }
  else if (o.hair === 'wild') for (let k = 0; k < 12; k++) { const a = Math.PI * (1.0 + k / 11); line(c, x + Math.cos(a) * .85 * s, y + Math.sin(a) * .85 * s, x + Math.cos(a) * 1.25 * s, y + Math.sin(a) * 1.2 * s, .1 * s, o.hairCol || '#d8d4cc'); }
  else if (o.hair === 'bun') { circ(c, x, y - 1.0 * s, .32 * s, o.hairCol || '#5a3a22'); c.fillStyle = o.hairCol || '#5a3a22'; c.beginPath(); c.ellipse(x, y - .35 * s, 1.02 * s, .7 * s, 0, Math.PI, 0); c.fill(); }
  else if (o.hair === 'cap') { c.fillStyle = o.hairCol || '#3a2a20'; c.beginPath(); c.ellipse(x, y - .4 * s, 1.02 * s, .65 * s, 0, Math.PI, 0); c.fill(); }
  if (o.beard) { c.fillStyle = o.beard; c.beginPath(); c.ellipse(x, y + .62 * s, .7 * s, .4 * s, 0, 0, Math.PI); c.fill(); }
  // big outlined cartoon eyes
  const open = o.open == null ? 1 : o.open, lx = (o.lookX || 0) * .07 * s, sm = o.smile || 0, mood = o.mood || 'normal';
  for (const d of [-1, 1]) {
    const ex = x + d * .34 * s, ey = y - .02 * s, r = (mood === 'wide' ? .27 : .22) * s;
    if (open > .15) { c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(ex, ey, r, r * open, 0, 0, TAU); c.fill(); c.lineWidth = .045 * s; c.strokeStyle = TB_OUT; c.stroke(); circ(c, ex + lx, ey + .02 * s, r * (mood === 'wide' ? .35 : .45) * Math.min(1, open + .3), TB_OUT); if (mood === 'smug' || mood === 'sleepy') { c.fillStyle = skin; c.fillRect(ex - r * 1.1, ey - r * 1.1, r * 2.2, r * (mood === 'sleepy' ? 1.1 : .8)); line(c, ex - r, ey - r * (mood === 'sleepy' ? 0 : .3), ex + r, ey - r * (mood === 'sleepy' ? 0 : .3), .045 * s, TB_OUT); } }
    else { c.beginPath(); c.arc(ex, ey + .04 * s, r, Math.PI * 1.15, Math.PI * 1.85); c.lineWidth = .05 * s; c.strokeStyle = TB_OUT; c.stroke(); }
    const bt = mood === 'angry' ? .1 : mood === 'worry' ? -.1 : 0; line(c, ex - d * .2 * s, ey - .36 * s + bt * s, ex + d * .2 * s, ey - .4 * s - bt * .3 * s, .07 * s, TB_OUT);
  }
  if (o.mouth === 'grin' || sm > .8) { c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - .35 * s, y + .4 * s); c.quadraticCurveTo(x, y + .85 * s, x + .35 * s, y + .4 * s); c.closePath(); c.fill(); c.lineWidth = .04 * s; c.strokeStyle = TB_OUT; c.stroke(); for (let k = -2; k <= 2; k++) line(c, x + k * .12 * s, y + .42 * s, x + k * .1 * s, y + .6 * s, .02 * s, TB_OUT); }
  else if (o.talk) ell(c, x, y + .52 * s, .14 * s, .05 * s + .12 * s * o.talk, '#4a1414');
  else { c.beginPath(); c.arc(x, y + .32 * s + (sm < 0 ? .25 * s : 0), .2 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .2, sm < 0 ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .045 * s; c.strokeStyle = TB_OUT; c.stroke(); }
}
const shadeT = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
STYLE.draw = (c, x, y, s, look, o) => toyPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  king: { skin: '#f0dcc8', hair: 'curls', hairCol: '#e8b840', cloth: '#b83a2a', armour: 1, cape: '#c0302a', mouth: 'grin' },
  sage: { skin: '#e8d4c4', hair: 'wild', hairCol: '#d8d4cc', cloth: '#8a5a32', sash: '#5a3a1e', mood: 'sleepy' },
  soldier: { skin: '#f0dcc8', helmet: 1, cloth: '#b84a2a', armour: 1, mood: 'smug' },
  merchant: { skin: '#e0c4a8', hair: 'cap', cloth: '#d8a040', beard: '#5a3a22' },
  woman: { skin: '#f0d8c4', hair: 'bun', cloth: '#d84a6a', sash: '#f2c04a' },
  kid: { skin: '#f0dcc8', hair: 'cap', hairCol: '#5a3a22', cloth: '#3a8ac0', mood: 'wide' },
};
// ---------- places ----------
function tbSky(g, top = '#4a8ad8', bot = '#bfe0f8') { g.fillStyle = lg(g, 0, 0, 0, 1100, [[0, top], [1, bot]]); g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { const cx = rnd(i + 2) * W, cy = 200 + rnd(i) * 400; for (let k = 0; k < 4; k++) circ(g, cx + k * 45, cy - Math.sin(k) * 25, 50 + k % 2 * 18, '#ffffff'); } }
function tbTiles(g, y0 = 1250) { g.fillStyle = '#e8d4a8'; g.fillRect(0, y0, W, H - y0); for (let r = 0; r < 14; r++) for (let k = 0; k < 10; k++) { const yy = y0 + r * r * 4 + r * 30, xx = k * 120 + (r % 2) * 60 - 60; rr(g, xx + 4, yy + 3, 110, 24 + r * 2, 4, rnd(r * 13 + k) > .5 ? '#f2e2b8' : '#dcc898'); } }
function tbPlaza(g) { tbSky(g); g.fillStyle = '#f2e6cc'; g.fillRect(0, 700, W, 560); rr(g, 0, 680, W, 40, 0, '#c84a3a'); for (let k = 0; k < 8; k++) { g.fillStyle = lg(g, 40 + k * 135, 0, 100 + k * 135, 0, [[0, '#fff8ea'], [1, '#c8b896']]); g.fillRect(40 + k * 135, 720, 60, 520); } tbTiles(g); }
function tbMarket(g) { tbPlaza(g); for (const [x, col] of [[60, '#d84a3a'], [420, '#2f8ac0'], [780, '#e8a020']]) { rr(g, x, 1050, 260, 200, 6, '#a8784a'); for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? col : '#f8f0e0'; g.beginPath(); g.moveTo(x + k * 44, 960); g.lineTo(x + k * 44 + 44, 960); g.lineTo(x + k * 44 + 44, 1020); g.lineTo(x + k * 44, 1020); g.fill(); } for (let k = 0; k < 5; k++) circ(g, x + 40 + k * 45, 1040, 18, ['#e8443a', '#f2c230', '#5aa040'][k % 3]); } }
function tbHills(g) { tbSky(g, '#3a7ad0', '#d8eef8'); g.fillStyle = '#6ab04a'; g.beginPath(); g.moveTo(0, 1100); for (let x = 0; x <= W; x += 40) g.lineTo(x, 1050 - Math.sin(x / 300) * 80); g.lineTo(W, H); g.lineTo(0, H); g.fill(); g.fillStyle = '#5a9a3a'; g.beginPath(); g.moveTo(0, 1250); for (let x = 0; x <= W; x += 40) g.lineTo(x, 1220 - Math.sin(x / 200 + 2) * 50); g.lineTo(W, H); g.lineTo(0, H); g.fill(); for (let i = 0; i < 4; i++) { const tx = 120 + i * 260; rr(g, tx - 10, 1100, 20, 120, 4, '#7a5a3a'); circ(g, tx, 1080, 70, '#4a8a3a'); } }
function tbPalace(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#e8c890'], [1, '#c89a5a']]); g.fillRect(0, 0, W, H); for (let k = 0; k < 6; k++) { g.fillStyle = lg(g, 60 + k * 180, 0, 140 + k * 180, 0, [[0, '#fff2d8'], [1, '#c8a878']]); g.fillRect(60 + k * 180, 200, 80, 1100); } rr(g, 0, 160, W, 60, 0, '#b8862a'); rr(g, 340, 900, 400, 380, 20, '#a8202a'); rr(g, 380, 860, 320, 100, 20, '#e8b840'); tbTiles(g, 1300); }
function tbRoad(g) { tbSky(g, '#f0a060', '#f8e0b0'); g.fillStyle = '#d8b880'; g.fillRect(0, 1000, W, H - 1000); g.fillStyle = '#c8a060'; g.beginPath(); g.moveTo(480, 1000); g.lineTo(600, 1000); g.lineTo(900, H); g.lineTo(180, H); g.fill(); for (let i = 0; i < 5; i++) palm(g, i * 240 + 40, 1010, 300 + rnd(i) * 200, '#3a6a3a', (rnd(i) - .5) * .3); }
function tbJar(c, x, y, s, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = lg(c, -180 * s, 0, 180 * s, 0, [[0, '#a85a2a'], [.4, '#e8904a'], [1, '#8a4a20']]); c.beginPath(); c.ellipse(0, 0, 220 * s, 170 * s, 0, 0, TAU); c.fill(); for (let k = 0; k < 12; k++) rr(c, -200 * s + k * 34 * s, -20 * s, 20 * s, 20 * s, 2, '#3a1e10'); line(c, -210 * s, -40 * s, 210 * s, -40 * s, 6 * s, '#3a1e10'); line(c, -210 * s, 10 * s, 210 * s, 10 * s, 6 * s, '#3a1e10'); ell(c, 200 * s, 0, 40 * s, 110 * s, '#5a2a14'); c.restore(); }
STYLE.places = { plaza: ['Plaza', tbPlaza, 0], market: ['Market', tbMarket, 0], hills: ['Hills', tbHills, 0], palace: ['Palace hall', tbPalace, 0], road: ['Sunset road', tbRoad, 0] };
STYLE.castList = [['king', 'King', 'palace'], ['sage', 'Sage', 'plaza'], ['soldier', 'Soldier', 'plaza'], ['merchant', 'Merchant', 'market', { smile: .5 }], ['woman', 'Woman', 'market', { smile: .5 }], ['kid', 'Kid', 'hills']];
STYLE.cover = g => { tbPlaza(g); tbJar(g, 360, 1250, .9, -.1); toyPerson(g, 360, 1180, 85, F(STYLE.cast.sage, {})); toyPerson(g, 760, 880, 110, F(STYLE.cast.king, { arms: [[-1.4, -1.6], [1.4, 1.6]] })); [[180, 1500], [900, 1480]].forEach(([x, y]) => toyPerson(g, x, y, 70, STYLE.cast.soldier)); };
