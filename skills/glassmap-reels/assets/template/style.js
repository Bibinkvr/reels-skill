// style.js – GLASS MAP: calm 3D terrain flyovers for infrastructure and place explainers. Misty green hills and forests
// seen from above, roads and route lines drawn on the land, frosted-glass info cards with a blue highlight word,
// toggle switches, number cards, small clean captions with blue words. Our own terrain art (no real map imagery).
'use strict';
const STYLE = {
  id: 'glassmap', name: 'Glass Map Reels', tagline: '3D terrain flyovers · route lines · frosted-glass cards · blue words',
  caption: { y: 1500, size: 36, color: '#2a2e34', hi: '#2a6ad8', mode: 'pill', box: 'rgba(246,248,250,.92)', weight: 700, shadow: null, maxW: 800 },
  grade: { warm: 0, glow: .08, vignette: .2, vigCol: '30,40,40', grain: .03 },
  ui: { bg: '#2a3a36', head: '#3a4e48', title: '#f4f8fa', shade: '30,40,38' },
  castFrame: { y: 700, s: 130, crop: [220, 320, 640, 1100] },
  castNote: 'small figures for local voices · cards do most of the talking',
  placeNote: 'misty hills, forest roads, ghat bends, valleys, the plain',
};
function gmPerson(c, x, y, s, o = {}) {
  const sk = o.skin || '#a8703e', cl = o.cloth || '#e8e6e0', neckY = y + .95 * s;
  rr(c, x - .9 * s, neckY, 1.8 * s, 3 * s, [.7 * s, .7 * s, 0, 0], cl); rr(c, x + .1 * s, neckY + .3 * s, .8 * s, 2.7 * s, [0, .5 * s, 0, 0], 'rgba(0,0,0,.08)');
  rr(c, x - .2 * s, y + .6 * s, .4 * s, .5 * s, .1 * s, sk);
  c.fillStyle = sk; c.beginPath(); c.ellipse(x, y, .82 * s, .98 * s, 0, 0, TAU); c.fill();
  c.fillStyle = o.hairCol || '#2a2018'; if (o.long) rr(c, x - .95 * s, y - .5 * s, 1.9 * s, 2.1 * s, .6 * s, o.hairCol || '#2a2018'); c.beginPath(); c.ellipse(x, y - .38 * s, .86 * s, .66 * s, 0, Math.PI, 0); c.fill(); if (o.long) { c.fillStyle = sk; c.beginPath(); c.ellipse(x, y + .1 * s, .72 * s, .85 * s, 0, 0, TAU); c.fill(); }
  for (const d of [-1, 1]) circ(c, x + d * .3 * s, y + .05 * s, .08 * s, '#1a1410'); if (o.cap) { rr(c, x - .9 * s, y - .62 * s, 1.8 * s, .3 * s, .1 * s, o.cap); rr(c, x - .7 * s, y - 1.05 * s, 1.4 * s, .5 * s, .2 * s, o.cap); } if (o.specs) for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * .3 * s, y + .05 * s, .2 * s, 0, TAU); c.lineWidth = .04 * s; c.strokeStyle = '#2a2a2a'; c.stroke(); }
  if (o.moustache) { c.fillStyle = o.moustache; c.beginPath(); c.ellipse(x, y + .45 * s, .22 * s, .05 * s, 0, 0, TAU); c.fill(); }
  c.beginPath(); c.arc(x, y + .42 * s, .16 * s, .2 * Math.PI, .8 * Math.PI); c.lineWidth = .045 * s; c.strokeStyle = '#4a2a1a'; c.stroke();
  if (o.talk) ell(c, x, y + .52 * s, .1 * s, .03 * s + .07 * s * o.talk, '#4a1a10');
}
STYLE.draw = (c, x, y, s, look, o) => gmPerson(c, x, y, s, F(look, o));
STYLE.cast = {
  local: { skin: '#9a6440', cloth: '#e8e6e0', moustache: '#2a2018' },
  driver: { skin: '#8a5a38', cloth: '#5a7aa8', moustache: '#2a2018', hairCol: '#6a6460' },
  officer: { skin: '#a8703e', cloth: '#d8c8a0', cap: '#5a5a48', moustache: '#2a2018' },
  student: { skin: '#b07848', cloth: '#7aa0c8', long: 1, specs: 1 },
};
// ---------- terrain ----------
function gmTerrain(g, o = {}) {
  const sky = o.sky || ['#b8c4c8', '#dfe4e2']; g.fillStyle = lg(g, 0, 0, 0, 700, [[0, sky[0]], [1, sky[1]]]); g.fillRect(0, 0, W, H);
  for (let r = 0; r < 7; r++) { const y0 = 420 + r * 210, col = ['#8aa0a0', '#7a948a', '#6a8a78', '#5a8068', '#4e765c', '#446c52', '#3a6248'][r]; g.fillStyle = col; g.beginPath(); g.moveTo(0, y0 + 80); for (let x = 0; x <= W; x += 40) g.lineTo(x, y0 - Math.abs(Math.sin(x / (160 + r * 30) + r * 1.7)) * (90 + r * 20) - Math.sin(x / 70 + r) * 10); g.lineTo(W, H); g.lineTo(0, H); g.fill(); for (let i = 0; i < 40 + r * 25; i++) { const tx = rnd(r * 300 + i) * W, ty = y0 + rnd(r * 300 + i + 1) * 260 - 40, ts = (1 + r * .5) * (3 + rnd(i) * 4); poly(g, [tx - ts, ty, tx, ty - ts * 2.6, tx + ts, ty], i % 3 ? '#2e5a3e' : '#3e6a48'); } }
  const mo = o.mist == null ? .35 : o.mist; g.fillStyle = lg(g, 0, 0, 0, 760, [[0, `rgba(230,236,234,${mo})`], [.8, `rgba(230,236,234,${mo})`], [1, 'rgba(230,236,234,0)']]); g.fillRect(0, 0, W, 760); g.fillStyle = lg(g, 0, 400, 0, 900, [[0, 'rgba(230,236,234,.5)'], [1, 'rgba(230,236,234,0)']]); g.fillRect(0, 400, W, 500);
}
// a road or route drawn over the terrain: pts in screen coords, u = how much is drawn (0..1)
function gmRoute(c, pts, u = 1, col = '#f0b090', w = 10) { let total = 0; const L = []; for (let i = 1; i < pts.length; i++) { L.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); total += L[i - 1]; } let left = total * clamp(u); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let hx = pts[0][0], hy = pts[0][1]; for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / L[i - 1]); hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); c.lineTo(hx, hy); left -= L[i - 1]; } c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = w + 10; c.strokeStyle = 'rgba(255,255,255,.35)'; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); return [hx, hy]; }
// frosted-glass card with a small kicker, a big title and an optional blue word
function gmCard(c, x, y, title, kicker, opt = {}) { c.save(); c.font = `700 ${opt.size || 52}px ${ML}`; const tw = Math.max(c.measureText(title).width, 240) + 80, h = (opt.size || 52) * (kicker ? 2.4 : 1.8); c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 24; rr(c, x - tw / 2, y - h / 2, tw, h, 22, 'rgba(248,250,252,.9)'); c.shadowBlur = 0; if (kicker) text(c, kicker, x, y - h / 2 + 34, 22, '#4a5058', { weight: '600' }); text(c, title, x, y + (kicker ? 18 : 2), opt.size || 52, opt.blue ? '#2a6ad8' : '#22262c', { weight: '700', font: opt.serif ? 'Georgia,serif' : undefined, ...(opt.serif ? { weight: 'italic 600' } : {}) }); c.restore(); }
function gmLabel(c, x, y, txt) { circ(c, x, y, 8, '#ffffff'); c.font = `600 22px ${ML}`; const w = c.measureText(txt).width + 30; rr(c, x - w / 2, y - 60, w, 40, 20, 'rgba(248,250,252,.92)'); text(c, txt, x, y - 40, 22, '#22262c', { weight: '600' }); line(c, x, y - 20, x, y - 6, 2, 'rgba(255,255,255,.8)'); }
function gmToggle(c, x, y, label, on) { rr(c, x - 260, y - 50, 520, 100, 24, 'rgba(248,250,252,.92)'); text(c, label, x - 70, y + 2, 40, '#22262c', { weight: '700' }); rr(c, x + 140, y - 22, 90, 44, 22, on ? '#2a6ad8' : '#c8ccd0'); circ(c, on ? x + 208 : x + 162, y, 18, '#ffffff'); }
function gmBigNum(c, x, y, num, unit, label) { rr(c, x - 150, y - 90, 300, 180, 22, 'rgba(248,250,252,.92)'); text(c, label, x, y - 52, 20, '#4a5058', { weight: '600' }); text(c, num, x - 20, y + 20, 72, '#e8603a', { font: 'Helvetica,Arial', weight: '700' }); text(c, unit, x + 62, y + 30, 26, '#4a5058', { font: 'Helvetica,Arial', weight: '600' }); }
const GM_ROAD = [[-40, 1200], [200, 1150], [420, 1180], [620, 1120], [800, 1150], [1120, 1080]];
function gmHills(g) { gmTerrain(g); }
function gmForestRoad(g) { gmTerrain(g, { mist: .25 }); gmRoute(g, GM_ROAD, 1, '#e8c8a8', 14); }
function gmGhat(g) { gmTerrain(g, { mist: .2 }); const pts = []; for (let i = 0; i <= 260; i++) { const u = i / 260; pts.push([540 + Math.sin(u * Math.PI * 7) * 220 * (1 - u * .4), 1760 - u * 1060]); } gmRoute(g, pts, 1, '#c8c4bc', 12); }
function gmValley(g) { gmTerrain(g, { sky: ['#a8b8c0', '#d8e0e0'], mist: .45 }); g.fillStyle = 'rgba(80,140,220,.55)'; g.beginPath(); g.moveTo(0, 1000); g.quadraticCurveTo(400, 1150, 1080, 1300); g.lineTo(1080, 1360); g.quadraticCurveTo(400, 1210, 0, 1060); g.fill(); }
function gmPlain(g) { g.fillStyle = lg(g, 0, 0, 0, H, [[0, '#dfe4e2'], [1, '#b8c4c0']]); g.fillRect(0, 0, W, H); }
STYLE.places = { hills: ['Misty hills', gmHills, 0], road: ['Forest road', gmForestRoad, 0], ghat: ['Ghat bends', gmGhat, 0], valley: ['River valley', gmValley, 0], plain: ['Plain card', gmPlain, 0] };
STYLE.castList = [['local', 'Local voice', 'hills', { smile: .4 }], ['driver', 'Lorry driver', 'ghat'], ['officer', 'Officer', 'plain'], ['student', 'Student', 'valley']];
STYLE.cover = g => { gmForestRoad(g); gmLabel(g, 240, 1150, 'തുടക്കം'); gmLabel(g, 860, 1140, 'അവസാനം'); gmCard(g, 540, 700, 'എത്ര മണിക്കൂർ?', 'ചുരം കേറി വയനാട്ടിലേക്ക്', { blue: 1 }); gmBigNum(g, 540, 960, '7', 'km', 'ഇടയിൽ കാട്'); };
