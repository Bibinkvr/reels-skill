// story.js – THE ONLY FILE YOU WRITE PER REEL. Example: a 24-second demo in the flat cinematic style ("the gold").
// People: person2(c, x, y, s, CINE.preset, {expression/pose}) · places: stageBG, roomBG, rainHouseBG… (cinema.js)
'use strict';
const CONFIG = { file: 'demo', title: 'പൊന്ന്', titleEn: 'The Gold', subtitle: 'a cinema reel', footer: '' };
const DUR = 24;          // voice length + ~4 s for the end title
const CAP_Y = 330;       // captions sit near the top in this style (y of the caption block)

// ---------- cast: pick presets once, reuse them everywhere ----------
const BRIDE = CINE.bride, DAD = CINE.father, MOM = CINE.mother;

// ---------- shots: function(c, lt, p) → lt = seconds into the shot, p = 0..1 progress ----------
function s1(c, lt, p) {   // extreme close-up: layered bridal gold, slow tilt down, sparkles
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#5a1838'], [1, '#2a0a1c']]); c.fillRect(0, 0, W, H);
  cam(c, 1.25 - .1 * smooth(p), 540, lerp(820, 980, smooth(p)), () => { body(c, 540, 220, 330, F(BRIDE, { arms: 'down' })); goldNecklace(c, 540, 520, 1.2, lt); });
  sparkleFx(c, lt, [[420, 760], [700, 900], [560, 1180], [360, 1050]]);
}
function s2(c, lt, p) {   // close-up: the bride, petals falling, flower-wall bokeh
  c.drawImage(cached('stage', stageBG, 28), 0, 0);
  cam(c, 1.0 + .06 * smooth(p), 540, 960, () => person2(c, 540, 820, 210, BRIDE, { smile: .3, open: blinkAmt(lt, 3), lookX: .2, tilt: Math.sin(lt * .8) * .02 }));
  petalsFx(c, lt, 26);
}
function s3(c, lt, p) {   // medium: father, hands on hips, the price tag swings in
  c.drawImage(cached('stage', stageBG, 28), 0, 0);
  const tag = ss(.5, 1.3, lt);
  cam(c, 1.0 + .04 * smooth(p), 540, 960, () => { person2(c, 540, 700, 170, DAD, { arms: 'hips', smile: .2, talk: talkM(lt, .2, 1.4), open: blinkAmt(lt, 5) }); if (tag > 0) priceTag(c, 540, lerp(500, 1250, tag), 1.4, '₹20,00,000', 'സ്ത്രീധനം', Math.sin(lt * 3) * .08 * (1.2 - tag)); });
  petalsFx(c, lt, 12);
}
function s4(c, lt, p) {   // wide: home at night in the rain
  c.drawImage(cached('rainHouse', rainHouseBG, 2), 0, 0);
  cam(c, 1.05 + .06 * smooth(p), 540, 1000, () => c.drawImage(cached('rainHouse', rainHouseBG, 2), 0, 0));
  rainFx(c, lt);
}
function s5(c, lt) { bigNumber(c, lt, '₹18,000', '/ മാസം', { coin: 1 }); }   // the graphic beat: a number says it all
function s6(c, lt) {   // title
  c.drawImage(cached('room', roomBG, 24), 0, 0); c.fillStyle = `rgba(10,4,4,${.4 + .3 * ease(clamp(lt / 1.5))})`; c.fillRect(0, 0, W, H);
  const a = ease(clamp((lt - .4) / .8)); c.globalAlpha = a;
  text(c, CONFIG.title, 540, 820, 120, '#f2d27a', { shadow: 'rgba(0,0,0,.6)', blur: 20 }); text(c, CONFIG.titleEn, 540, 960, 54, '#fff', { font: 'Helvetica,Arial', weight: '500' });
  text(c, CONFIG.subtitle, 540, 1025, 34, 'rgba(255,255,255,.8)', { font: 'Georgia,serif', weight: 'italic' }); text(c, CONFIG.footer, 540, 1800, 28, 'rgba(255,255,255,.6)', { font: 'Helvetica,Arial', weight: 'normal' });
  c.globalAlpha = 1;
}

// [start, end, shotFn, crossfadeIn, memory?]
const SHOTS = [[0, 3.5, s1, 0], [3.5, 7.5, s2, .4], [7.5, 12, s3, .3], [12, 16, s4, .5], [16, 20, s5, .3], [20, 24, s6, .8]];
// [start, end, text, dialogue?]
const CAPS = [[.2, 3.0, 'കല്യാണ ദിവസം...'], [3.8, 7.0, 'എല്ലാവരുടെയും കണ്ണ് പെണ്ണിന്റെ പൊന്നിലായിരുന്നു.'], [7.8, 11.4, '“ഇരുപത് ലക്ഷം... അത് കുറവാ.”', 1], [12.3, 15.4, 'അന്ന് രാത്രി മഴ നിന്നില്ല.'], [16.3, 19.4, 'അവളുടെ ശമ്പളം... മാസം പതിനെട്ടായിരം.']];

function SOUND(fx, S, E, L, dur) {
  const { chime, babble, laughs, bed, thud, bangles, wind } = fx;
  chime(S(0) + .3, 4, .004); bangles(S(0) + 1.2, .01);
  babble(S(1), E(2), .006); laughs(S(1) + .5, E(1), .004);
  bed(S(3), E(3), { f: 3000, gain: .016, lfo: .4, depth: .3 }); thud(S(3) + .5, .01);   // rain, distant thunder
  wind(S(4), dur, .004);
}
