# Shot recipes – flat cinematic style

Every shot is `function name(c, lt, p)`: `lt` = seconds into the shot, `p` = 0..1 progress. The frame is 1080×1920. Captions sit near the top (`CAP_Y`, default 330), so keep faces between y 600 and 1300 and keep the top band fairly calm.

## The core pattern

```js
function s7(c, lt, p) {   // what the shot shows, in plain words
  c.drawImage(cached('roomB', roomBG, 24), 0, 0);                                         // 1 place, blurred (bokeh)
  cam(c, 1.0 + .05 * smooth(p), 540, 960, () =>                                            // 2 slow push-in
    person2(c, 540, 800, 200, MOM, { smile: .2, open: blinkAmt(lt, 4), talk: talkM(lt, .3, 2.1), back: bunBack(540, 800, 200) }));
  petalsFx(c, lt, 10);                                                                     // 3 a living layer (petals/rain/sparkle), optional
}
```

- `cached(key, fn, blur)`: blur 20–30 gives the soft out-of-focus backgrounds this style lives on. Use blur 0–4 only for establishing wides (house in rain, church, workshop).
- `person2(c, x, y, s, preset, opts)`: x,y = between the eyes, s = size. Close-up s 190–230 at y 760–860. Medium (waist up, hands visible) s 150–175 at y 640–720. Two people: s 140–160, 420+ px apart.
- Bun hair needs `back: bunBack(x, y, s)` (grey bun: `bunBack(x, y, s, HAIR.grey)`). Braids are drawn in front automatically.

## Expressions (`cface` options, passed through person2)

`smile` −1..1 · `worry` 0..1.3 (sad, scared) · `angry` 0..1 (brows down at the centre) · `talk` 0..1 (animate with `talkM(lt, from, to)`) · `open` (blink with `blinkAmt(lt, seed)`, 0 = eyes closed) · `lookX/lookY` −1..1 · `tilt` radians · `cry: lt * .7` (a tear running down) · `age` 0..1 (lines) · `beard` stubble alpha · `moustache`, `specs`, `nosePin`, `earrings`, `bindi`, `lashes`.

The faces are deliberately calm and a little serious; the drama comes from framing, colour and the words. Big grins are rare: a small `smile: .3` reads as warm.

## Poses and outfits (`body` options, also through person2)

`arms`: `'down'` · `'hips'` (authority, pride) · `'fold'` (stubborn, waiting) · `'wave'` · `'up'` · or custom `[[a1, a2], [a1, a2]]` (angles from straight down, left then right arm). `hold: (c, hx, hy) => …` draws a prop in the right hand (a spanner, a phone, a letter).

`outfit`: `shirtMundu` (with a gold kasavu stripe) · `saree` (pallu with a zari border) · `blouseOnly` · `scrubs` · `overalls` · `banian` · `churidar` · `uniform` · `suit` · `frock`. Recolour with `col`, `col2`, `border`. Extras: `mala` (1 or 2 = layered gold), `cross`, `id: 'Name|Role'` (a lanyard card), `bangles`, `w` (body width, 0.8 for kids).

Never put a real person's name or a real business name on ID cards, signs or tags. Invent ordinary ones.

## Recipes

| Shot | How |
|---|---|
| **Jewellery / object extreme close-up** (opening hook) | dark jewel gradient, `body(...)` big and high, `goldNecklace`, `sparkleFx`, slow tilt with `cam` y moving. |
| **Close-up** (emotion, a line) | `person2` s≈210, blurred place, push-in, petals or rain on top. Change the face slowly: `smile: lerp(.3, -.4, ss(1, 2.5, lt))`. |
| **Medium with a graphic** | person waist-up (`arms: 'hips'`), and a `priceTag(c, x, y, s, '₹…', 'label', sway)` dropping in with `ss`. The tag is the point of the shot. |
| **Desaturated "value" beat** | wrap a person in `c.filter = 'grayscale(1) contrast(1.1)'` with a gold tag in colour on top: the person reduced to a price. |
| **Establishing wide** | `rainHouseBG` / `churchBG` / `garageBG` / `townBG` sharp or lightly blurred + `rainFx(c, lt)`; slow push-in. |
| **Big number** | `bigNumber(c, lt, '₹…', '/ മാസം', { coin: 1 })`. Salary, dowry, years, distance. Hold it 2–3 s; let the voice say the line. |
| **Group / family** | 3–5 `person2` staggered back to front (smaller and higher at the back), as on the cover. |
| **Crowd judging** | `crowdBG` blurred behind a centred person; slow push-in. |
| **Hands / food / object** | flat props: `plateFx`, `tumbler`, `schoolBag`, `phone`, gold; a hand via `rhand(c, x, y, s, rot, SKIN.dusky…)`. |
| **Memory / flashback** | add a 5th item `1` to the SHOTS row (sepia, gate weave). |
| **Title** | the place blurred and darkened, gold title text, crossfade 0.8. |

## Lessons

- The style is flat. Avoid gradients on people (only the built-in side shade). Use gradients for light in the places.
- Keep heads from overlapping in groups; check the 0.6 and 0.9 contact sheets.
- Don't leave the top band busy: captions go there. Bright flower bokeh behind captions is fine as long as it's blurred.
- One graphic idea per shot (a tag, a number, a stamp), never two.
- Timing: cut in the silence between phrases. Quick lists get 1–1.5 s shots; numbers and emotional faces get 2.5–4 s.
