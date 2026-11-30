// style.js – POSTER FRAME: the story plays inside a framed card that floats on a sunset-sea backdrop, with a fixed
// hand-lettered title line under it for the whole reel. Inside: simple flat illustrations with big round eyes,
// faded with a warm vintage ochre wash. Our own characters.
'use strict';
const PF_CARD = { x: 160, y: 150, w: 760, h: 1340 };   // the inner card: compose shots inside this area
const STYLE = {
  id: 'posterframe', name: 'Poster Frame Reels', tagline: 'story in a framed card · sunset backdrop · lettered title · vintage wash',
  caption: { y: 1400, size: 34, color: '#fff8e8', mode: 'plain', shadow: 'rgba(40,30,10,.85)', weight: 600, maxW: 680 },
  grade: { warm: .1, glow: .1, vignette: .2, grain: .06, tint: 'rgba(214,196,120,.38)', tintOp: 'multiply' },
  ui: { bg: '#2a2030', head: '#3a3a6a', title: '#f2d080', shade: '30,24,40' },
  castFrame: { y: 700, s: 120, crop: [240, 320, 600, 1100] },
  frameTitle: 'ചില സ്നേഹങ്ങൾ മരിക്കില്ല..',
  castNote: 'simple flat people · big round eyes · vintage wash',
  placeNote: 'rooms with barred windows, verandas, lanes, rain · inside the card',
};
// the frame drawn over every shot (after the grade): sunset sky + sea around the card, the lettered title
STYLE.overlay = (c, t) => {
  const { x, y, w, h } = PF_CARD; c.save(); c.globalAlpha = 1; c.filter = "none";
  c.beginPath(); c.rect(0, 0, W, H); c.roundRect(x, y, w, h, 6); c.clip('evenodd');
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#24346a'], [.45, '#5a5a8a'], [.62, '#e8a070'], [.7, '#c87850'], [1, '#6a3a3a']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) ell(c, rnd(i) * W, 80 + rnd(i + 1) * 700, 120 + rnd(i + 2) * 120, 14 + rnd(i + 3) * 16, 'rgba(255,220,200,.12)');
  for (let k = 0; k < 30; k++) line(c, rnd(k) * W, 1350 + k * 18, rnd(k) * W + 120, 1350 + k * 18, 3, 'rgba(255,220,180,.12)');
  for (let i = 0; i < 6; i++) { const bx = (t * 30 + i * 190) % 1200 - 60, by = 300 + rnd(i) * 300; c.beginPath(); c.moveTo(bx - 10, by); c.quadraticCurveTo(bx - 5, by - 6, bx, by); c.quadraticCurveTo(bx + 5, by - 6, bx + 10, by); c.lineWidth = 2; c.strokeStyle = 'rgba(40,30,40,.6)'; c.stroke(); }
  c.restore();
  c.save(); c.lineWidth = 6; c.strokeStyle = 'rgba(250,240,220,.85)'; c.strokeRect(PF_CARD.x - 3, PF_CARD.y - 3, PF_CARD.w + 6, PF_CARD.h + 6);
  const tt = (typeof CONFIG !== 'undefined' && CONFIG.frameTitle) || STYLE.frameTitle;
  c.translate(540, 1640); c.rotate(-.03); text(c, tt, 0, 0, 64, '#f6d890', { font: '"Chalkboard SE","Marker Felt","Malayalam Sangam MN",sans-serif', weight: '700', shadow: 'rgba(60,20,10,.7)', blur: 10 }); c.restore();
};
function pfPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#6a4430', top = o.top || '#7aa0a8', low = o.low || top, hair = o.hairCol || '#1a120c', neckY = y + 1.0 * s, hipY = neckY + 2.0 * s, footY = hipY + 1.9 * s;
  ell(c, x, footY + .05 * s, .9 * s, .14 * s, 'rgba(0,0,0,.2)');
  for (const d of [-1, 1]) rr(c, x + d * .3 * s - .14 * s, hipY, .28 * s, footY - hipY, .12 * s, o.legs || sk);
  if (o.dress) { c.fillStyle = o.dress; c.beginPath(); c.moveTo(x - .6 * s, neckY + .1 * s); c.lineTo(x + .6 * s, neckY + .1 * s); c.lineTo(x + .85 * s, footY - .4 * s); c.lineTo(x - .85 * s, footY - .4 * s); c.fill(); }
  else rr(c, x - .55 * s, hipY - .2 * s, 1.1 * s, .8 * s, .1 * s, low);
  rr(c, x - .6 * s, neckY, 1.2 * s, hipY - neckY + .1 * s, [.4 * s, .4 * s, .15 * s, .15 * s], top);
  if (o.shawl) { c.fillStyle = o.shawl; c.beginPath(); c.moveTo(x - .62 * s, neckY + .1 * s); c.lineTo(x + .1 * s, neckY + .1 * s); c.lineTo(x + .65 * s, hipY + .4 * s); c.lineTo(x + .2 * s, hipY + .5 * s); c.lineTo(x - .62 * s, neckY + .8 * s); c.fill(); }
  const A = o.arms || [[-.12, -.04], [.12, .04]];
  for (const d of [-1, 1]) { const [a1, a2] = A[d > 0 ? 1 : 0], sx = x + d * .6 * s, sy = neckY + .25 * s, ex = sx + Math.sin(a1) * .95 * s, ey = sy + Math.cos(a1) * .95 * s, hx = ex + Math.sin(a2) * .85 * s, hy = ey + Math.cos(a2) * .85 * s; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = .26 * s; c.strokeStyle = sk; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); if (o.hold && d > 0) o.hold(c, hx, hy); }
  if (o.hair === "long") { c.fillStyle = hair; c.beginPath(); c.ellipse(x, y - .15 * s, 1.02 * s, 1.0 * s, 0, 0, TAU); c.fill(); c.beginPath(); c.roundRect(x - 1.05 * s, y - .3 * s, .42 * s, 2.0 * s, .2 * s); c.roundRect(x + .63 * s, y - .3 * s, .42 * s, 2.0 * s, .2 * s); c.fill(); }
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .92 * s, 1.0 * s, 0, 0, TAU); c.fill();
  c.fillStyle = hair; c.beginPath(); c.ellipse(x, y - .35 * s, .95 * s, .72 * s, 0, Math.PI, 0); if (o.hair === 'long') { c.quadraticCurveTo(x + .45 * s, y - .6 * s, x, y - .66 * s); c.quadraticCurveTo(x - .45 * s, y - .6 * s, x - .95 * s, y - .35 * s); } c.fill();
  if (o.hair === 'grey') { c.fillStyle = '#cfc8b8'; c.beginPath(); c.ellipse(x, y - .4 * s, .95 * s, .62 * s, 0, Math.PI, 0); c.fill(); }
  const open = o.open == null ? 1 : o.open, sm = o.smile || 0;
  for (const d of [-1, 1]) { const ex = x + d * .34 * s, ey = y + .02 * s; if (open > .2) { circ(c, ex, ey, .22 * s * Math.min(1, open + .2), '#f8f2e4'); circ(c, ex + (o.lookX || 0) * .06 * s, ey + .02 * s, .1 * s, '#1a100a'); } else { c.beginPath(); c.arc(ex, ey, .16 * s, .2, Math.PI - .2); c.lineWidth = .05 * s; c.strokeStyle = '#1a100a'; c.stroke(); } }
  c.beginPath(); c.arc(x, y + .5 * s + (sm < 0 ? .2 * s : 0), .2 * s, sm < 0 ? Math.PI * 1.2 : Math.PI * .2, sm < 0 ? Math.PI * 1.8 : Math.PI * .8); c.lineWidth = .05 * s; c.strokeStyle = '#3a1a10'; c.stroke();
  if (o.talk) ell(c, x, y + .6 * s, .12 * s, .04 * s + .1 * s * o.talk, '#3a1410');
  if (o.bindi) circ(c, x, y - .35 * s, .06 * s, o.bindi); if (o.earring) for (const d of [-1, 1]) circ(c, x + d * .9 * s, y + .3 * s, .06 * s, '#e8c060');
  if (o.tear) ell(c, x + .34 * s, y + .28 * s + (o.tear % 1) * .3 * s, .05 * s, .08 * s, 'rgba(210,235,255,.9)');
}
STYLE.draw = (c, x, y, s, look, o) => pfPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  her: { skin: '#6a4430', hair: 'long', top: '#e8c040', dress: '#3a3a3a', shawl: '#c8a030', earring: 1, bindi: '#2a1a10' },
  him: { skin: '#5a3a28', top: '#7aa0a8', low: '#3a4a5a' },
  mother: { skin: '#6a4430', hair: 'long', top: '#7a5a8a', dress: '#7a5a8a', bindi: '#c0392b' },
  grandfather: { skin: '#5a3a28', hair: 'grey', top: '#e8e2d0', low: '#e8e2d0' },
  friend: { skin: '#6a4430', top: '#c87a5a', low: '#3a3a4a' },
};
// ---------- places (compose for the card area x 160–920) ----------
function pfRoom(g) { g.fillStyle = '#e8e4c8'; g.fillRect(0, 0, W, H); rr(g, 560, 160, 320, 420, 0, '#3a3020'); for (let k = 0; k < 5; k++) line(g, 590 + k * 60, 160, 590 + k * 60, 580, 10, '#2a2418'); g.fillStyle = '#6a9a4a'; g.fillRect(575, 420, 290, 150); g.fillStyle = '#5a4030'; g.fillRect(0, 1250, W, 670); rr(g, 160, 1050, 420, 220, 6, '#7a5a3a'); }
function pfVeranda(g) { g.fillStyle = '#d8d4b0'; g.fillRect(0, 0, W, H); for (const px of [240, 840]) rr(g, px - 30, 0, 60, 1300, 4, '#f2eedc'); rr(g, 160, 0, 760, 80, 0, '#5a4030'); g.fillStyle = '#3a5a3a'; g.fillRect(300, 600, 480, 400); for (let i = 0; i < 4; i++) palm(g, 340 + i * 120, 1000, 300, '#2a3a2a', 0); g.fillStyle = '#8a3a2a'; g.fillRect(0, 1250, W, 670); for (let k = 0; k < 6; k++) rr(g, 200 + k * 120, 1000, 40, 240, 6, '#6a4a30'); }
function pfLane(g) { g.fillStyle = '#c8d8a8'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) palm(g, 180 + i * 130, 1100, 400 + rnd(i) * 200, '#4a6a3a', (rnd(i) - .5) * .3); g.fillStyle = '#7a9a4a'; g.fillRect(0, 1100, W, 820); g.fillStyle = '#b8945a'; g.beginPath(); g.moveTo(480, 1100); g.lineTo(600, 1100); g.lineTo(820, H); g.lineTo(260, H); g.fill(); }
function pfNight(g) { g.fillStyle = '#2a3a3a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) palm(g, 200 + i * 160, 1150, 450, '#162020', 0); rr(g, 300, 1100, 480, 140, 4, '#3a2a20'); for (let k = 0; k < 8; k++) rr(g, 310 + k * 60, 1030, 14, 80, 0, '#3a2a20'); circ(g, 760, 360, 50, '#e8e4c0'); }
function pfDoor(g) { g.fillStyle = '#e2dcc0'; g.fillRect(0, 0, W, H); rr(g, 330, 500, 420, 760, 4, '#5a3a22'); line(g, 540, 500, 540, 1260, 6, '#3a2414'); for (let k = 0; k < 6; k++) line(g, 340, 560 + k * 110, 740, 560 + k * 110, 4, 'rgba(0,0,0,.2)'); g.fillStyle = '#6a4a30'; g.fillRect(0, 1260, W, 660); }
function pfRain(g) { pfLane(g); g.fillStyle = 'rgba(60,80,80,.35)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 180; i++) { const x = rnd(i) * W, y = rnd(i + 1) * H; line(g, x, y, x - 8, y + 40, 2, 'rgba(230,240,240,.5)'); } }
STYLE.places = { room: ['Room', pfRoom, 0], veranda: ['Veranda', pfVeranda, 0], lane: ['Lane', pfLane, 0], night: ['Night', pfNight, 0], door: ['Closed door', pfDoor, 0], rain: ['Rain', pfRain, 0] };
STYLE.castList = [['her', 'Her', 'room', { smile: .4 }], ['him', 'Him', 'veranda', { smile: .5 }], ['mother', 'Amma', 'room', { smile: .3 }], ['grandfather', 'Appooppan', 'veranda', { smile: .4 }], ['friend', 'Friend', 'lane', { smile: .5 }]];
STYLE.cover = g => { g.fillStyle = lg(g, 0, 0, 0, H, [[0, "#24346a"], [.5, "#7a6a8a"], [.62, "#e8a070"], [1, "#6a3a3a"]]); g.fillRect(0, 0, W, H); g.save(); g.translate(540, 1010); g.scale(.66, .66); g.translate(-540, -960); pfRoom(g); pfPerson(g, 420, 840, 110, F(STYLE.cast.her, { smile: .3, lookX: .6 })); pfPerson(g, 700, 820, 110, F(STYLE.cast.him, { smile: .5, lookX: -.6, arms: [[-.12, -.04], [-2.6, -2.9]] }));  STYLE.overlay(g, 2); g.restore(); };
