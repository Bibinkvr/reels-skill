# Shot recipes – Ink Sketch Reels

Every shot is `function name(c, lt, p)`: `lt` = seconds into the shot, `p` = 0..1 progress. The frame is 1080×1920. Check `STYLE.caption.y` to see where captions sit and keep that band calm.

## The core pattern

```js
function s7(c, lt, p) {   // what the shot shows, in plain words
  c.drawImage(cached('homeBlur', STYLE.places.home[1], 22), 0, 0);                 // 1 place, blurred for depth
  cam(c, 1.0 + .05 * smooth(p), 540, 960, () =>                                     // 2 slow push-in
    STYLE.draw(c, 540, 800, 200, STYLE.cast.mother, { smile: .3, open: blinkAmt(lt, 4), talk: talkM(lt, .3, 2.1) }));
}
```

- `cached(key, fn, blur)` renders a place once; use a unique key per framing. Blur 18–26 behind close-ups, 0–4 for establishing wides.
- `cam(c, zoom, cx, cy, fn)` zooms around (cx, cy). Push-in `1.0 + .05..12 * smooth(p)`; pull-out `1.12 - .1 * smooth(p)`. The visible area at zoom z is `cx ± 540/z`, `cy ± 960/z`.
- Common expression options for `STYLE.draw`: `smile` (−1..1), `talk` (animate with `talkM(lt, from, to)`), `open` (blink with `blinkAmt(lt, seed)`), `lookX`, `worry`/`angry` where the style supports them. Read `style.js` for the full option list of this look.
- Shot sizes: `STYLE.castFrame` gives the medium size (`s`, `y`) that suits this style. Use about 1.6–1.8× that for close-ups and 0.5–0.7× for wides with several people.

## This style

- **Signature balance shot**: `rope` place, the girl centred s 100–120 at y 820 with arms out, swaying (`arms: [[-1.7 + Math.sin(lt) * .3, -1.5], [1.7 + Math.sin(lt) * .3, 1.5]]`).
- **Words appearing**: `handText` lines revealed with `ss(t0, t1, lt)` as globalAlpha or a clip, timed to the voice.
- **Small scenes**: one or two characters (s 70–100) in `kitchen`, `park`, `roof`; keep the frame airy with lots of paper showing.
- **Night version**: `night` place for quiet or sad lines; stars as little ink crosses.
- **Ending**: hold the signature image with the last handwritten line and a small ink heart.

## General lessons

- Keep heads from overlapping in groups; check the 0.6 and 0.9 contact sheets.
- If a hand or prop doesn't clearly do something, leave it out; odd hands read as mistakes.
- One idea per shot. Let important lines hold 2.5–4 s on a face or a single object.
- Cut in the silence between phrases. Quick lists get 1–1.5 s shots with 0.15 s crossfades.
- Never put real people's names, real brands or real logos on signs, cards or screens. Invent ordinary ones.
