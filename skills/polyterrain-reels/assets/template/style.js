// style.js – POLY TERRAIN: low-poly landscapes for geography and "what if" explainers. Jagged faceted mountains,
// a turquoise river with boats, red-roof houses and palms, faceted clouds, a blocky globe, a cracking desert, snow peaks,
// rounded dark title pills with gold kicker text. Small blocky people. Our own models.
'use strict';
const STYLE = {
  id: 'polyterrain', name: 'Poly Terrain Reels', tagline: 'low-poly landscapes · rivers & mountains · blocky globe · title pills',
  caption: { y: 1500, size: 40, color: '#ffffff', hi: '#ffd84a', mode: 'plain', shadow: 'rgba(0,0,0,.85)', weight: 700 },
  grade: { warm: .05, glow: .15, vignette: .3, vigCol: '10,20,30', grain: .02 },
  ui: { bg: '#14202e', head: '#20344a', title: '#ffd84a', shade: '14,22,32' },
  castFrame: { y: 700, s: 130, crop: [220, 320, 640, 1100] },
  castNote: 'small blocky villagers · seen within the landscape',
  placeNote: 'river valleys, deserts, snow peaks, cloud seas, the globe',
};
const tsh = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
function tpPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a8703e', cl = o.cloth || '#c84a2a', low = o.low || '#f2ece0', neckY = y + .9 * s, hipY = neckY + 1.5 * s, footY = hipY + 1.6 * s;
  ell(c, x, footY, .9 * s, .14 * s, 'rgba(0,0,0,.25)');
  poly(c, [x - .6 * s, hipY - .1 * s, x + .6 * s, hipY - .1 * s, x + .65 * s, footY, x - .65 * s, footY], low); poly(c, [x + .1 * s, hipY - .1 * s, x + .6 * s, hipY - .1 * s, x + .65 * s, footY, x + .15 * s, footY], tsh(low, .8));
  poly(c, [x - .7 * s, neckY, x + .7 * s, neckY, x + .65 * s, hipY, x - .65 * s, hipY], cl); poly(c, [x + .1 * s, neckY, x + .7 * s, neckY, x + .65 * s, hipY, x + .1 * s, hipY], tsh(cl, .75));
  const A = o.arms || [[-.1, -.04], [.1, .04]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .7 * s, sy = neckY + .2 * s, ex = sx + Math.sin(a1) * .75 * s, ey = sy + Math.cos(a1) * .75 * s, hx = ex + Math.sin(a2) * .7 * s, hy = ey + Math.cos(a2) * .7 * s; c.lineCap = 'butt'; c.lineJoin = 'bevel'; c.lineWidth = .3 * s; c.strokeStyle = d > 0 ? tsh(cl, .75) : cl; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke(); c.strokeStyle = sk; c.beginPath(); c.moveTo(ex, ey); c.lineTo(hx, hy); c.stroke(); if (o.hold && d > 0) o.hold(c, hx, hy); }
  poly(c, [x - .7 * s, y - .8 * s, x + .7 * s, y - .8 * s, x + .75 * s, y + .3 * s, x + .35 * s, y + .8 * s, x - .35 * s, y + .8 * s, x - .75 * s, y + .3 * s], sk); poly(c, [x + .1 * s, y - .8 * s, x + .7 * s, y - .8 * s, x + .75 * s, y + .3 * s, x + .35 * s, y + .8 * s, x + .1 * s, y + .8 * s], tsh(sk, .82));
  poly(c, [x - .75 * s, y - .3 * s, x - .7 * s, y - .95 * s, x + .7 * s, y - .95 * s, x + .75 * s, y - .3 * s, x + .5 * s, y - .6 * s, x - .5 * s, y - .6 * s], o.hairCol || '#1e140e');
  if (o.cap) poly(c, [x - .8 * s, y - .7 * s, x - .6 * s, y - 1.25 * s, x + .6 * s, y - 1.25 * s, x + .8 * s, y - .7 * s], o.cap);
  for (const d of [-1, 1]) rr(c, x + d * .3 * s - .08 * s, y - .15 * s, .16 * s, (o.open === 0 ? .04 : .16) * s, .03 * s, '#1a100a');
  if (o.moustache) poly(c, [x - .3 * s, y + .38 * s, x + .3 * s, y + .38 * s, x + .2 * s, y + .48 * s, x - .2 * s, y + .48 * s], o.moustache);
  rr(c, x - .15 * s, y + .48 * s, .3 * s, (o.talk ? .06 + .1 * o.talk : .04) * s, .02 * s, '#4a1a10');
}
STYLE.draw = (c, x, y, s, look, o) => tpPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  fisher: { skin: '#9a6440', cloth: '#e8a030', low: '#f2ece0', moustache: '#1a100a' },
  farmer: { skin: '#a8703e', cloth: '#5a8a4a', low: '#f2ece0', cap: '#e8d8a0' },
  woman: { skin: '#b07848', cloth: '#c83a4a', low: '#e8a030' },
  boy: { skin: '#b07848', cloth: '#3a6ab0', low: '#2a3a5a' },
  traveller: { skin: '#a8703e', cloth: '#7a2a2a', low: '#2a2a2a' },
};
// ---------- terrain kit ----------
function tpMountains(g, y0, h, cols, seed = 1, snow = .6) { const n = 9; for (let k = 0; k < n; k++) { const x = -80 + k * (W + 160) / (n - 1) + (rnd(seed + k) - .5) * 80, ph = h * (.6 + rnd(seed + k + 9) * .5), w = 160 + rnd(seed + k + 3) * 120; poly(g, [x - w, y0, x, y0 - ph, x + w, y0], cols[0]); poly(g, [x, y0 - ph, x + w, y0, x + w * .2, y0], cols[1]); if (snow) { poly(g, [x - w * .3 * snow, y0 - ph * (1 - .3 * snow), x, y0 - ph, x + w * .3 * snow, y0 - ph * (1 - .3 * snow), x + w * .1, y0 - ph * (1 - .22 * snow), x - w * .1, y0 - ph * (1 - .25 * snow)], '#f2f4f6'); poly(g, [x, y0 - ph, x + w * .3 * snow, y0 - ph * (1 - .3 * snow), x + w * .1, y0 - ph * (1 - .22 * snow)], '#c8d0d8'); } } }
function tpCloud(g, x, y, s, col = '#f4f6f8') { for (let k = 0; k < 5; k++) { const cx = x + (k - 2) * 50 * s, cy = y - Math.sin(k / 4 * Math.PI) * 30 * s, r = (40 + (k % 2) * 16) * s; poly(g, [cx - r, cy, cx - r * .5, cy - r * .85, cx + r * .5, cy - r * .85, cx + r, cy, cx + r * .5, cy + r * .6, cx - r * .5, cy + r * .6], k % 2 ? col : tsh(col.replace('rgb', '#') && col, .92)); } }
function tpHouse(g, x, y, s) { poly(g, [x - 60 * s, y, x + 60 * s, y, x + 60 * s, y - 70 * s, x - 60 * s, y - 70 * s], '#f2ece0'); poly(g, [x + 20 * s, y, x + 60 * s, y, x + 60 * s, y - 70 * s, x + 20 * s, y - 70 * s], '#c8c0b0'); poly(g, [x - 80 * s, y - 70 * s, x - 10 * s, y - 130 * s, x + 80 * s, y - 70 * s], '#d8402a'); poly(g, [x - 10 * s, y - 130 * s, x + 80 * s, y - 70 * s, x + 20 * s, y - 70 * s], '#a83020'); rr(g, x - 15 * s, y - 40 * s, 24 * s, 40 * s, 2, '#6a3a1a'); }
function tpPalm(g, x, y, s) { line(g, x, y, x + 10 * s, y - 200 * s, 12 * s, '#6a4a2a'); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * .5; poly(g, [x + 10 * s, y - 200 * s, x + 10 * s + Math.cos(a) * 130 * s, y - 200 * s + Math.sin(a) * 60 * s + 50 * s, x + 10 * s + Math.cos(a + .15) * 110 * s, y - 200 * s + Math.sin(a + .15) * 50 * s + 60 * s], k % 2 ? '#2a8a3a' : '#3aa048'); } }
function tpBoat(g, x, y, s, col = '#d8402a') { poly(g, [x - 70 * s, y, x + 70 * s, y, x + 50 * s, y + 30 * s, x - 50 * s, y + 30 * s], col); poly(g, [x - 40 * s, y, x + 40 * s, y, x + 30 * s, y - 34 * s, x - 30 * s, y - 34 * s], '#c8a060'); }
function tpRiver(g) { g.fillStyle = lg(g, 0, 0, 0, 900, [[0, '#2a4a8a'], [1, '#8ab0d8']]); g.fillRect(0, 0, W, H); tpMountains(g, 900, 520, ['#8a7a6a', '#5a4e44'], 3, .55); g.fillStyle = '#4aa04a'; g.fillRect(0, 900, W, H - 900); g.fillStyle = '#2ab0c8'; g.beginPath(); g.moveTo(470, 900); g.lineTo(610, 900); g.lineTo(980, H); g.lineTo(100, H); g.fill(); g.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 20; i++) rr(g, 300 + rnd(i) * 480, 950 + rnd(i + 1) * 900, 60, 6, 2, 'rgba(255,255,255,.2)'); for (let i = 0; i < 4; i++) { tpHouse(g, 140 + i * 30, 1050 + i * 200, .8 + i * .3); tpHouse(g, 900 - i * 20, 1000 + i * 220, .7 + i * .3); } for (let i = 0; i < 5; i++) { tpPalm(g, 60 + i * 20, 1000 + i * 210, .6 + i * .25); tpPalm(g, 1000 - i * 30, 980 + i * 220, .6 + i * .25); } tpBoat(g, 560, 1250, 1.4); tpBoat(g, 480, 1550, 1.8, '#e8a030'); tpCloud(g, 300, 260, 1.4); tpCloud(g, 820, 340, 1.1); }
function tpDesert(g) { g.fillStyle = lg(g, 0, 0, 0, 900, [[0, '#e8a868'], [1, '#f8e0b0']]); g.fillRect(0, 0, W, H); tpMountains(g, 900, 480, ['#a8784a', '#7a5434'], 7, 0); g.fillStyle = '#d8b878'; g.fillRect(0, 900, W, H - 900); for (let i = 0; i < 30; i++) { const x = rnd(i) * W, y = 950 + rnd(i + 1) * 900; poly(g, [x, y, x + 60, y + 30, x + 20, y + 60, x - 40, y + 30], 'rgba(120,80,40,.3)'); } for (let i = 0; i < 4; i++) tpHouse(g, 150 + i * 260, 1050 + (i % 2) * 120, .9); }
function tpSnow(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#0e1a3a'], [1, '#3a4a6a']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 80; i++) circ(g, rnd(i) * W, rnd(i + 1) * 900, 2, 'rgba(255,255,255,.6)'); tpMountains(g, 1200, 700, ['#d8e0e8', '#a8b4c4'], 11, 1.0); g.fillStyle = '#e8eef4'; g.fillRect(0, 1200, W, H - 1200); }
function tpClouds(g) { g.fillStyle = '#2a68b0'; g.fillRect(0, 0, W, H); poly(g, [0, 0, 700, 0, 600, 300, 420, 520, 0, 700], '#d8c880'); poly(g, [0, 700, 420, 520, 380, 640, 0, 900], '#4aa04a'); for (let i = 0; i < 14; i++) tpCloud(g, 160 + rnd(i) * 700, 900 + rnd(i + 1) * 500, 1.2); }
function tpGlobe(g) { g.fillStyle = '#04060c'; g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) circ(g, rnd(i) * W, rnd(i + 1) * H, 1.5, 'rgba(255,255,255,.5)'); circ(g, 540, 960, 420, '#1e5aa8'); g.save(); g.beginPath(); g.arc(540, 960, 420, 0, TAU); g.clip(); for (let i = 0; i < 320; i++) { const x = 120 + rnd(i) * 840, y = 540 + rnd(i + 1) * 840; if (Math.sin(x / 90) + Math.cos(y / 120) > .4) rr(g, x, y, 34, 34, 0, rnd(i + 2) > .5 ? '#d8c890' : '#4a9a4a'); if (rnd(i + 5) > .93) rr(g, x, y, 34, 34, 0, '#f2f4f6'); } g.fillStyle = rg(g, 420, 820, 50, 520, [[0, 'rgba(255,255,255,.15)'], [1, 'rgba(0,0,20,.45)']]); g.fillRect(0, 0, W, H); g.restore(); g.beginPath(); g.arc(540, 960, 432, 0, TAU); g.lineWidth = 14; g.strokeStyle = 'rgba(90,160,240,.5)'; g.stroke(); }
function tpPill(c, title, kicker, x = 540, y = 360) { c.save(); c.font = `700 56px ${ML}`; const w = Math.max(c.measureText(title).width, 200) + 90; c.fillStyle = 'rgba(20,20,26,.6)'; c.beginPath(); c.ellipse(x, y, w / 2, 80, 0, 0, TAU); c.fill(); if (kicker) { rr(c, x - 60, y - 70, 120, 26, 13, '#e8a030'); text(c, kicker, x, y - 57, 18, '#2a1a0a', { font: 'Helvetica,Arial', weight: '700' }); } text(c, title, x, y + 10, 56, '#ffffff', { weight: '700' }); c.restore(); }
STYLE.places = { river: ['River valley', tpRiver, 0], desert: ['Dry desert', tpDesert, 0], snow: ['Snow peaks', tpSnow, 0], clouds: ['Monsoon clouds', tpClouds, 0], globe: ['Blocky globe', tpGlobe, 0] };
STYLE.castList = [['fisher', 'Fisherman', 'river'], ['farmer', 'Farmer', 'river'], ['woman', 'Villager', 'desert'], ['boy', 'Boy', 'river'], ['traveller', 'Traveller', 'snow']];
STYLE.cover = g => { tpRiver(g); tpPill(g, 'സോമാലയ', 'PART 2', 540, 640); tpPerson(g, 180, 1130, 55, STYLE.cast.fisher); };
