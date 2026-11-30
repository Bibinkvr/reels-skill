---
name: cinema-reels
description: "Malayalam story-to-reel maker. The user types a story idea in Malayalam, English or Manglish (Malayalam in English letters); write it as a proper spoken Malayalam narration script they can paste into a speech generator; when they come back to the same chat with the voice MP3, build a 9:16 animated reel in a flat cinematic vector style (original paper-cut characters with grown-up proportions, jewel-toned blurred Kerala places, graphic overlays like price tags and big numbers, Malayalam captions near the top, synthesised sound effects, no music, end title) and record it to MP4. Use this whenever someone shares a real-life, social or family story (marriage and dowry, work and salary, gulf life, parents, struggle, nostalgia) and wants a dramatic reel, script or video, or asks for the \"cinema\" or \"flat cinematic\" style, says \"make a script\", \"make the video\", \"ithu oru reel aakkanam\", or uploads a narration MP3 after getting a script. Use it even for a rough Manglish paragraph with typos."
---

# Cinema Reels (Malayalam)

Make short narrated reels that look like a quiet, serious animated short film: flat paper-cut people with long faces and calm expressions, rich jewel-toned backgrounds blurred into bokeh, slow camera push-ins, falling petals or rain, bold graphic beats (a price tag, a salary in big numbers), and Malayalam captions near the top that appear word by word with the voice. Everything is drawn with plain canvas code, so there is no video software, stock footage or AI image generation involved, and every reel looks consistent.

See `assets/preview/cover.png`, `cast.png` and `places.png` for the look, and `demo-contact-sheet.jpg` for a 6-shot example. The style was studied from a reference reel the user liked; the characters, places and drawing code are our own.

## The conversation (what the user experiences)

It all happens in one chat, in two turns from the user:

**Turn 1: the user types an idea.** It may be Malayalam (`അന്ന് ഞാൻ...`), English ("a story about my father who…"), or Manglish ("ann njn 5th il aayirunnu, school pootuna divasam…"), often long, unordered, with typos. Read it for the memory, the people, the feeling and their own key phrases. Reply with:
1. The **Malayalam script** in one code block, in Malayalam Unicode script only (no English letters, no headings), spoken style, ready to paste into a speech generator.
2. The **end title**: Malayalam title / English title / short subtitle.
3. Two to four short bullets: what you added, where to pause, any word you had to guess.
4. One line of next steps, in the user's own language mix, for example: "ഇത് വായിച്ച് റെക്കോർഡ് ചെയ്ത്, ആ MP3 ഇവിടെ തന്നെ upload ചെയ്യൂ. ഞാൻ video ഉണ്ടാക്കാം." (Record this narration and upload the MP3 here; I'll make the video.)

Don't start building anything yet; wait for the voice. If they ask for changes ("too short", "remove that line", "more emotional", "make her 26"), change it and show the **whole** script again so they can copy it in one go.

**Turn 2: the user uploads the MP3** (any file name, often `narration.mp3`). The script you wrote is earlier in the same chat; that's your caption text. Build the video (steps 2–5 below) without asking questions, and send the MP4 with a short shot-by-shot description. If they paste the script along with the MP3, use their pasted version: it is what they actually voiced.

If an MP3 arrives with no script in the chat, transcribe it from the audio as best you can, or ask them to paste the text they voiced.

## What you need on the machine

The script step works anywhere. The video step needs a computer you can run code on, with a browser:

- **Ruby** (for the tiny local server, `serve.rb`) and **Perl** (phrase timings). Both ship with macOS.
- **afconvert** (macOS) or **ffmpeg** to read the voice MP3 timings.
- A **browser pane or Chrome** to preview, check frames and record (MediaRecorder writes MP4 in Chrome). This is Claude Code or the Claude desktop app with its built-in browser.

If you are somewhere without a browser (a sandbox with no display), still build the whole reel folder, then give the user the folder plus these steps to record it themselves: run `ruby serve.rb 8770`, open `http://127.0.0.1:8770` in Chrome and click Record.

The MP3 the user uploads lands somewhere in the chat's files (an attachment path, `~/Downloads`, or an uploads folder). Find it there and pass that path to `new_reel.sh`.

## The workflow

The user's part is small: a story idea, then a voice recording. You do the rest.

### 1. Script (from the user's idea)

Ask nothing unless the idea is truly unclear. Write the Malayalam script straight away and save it as `script-<name>.md`. Read `references/script-writing.md` first: it covers how these scripts are shaped (hook, short spoken lines, a turn, a quiet ending, 55–100 s) and how to turn English or Manglish input into natural spoken Malayalam.

- Translate the meaning and feeling, not word by word. Keep the user's own memorable phrases (in Malayalam form), names (Abhi, Achu, Appu) and places.
- Use everyday spoken Malayalam (`പോവും`, `ആയിരുന്നു`, `ഉള്ളോ`, `അമ്മേടെ`), not formal written style, and English words the way Keralites say them, written in Malayalam letters (`സ്കൂൾ`, `ബസ്`, `ആർസി കാർ`, `ഇൻസ്റ്റ`).
- Write numbers as words (`പത്ത് വയസ്സ്`) so the voice reads them right.
- Put the user's gender and age into the verbs and words (a daughter → `ഒറ്റമോൾ`; a son → `മോൻ`).

### 2. Set up the reel folder

```bash
bash <skill>/scripts/new_reel.sh <reel-folder> <voice.mp3> <port>
```

