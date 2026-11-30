---
name: nightroute-reels
description: "Malayalam story-to-reel maker in the Night Route Reels style (a journey told on a dark map with a glowing route line, a clock and kilometre HUD and bold condensed titles). The user types a story idea in Malayalam, English or Manglish (Malayalam in English letters); write it as a proper spoken Malayalam narration script they can paste into a speech generator; when they come back to the same chat with the voice MP3, build a 9:16 animated reel in this style with original characters, word-by-word Malayalam captions, synthesised sound effects (no music) and an end title, and record it to MP4. Use this whenever someone wants a travel, route or journey reel (the longest bus route, a road trip, a train ride, a migration, a pilgrimage, \"how long does it take from A to B\"), told stop by stop with times and distances, when the user asks for the \"night route\" style, or uploads a narration MP3 after getting a script from this skill. Use it even for a rough Manglish paragraph with typos."
---

# Night Route Reels (Malayalam)

Make short narrated reels that tell a journey on a map: a dark satellite-style coastline, a glowing orange route line that draws itself, cities lighting up as night falls, a clock and kilometre counter (HUD) at the top that ticks with the voice, bold condensed title words in white and orange ("SUNSET · ALAPPUZHA", "KERALA ENDS"), and small vehicles moving along the road. Close-ups of a driver or a traveller at the window break up the map shots. All map art is our own drawing, not real map imagery.

Everything is drawn with plain canvas code: no video software, stock footage or AI image generation, so every reel looks consistent. See `assets/preview/cover.png`, `cast.png` and `places.png` (also in `nightroute-reels-cast-and-places.pdf`) for the look, and `demo-contact-sheet.jpg` for a short example. The style was studied from a reference reel the user liked; the characters, places and drawing code are our own.

## The conversation (what the user experiences)

It all happens in one chat, in two turns from the user:

**Turn 1: the user types an idea.** It may be Malayalam (`അന്ന് ഞാൻ...`), English ("a story about my father who…"), or Manglish ("ann njn 5th il aayirunnu, school pootuna divasam…"), often long, unordered, with typos. Read it for the memory, the people, the feeling and their own key phrases. Reply with:
1. The **Malayalam script** in one code block, in Malayalam Unicode script only (no English letters, no headings), spoken style, ready to paste into a speech generator.
2. The **end title**: Malayalam title / English title / short subtitle.
3. Two to four short bullets: what you added, where to pause, any word you had to guess.
4. One line of next steps, in the user's own language mix, for example: "ഇത് വായിച്ച് റെക്കോർഡ് ചെയ്ത്, ആ MP3 ഇവിടെ തന്നെ upload ചെയ്യൂ. ഞാൻ video ഉണ്ടാക്കാം." (Record this narration and upload the MP3 here; I'll make the video.)

Don't start building anything yet; wait for the voice. If they ask for changes ("too short", "remove that line", "more emotional"), change it and show the **whole** script again so they can copy it in one go.

**Turn 2: the user uploads the MP3** (any file name, often `narration.mp3`). The script you wrote is earlier in the same chat; that's your caption text. Build the video (steps 2–5 below) without asking questions, and send the MP4 with a short shot-by-shot description. If they paste the script along with the MP3, use their pasted version: it is what they actually voiced. If an MP3 arrives with no script in the chat, transcribe it as best you can or ask them to paste the text they voiced.

## What you need on the machine

The script step works anywhere. The video step needs a computer you can run code on, with a browser:

- **Ruby** (the tiny local server, `serve.rb`) and **Perl** (phrase timings). Both ship with macOS.
- **afconvert** (macOS) or **ffmpeg** to read the voice MP3 timings.
- A **browser pane or Chrome** to preview, check frames and record (MediaRecorder writes MP4 in Chrome): Claude Code or the Claude desktop app with its built-in browser.

Without a browser, still build the whole reel folder, then give the user the folder plus these steps: run `ruby serve.rb 8770`, open `http://127.0.0.1:8770` in Chrome and click Record. The MP3 the user uploads lands in the chat's files (an attachment path, `~/Downloads`, or an uploads folder); pass that path to `new_reel.sh`.

## The workflow

### 1. Script (from the user's idea)

Ask nothing unless the idea is truly unclear. Write the Malayalam script straight away and save it as `script-<name>.md`. Read `references/script-writing.md` first: how these scripts are shaped (hook, short spoken lines, a turn, a quiet ending, 55–100 s) and how to turn English or Manglish into natural spoken Malayalam.

- Translate the meaning and feeling, not word by word. Keep the user's memorable phrases (in Malayalam form), names and places.
- Use everyday spoken Malayalam (`പോവും`, `ആയിരുന്നു`, `ഉള്ളോ`, `അമ്മേടെ`), and English words the way Keralites say them, in Malayalam letters (`സ്കൂൾ`, `ബസ്`, `ഇൻസ്റ്റ`).
- Write numbers as words (`പത്ത് വയസ്സ്`) so the voice reads them right.
- Put the narrator's gender and age into the verbs and words.
- Build it as a timeline of stops: time and distance in each line ("ഏഴ് മണിക്ക് വൈറ്റില..."), a midpoint ("Kerala ends here"), the arrival, then the facts (seats, fare, total hours) and a question to viewers. 50–80 s.

