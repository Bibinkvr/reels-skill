# Library reference

Every helper you can call from story.js. cinema.js is the flat cinematic look (use it for people and places); library.js and engine.js are shared drawing basics (lg, rg, rr, circ, ell, line, poly, text, cam, cached, warmGlow, smooth, ss, ease, blinkAmt, talkM, F) plus older storybook props you may reuse (tumbler, steam, schoolBag, bus, tyre, phone…). Coordinates are on the 1080×1920 canvas.

## cinema.js

```
const SKIN …
const HAIR …
cface(c, x, y, s, o = {})
hairTop(c, x, y, s, st, hc, P)
braidFront(c, x, y, s, hc = HAIR.black, side = 1, len = 4.6)
bunBack(x, y, s, hc = HAIR.black)
body(c, x, y, s, o = {})
seg(c, x1, y1, x2, y2, w, col)
person2(c, x, y, s, look, o = {})
const CINE …
stageBG(g)                                                 // wedding stage: flower wall, gold arch, purple carpet
roomBG(g, o = {})                                          // warm brown home interior: holy picture, wall clock, a lamp glow
rainHouseBG(g)                                             // a lit two-storey house at night in heavy rain (add rainFx in the shot)
garageBG(g)                                                // bus workshop: shutters, a red sign, a red bus side
hospitalBG(g)
kitchenBG(g)
churchBG(g)
townBG(g)
crowdBG(g, o = {})
bedroomBG(g)
verandaRainBG(g)
priceTag(c, x, y, s, big, small, sway = 0)                 // a gold price tag on a string
bigNumber(c, lt, big, small, o = {})                       // full-frame graphic: a big figure on deep red (salary, dowry, years)
petalsFx(c, lt, n = 24, cols = ['#e83a6a', '#f2a03a', '#f6e0e8'])
rainFx(c, lt, n = 140, a = .45)
sparkleFx(c, lt, pts)
goldNecklace(c, x, y, s, t)                                // layered Kerala bridal gold, for jewellery close-ups
plateFx(c, x, y, s)
```

## engine.js

```
const W …
clamp(v, a = 0, b = 1)
lerp(a, b, t)
ease(t)
rnd(i)
rr(c, x, y, w, h, r, fill)
circ(c, x, y, r, fill)
ell(c, x, y, rx, ry, fill, rot = 0)
line(c, x1, y1, x2, y2, w, col)
poly(c, p, fill)
lg(c, x0, y0, x1, y1, stops)
rg(c, x, y, r0, r1, stops)
cam(c, z, cx, cy, fn)
text(c, s, x, y, size, col, o = {})
cached(key, fn, blur = 0)
face(c, x, y, r, o)
head(c, x, y, r, o)
person(c, o)
palm(c, x, y, h, col, lean = 0)
nokia(c, x, y, s, o = {})
card(c, x, y, s, o = {})
finger(c, x, y, s, rot = -.5)
coin(c, x, y, R, rot = 0)
flakes(c, x, y, t, n, sc = 1)
newspaper(c, x, y, s, o = {})
tumbler(c, x, y, s)
doily(c, x, y, R, sy = 1)
clock(c, x, y, R, hh, mm)
calendarPage(c, x, y, s, label, start)
calendar(c, x, y, s, label, start = 4)
tvSet(c, x, y, s, t = 0)
verandaBG(c, o = {})
interiorBG(c)
kitchenBG(c)
```

## library.js

```
smooth(t)
ss(a, b, t)
blinkAmt(t, seed = 0)
talkM(lt, a, b)
F(a, b)
warmGlow(c, x, y, r, a = .35)
shoulders(c, x, y, s, o = {})                              // bust below the face: x,y = between the eyes
uniBust(c, x, y, s, w = 1.5)
rhand(c, x, y, s, rot, P = SK, o = {})                     // a hand: x,y = palm centre, fingers point along -y before rotation
limb(c, x, y, a1, l1, a2, l2, w, col, top)                 // angles from straight down (+ = towards +x)
kid(c, x, y, s, o = {})
tumbler(c, x, y, s, fill = '#a86a3a')                      // steel glass, y = bottom
steam(c, x, y, t, s = 1)
pazhampori(c, x, y, s, rot = 0)
schoolBag(c, x, y, s, rot = 0)
konnaBunch(c, x, y, s, sway)                               // drooping golden shower flowers
nilavilakku(c, x, y, s, t)                                 // brass lamp, y = base
hen(c, x, y, s, t)
bellPlate(c, x, y, s, swing, ring)                         // school bell: a piece of rail hanging from a hook
classroomBG(g)
schoolExt(g)
yardBG(g, o = {})                                          // home yard, coconut trees, low warm sun (o.morning / o.evening)
houseFront(g, o = {})                                      // tiled house with a veranda and red oxide steps
homeInside(g)
houseFrontMini(c, x, y)                                    // just the doorway and steps at the left of the yard
football(c, x, y, r, rot = 0)
tear(c, x, y, s, u)
coinFive(c, x, y, R)
egret(c, x, y, s, t)                                       // white kotti stepping
crow(c, x, y, s, t)
squirrel(c, x, y, s, t)                                    // palm squirrel on a trunk, head up
groundBG(g, o = {})                                        // dusty village ground, bamboo goal, palms, harvested paddy beyond
fieldBG(g)                                                 // harvested paddy: stubble rows, haystacks, temple far away
nightRoom(g)                                               // my room at night: dark wall, moonlit window
mangoTree(c, x, y, s, t, fall)                             // y = ground at the trunk
thodiBG(g, o = {})                                         // the big shady backyard behind Achu's house
saree(c, x0, y0, x1, y1, col, border, t, sag = 30)         // a saree hung between two points
bananaLeaf(c, x, y, s, rot)
stick(c, x0, y0, x1, y1, w = 12)
kaliveedu(c, x, y, s, t, b = 1, ghost = 0)                 // the play house: stick frame, saree walls, banana-leaf roof, two rooms. b = how far built
phone(c, x, y, s, fill)                                    // a modern phone, fill(c) draws the screen content in a 360x760 box at 0,0
worldMap(c, t, a)                                          // soft sepia map with Kerala and five glowing dots
packet(c, x, y, s)
teddy(c, x, y, s)
baby(c, x, y, s)
bus(c, x, y, s)
gate(c, x, y, s)
windowBars(c, a = 1)
shirtFold(c, x, y, s, col = '#6a8ac8')                     // a folded new shirt
shopBG(g)                                                  // town street with a cloth shop window
stickH(len, ang)
rcCar(c, x, y, s, t)
rcBox(c, x, y, s)
tyre(c, x, y, r, rot = 0, bike = 0)
pambaram(c, x, y, s, t)
dubaiBG(g)                                                 // office at night: glass window over a lit skyline
flatBG(g)                                                  // our flat in Dubai
const CAST …
const DRESS …
bust(c, x, y, s, face, dress, o = {})
ammaBun(x, y, s)
longHairBack(c, x, y, s)
bedTop(c, lt, x, y, s, face, o = {})                       // someone lying in bed seen from above, sheet up to the chin (o.sheet 0.3–0.9)
easyChair(c, lt, face, paper = 0, o = {})                  // a man in a wooden easy chair on the veranda, newspaper raised by `paper` 0..1
titleCard(c, lt, bg, line2)                                // the end title: CONFIG.title / titleEn / subtitle, plus an optional call-to-action line
```