This copies the template, embeds the MP3 as `audio.js`, and prints the **spoken phrases**: one `start - end` line per pause in the voice. Match them to the script lines in order. If a line gets split or merged, run `perl <skill>/scripts/seg.pl <reel-folder>/.voice16k.wav 12` for a finer split. Those times are the backbone of the whole video: captions use them exactly, and shot cuts sit in the gaps between phrases.

### 3. Write `story.js` (the only file you write)

Open the template's `story.js`: it is a complete 5-shot example. A reel is:

- `CONFIG` (file name, titles, footer) and `DUR` (voice length + ~4 s for the end title).
- **Cast**: pick presets from `CINE` (bride, groom, mother, father, grandpa, grandma, nurse, mechanic, student, youngMan, gulfMan, girl) once and reuse them, so a character looks the same in every shot. Make new characters by copying a preset and changing skin, hair, outfit and colours (`F(CINE.father, { hair: "curly", outfit: "overalls" })`). People are drawn with `person2(c, x, y, s, preset, opts)`.
- **Shots**: one function per beat, `function sN(c, lt, p)`, where `lt` is seconds into the shot and `p` is 0..1 progress. About one shot per spoken line (2–4 s each), 25–45 shots for a 60–110 s reel.
- `SHOTS`: `[start, end, fn, crossfadeIn]`, with ends touching the next start.
- `CAPS`: `[start, end, "text", dialogue?]`, one per phrase, with exact text from the script. Captions render in white near the top (`CAP_Y`, default 330; `CAP_SIZE`, default 44).
- `SOUND(fx, S, E, L, dur)`: effect cues by shot index.

Read `references/shots.md` before writing shots: it has the shot recipes for this style (jewellery close-up, close-up, medium with a price tag, desaturated value beat, establishing wide in rain, big number, group, crowd, objects, title), the expressions, poses and outfits, and the lessons. `references/library.md` lists every drawing helper, prop and place. `references/sound.md` lists the sound helpers.

Make the pictures carry the story. Show what each line says, and turn the key fact of the story into one graphic beat (the dowry as a price tag on a person, a salary as a big number), add one or two small invented details that make it feel lived-in, and give emotional lines a slow push-in with a held face, not a busy scene. Callbacks land well: something shown early that pays off at the end (the shirt he looked at in the window comes back as a gift).

### 4. Check with contact sheets (always, before recording)

Start the server (`ruby <reel-folder>/serve.rb <port>`, or the app's preview), open `http://127.0.0.1:<port>/?sheet=.6&cols=6` and save the canvas. One tile per shot at 60 % of its length. Then do `?sheet=.9` too. Look at every tile: faces overlapping, characters cut off, busy shapes behind the top captions, text off-frame, too dark. Fix and recheck. Use `cols=7` above 36 shots. A helper to save the sheet from the page:

```js
await new Promise(r => setTimeout(r, 4000));   // let audio.js and backgrounds load
const b = await new Promise(r => document.getElementById('c').toBlob(r, 'image/jpeg', .85));
await fetch('/frame?name=sheet1.jpg', { method: 'POST', body: b });   // → <reel-folder>/frames/sheet1.jpg
```

### 5. Record

Open `http://127.0.0.1:<port>/` and click **● Record video**. It plays the whole reel in real time and the server writes `<CONFIG.file>.mp4` to `~/Downloads` (it never overwrites; it adds `-2`). Keep the tab visible until it finishes. Then confirm the file exists and its duration (`afinfo` on macOS). Tell the user what's in it shot by shot in a few lines, and that you checked frames but didn't watch the full playback.

## The look (keep it consistent across reels)

- **Our own characters only**: the `cface` + `body` people in cinema.js (long oval faces, almond eyes, flat side shading, blocky paper-cut arms). The style came from a reference reel, but never copy the faces, characters, names, shop signs or exact scenes of a reference video, film, comic or brand, even if asked to "make it exactly like X". Match the mood, colour and pacing instead, and invent ordinary names for ID cards and signs.
- **Jewel-toned and cinematic**: deep magenta, gold, maroon, warm brown and night blue, with a dark vignette and visible grain (the grade in `player.js`). Places are blurred into soft bokeh behind people.
- **Calm faces, strong framing**: expressions are small (a slight smile, a held stare, a tear). The drama comes from the words, the push-ins and the graphics.
- **One graphic idea per key beat**: a gold price tag, a big figure on red, an ID card. They carry the story’s facts.
- **Living layers**: falling petals at weddings and celebrations, rain for sadness and night, sparkle on gold.
- **Smooth motion**: everything eased (`smooth`, `ss`, `ease`), with blinks and slow camera moves.
- **Sound, no music**: synthesised ambience and effects under the voice.
- **Captions**: white, word by word, near the top, with the exact script wording.

## Small things that matter

- Crossfade 0.15–0.25 s for quick beats, 0.4–0.8 s for mood changes (night → morning, now → memory).
- Long reels (≈100 s) are fine for emotional stories; funny ones work best at 55–75 s.
- The end title gets a call to action that invites tags/shares ("Tag the friend…", "Send this to your achan").
- The server writes check images to `<reel-folder>/frames/`. Don't show those to the user unless asked; send the final MP4.
- engine.js and library.js also hold the older storybook helpers (`sface`, `bust`, `kid`, round-faced). Don't mix them with `person2` people in one reel: the faces won't match.
- If you keep a memory of the user's preferences (look, length, tone), save the locked look there too.
