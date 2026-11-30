# Shot recipes – Felt Clay Reels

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

- **Big-head close-up**: `warm` or `blue` backdrop, head s 220–260 at y 860, slow push-in; eyes and lids carry the line.
- **Thought bubble**: a cloud of small circles above the head with an object inside (e.g. two tiny `frameTile` photos).
- **Set wide**: `shelf` or `street`, characters s 70–100 small at the bottom, walls of frames around them.
- **Search montage**: the hero small (s 60) in front of `spot` walls of hundreds of frames; quick cuts.
- **The twist**: switch to `dark`, one glowing photo (`fcPhoto(..., glow)`), then the reveal close-up.

## General lessons

- Keep heads from overlapping in groups; check the 0.6 and 0.9 contact sheets.
- If a hand or prop doesn't clearly do something, leave it out; odd hands read as mistakes.
- One idea per shot. Let important lines hold 2.5–4 s on a face or a single object.
- Cut in the silence between phrases. Quick lists get 1–1.5 s shots with 0.15 s crossfades.
- Never put real people's names, real brands or real logos on signs, cards or screens. Invent ordinary ones.