### 2. Set up the reel folder

```bash
bash <skill>/scripts/new_reel.sh <reel-folder> <voice.mp3> <port>
```

This copies the template, embeds the MP3 as `audio.js`, and prints the **spoken phrases**: one `start - end` line per pause. Match them to the script lines in order; if a line is split or merged, run `perl <skill>/scripts/seg.pl <reel-folder>/.voice16k.wav 12` for a finer split. Captions use these times exactly, and shot cuts sit in the gaps between phrases.

### 3. Write `story.js` (the only file you write)

The template's `story.js` is a working 5-shot example built on this style. A reel is:

- `CONFIG` (file name, titles, footer) and `DUR` (voice length + ~4 s for the end title).
- **Cast**: presets in `STYLE.cast` (driver, conductor, traveller, pilgrim, student). Pick once, reuse in every shot so a character always looks the same. New characters: copy a preset and change it, e.g. `F(STYLE.cast.driver, { ... })`. Draw anyone with `STYLE.draw(c, x, y, s, look, opts)` (x,y = between the eyes, s = size).
- **Places**: `STYLE.places` (dusk, night, aerial, ghats, arrive). Use `cached(key, STYLE.places.k[1], blur)` to draw one, blurred for depth behind close-ups.
- **Shots**: one function per beat, `function sN(c, lt, p)` (`lt` = seconds into the shot, `p` = 0..1). About one shot per spoken line (2–4 s), 25–45 shots for a 60–110 s reel.
- `SHOTS`: `[start, end, fn, crossfadeIn]`, ends touching the next start.
- `CAPS`: `[start, end, "text", dialogue?]`, one per phrase, exact script wording. Captions are white near the bottom (`STYLE.caption.y` 1560); mark place names with `*asterisks*` for orange. Put the big stage names in the picture with `nrTitle(c, ['SUNSET', ' · ', 'TOWN'])` (alternate parts turn orange).
- `SOUND(fx, S, E, L, dur)`: effect cues by shot index (`references/sound.md`).

Read `references/shots.md` for this style's shot recipes and lessons, and `references/library.md` for every helper. Make the pictures carry the story: show what each line says, add one or two small invented details that make it feel lived-in, and give emotional lines a slow push-in on a held face. Callbacks land well: something shown early that pays off at the end.

### 4. Check with contact sheets (always, before recording)

Start the server (`ruby <reel-folder>/serve.rb <port>`, or the app's preview), open `http://127.0.0.1:<port>/?sheet=.6&cols=6` and save the canvas; then `?sheet=.9`. Look at every tile: faces overlapping, characters cut off or too small, things behind the captions, text off-frame, too dark. Fix and recheck. Use `cols=7` above 36 shots. To save the sheet from the page:

```js
await new Promise(r => setTimeout(r, 4000));   // let audio.js and backgrounds load
const b = await new Promise(r => document.getElementById('c').toBlob(r, 'image/jpeg', .85));
await fetch('/frame?name=sheet1.jpg', { method: 'POST', body: b });   // → <reel-folder>/frames/sheet1.jpg
```

`http://127.0.0.1:<port>/gallery.html` shows every cast preset and place in this style.

### 5. Record

Open `http://127.0.0.1:<port>/` and click **● Record video**. It plays the reel in real time and the server writes `<CONFIG.file>.mp4` to `~/Downloads` (it never overwrites; it adds `-2`). Keep the tab visible until it finishes; a hidden tab records frozen frames. Confirm the file exists and its duration, then tell the user what's in it shot by shot, and that you checked frames but didn't watch the full playback.

## The look (keep it consistent across reels)

- **Our own characters only.** Match the reference's mood, colour and pacing, but never copy the faces, characters, names, logos, shop signs or exact scenes of a reference video, film, comic or brand, even if asked to "make it exactly like X". Invent ordinary names for signs and cards.
- **The map is the stage**: `nrLand` draws the coast (night version with city glows); `nrRoute(c, u)` draws the route to fraction u and returns the head position for a vehicle or a pin.
- **HUD always visible on map shots**: `nrHUD(c, '7:34', '236')`; interpolate the time and km through the shot.
- **Bold condensed titles** (`nrTitle`) and small pins with labels (`nrPin`) mark each stop.
- **Day to night to sunrise**: `dusk` → `night` → `ghats` sunrise follows the real clock of the trip.
- **Vehicles**: `nrBus` (headlight beam when `lit`), rotate to follow the route; aerial road shots (`aerial`) for "on the road" moments.
- **Smooth motion**: everything eased (`smooth`, `ss`, `ease`), with blinks and slow camera moves.
- **Sound, no music**: synthesised ambience and effects under the voice.

## Small things that matter

- Crossfade 0.15–0.25 s for quick beats, 0.4–0.8 s for mood changes.
- Funny stories work best at 55–75 s; emotional ones can run to ~100 s.
- The end title gets a call to action that invites tags or shares.
- Check images go to `<reel-folder>/frames/`; send the user the final MP4, not those.
- engine.js and library.js also hold older generic helpers (`sface`, `bust`, `kid`). Don't mix them with this style's `STYLE.draw` people in one reel.
