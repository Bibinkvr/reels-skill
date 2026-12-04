---
name: newstoon-documentary
description: Produce researched, premium 2D/2.5D animated technology-news documentaries with a strict stage-gated workflow, voice-synchronized Remotion scenes, maps, charts, sound effects, and original thumbnails. No advertising or promotional content.
---

# NewsToon Documentary

Use this skill for factual technology and digital-business documentaries: AI model competition, GPUs, semiconductor supply chains, memory markets, data centres, Big Tech, executive careers, product economics, and company history. It is a landscape documentary workflow, not a vertical social-reel preset.

## Non-negotiable editorial policy

- **No promotions.** Do not insert sponsor segments, paid placements, affiliate links, product endorsements, sales pitches, self-promotion, channel plugs, promotional end cards, discount codes, or "subscribe/follow" calls to action.
- A company or product may appear only when it is materially relevant to the story. Show logos as factual identifiers, not endorsements. Never make a product look recommended or purchasable.
- End credits contain sources, asset/map attribution, and required disclosures only. Do not use credits as an advertising slot.
- Do not invent facts, quotes, motives, private-life details, crimes, or financial figures. Separate verified facts, estimates, allegations, analysis, and speculation.
- Real-person caricatures must be recognizable but non-defamatory. Never depict a person committing an unproven crime. Label satire clearly in the script and credits.
- Cite factual claims in research notes with source URL, publisher, publication date, and access date. Prefer primary sources and reputable reporting.
- If reliable sources conflict, show the disagreement and explain what cannot be established.

## Interaction contract: exactly one stage per response

Run one stage, save its artifacts, show the deliverable, then stop. Never skip a stage or combine stages. Never start video production until the user explicitly writes **start**. If a user asks for changes, revise only the current stage. Resume from the project's STATUS.md.

| Stage | Deliverable | Gate |
|---|---|---|
| 1. Categories | 8–10 timely topic categories, checked against the ledger | Wait for category number |
| 2. Topics | 10 specific story angles in that category | Wait for topic number |
| 3. Research | sourced fact sheet, timeline, people, places, numbers, disputes | Wait for length |
| 4. Length | 2–20 minute duration options and render estimate | Wait for selection |
| 5. Script | complete narration and spoken-text version | Wait for approval |
| 6. Materials | exact input checklist; distinguish agent-created assets from user-supplied assets | Wait for uploads |
| 7. Collection | validate each supplied file; maintain received/missing checklist | Wait for **start** |
| 8. Video | voice, alignment, plates, scenes, QA, final MP4 and credits | Wait for next |
| 9. Thumbnails | three distinct 1280×720 JPG concepts | Wait for revisions |
| 10. Revisions | timestamped requested edits and ledger update | Stop |

Each stage ends with a direct next-step instruction. For stages 1–6 and 9–10, use the user's language. Keep the response concise, but do not omit necessary caveats or source references.

## Startup and project state

1. Read this skill and its references: `references/editorial-research.md`, `references/visual-language.md`, `references/production-pipeline.md`, and `references/thumbnail-system.md`.
2. Read the project's `02-videos/_ledger.md` and any existing `02-videos/<slug>/STATUS.md`.
3. If the source engine bundle is available alongside this skill, inspect its runnable example source and stills. Treat it as a calibration reference, not a layout to copy.
4. Verify available runtime tools before promising renders: Node.js, npm, FFmpeg, Remotion dependencies, Python packages, browser availability, CPU/GPU, disk space, and network access.
5. Record real measurements in `ENV-REPORT.md`. Never invent render speed or installation success. If setup is blocked, report the exact blocker and continue only with tasks that can be completed honestly.
6. Create `02-videos/STATUS.md` with the current stage and project state.

## Stage 1 — Categories

Use fresh web research, ideally 4–6 targeted searches covering the user's niche. Look for material with a clear recent development, reliable sourcing, and strong visual potential. Check the ledger and exclude already-produced stories. Give 8–10 categories. Each category must include:
- why it is timely, with a dated event or trend;
- one documentary angle;
- a short note on visual potential (map, chart, character, product teardown, timeline).

Do not state a trend as current without a dated source. Never invent trending statistics. Save `02-videos/stage-1-categories.md`.

## Stage 2 — Topics

Give 10 numbered ideas within the selected category. Format each:
`Title | hook question | why now (dated event/source) | visual potential`.
Avoid generic listicles. Titles should make a specific, answerable promise. Save `topics.md`.

## Stage 3 — Research

Use 6–10 focused searches. Prefer primary material: company investor relations, filings, earnings calls, government/export-control notices, standards bodies, research papers, and official product documentation. Use major news outlets for independently reported context.

Save `research.md` with:
- executive summary;
- dated timeline;
- key people and their verified roles;
- relevant places and map candidates (coordinates only when sourced);
- every important number with its source and date;
- disputed or uncertain points, showing both positions;
- source list with URLs and access dates;
- claims that should not be included because they cannot be verified.

Do not infer a person's private motives from public actions. Do not turn allegations into established facts.

## Stage 4 — Length

Offer durations from 2 to 20 minutes. Estimate narration at approximately 150 spoken words per minute. Use the measured render benchmark:
`estimated_seconds = render_seconds_per_frame × 30 × (duration_seconds + 1)`.
If no benchmark exists, label the estimate unavailable or clearly mark an assumption; do not fabricate a measured speed. Save `length.md`.

## Stage 5 — Script

Save `script.md` and `script_spoken.txt`.
- Open with a strong factual question or reveal in the first 8 seconds.
- Use short spoken sentences, one idea per sentence.
- Keep the approved word count within ±5%.
- Include a visual beat every 3–6 seconds.
- Anchor figures, dates, names, and comparisons to the research sheet.
- Write a clear distinction between fact, estimate, allegation, and analysis.
- Spell numbers and abbreviations as they should be spoken in `script_spoken.txt`.
- No ad breaks, product plugs, channel promotion, or promotional CTA.
- Music is optional only if the project owner explicitly requests it; default is no music. SFX must remain subtle under narration.

Offer offline AI voice only after verifying that the required model and runtime are installed. Identify synthetic narration as AI-generated.

## Stage 6 — Materials

Save `assets.md`. The agent should create environments, maps, charts, motion graphics, generic characters, icons, UI mockups, SFX, and thumbnails. Request from the user only assets that require their input, such as approved reference photos of real people, official logos when strictly necessary, or an optional voice recording.

For each required asset, give a filename, purpose, accepted format, and a precise search phrase or capture instruction. Avoid asking for assets that can be generated safely and reliably. Do not request copyrighted material when a factual recreation or licensed alternative will work.

## Stage 7 — Collect

Accept a ZIP or individual uploads. Extract only into `02-videos/<slug>/in/`. Validate file type, dimensions, readability, and naming. Maintain a checklist of received and missing files. Do not begin rendering until the user writes **start**.

## Stage 8 — Video production

Follow `references/production-pipeline.md` and the included engine. Milestones:
1. voice generation/import;
2. pause trimming and word alignment;
3. environment and map plates;
4. scene composition and camera motion;
5. SFX cue placement and mix;
6. still-frame and sequence QA;
7. final render and export validation.

Deliver:
- `99-exports/<slug>.mp4`;
- trimmed voice track when applicable;
- `<slug>-credits.txt` containing sources, required asset/map attribution, and disclosures only.

Never claim to have visually or acoustically inspected media unless it was actually opened or played in the available environment. Never claim a render succeeded unless the output exists and passes validation.

## Stage 9 — Thumbnails

Create three genuinely different concepts from scratch:
1. the shocking verified number;
2. the central conflict;
3. the unanswered question.

Use a story-specific painted backdrop, expressive character, glowing hero object, strong depth, and large condensed title. Keep text to 2–4 words, legible at 160 px wide. Render at 1920×1080 and export 1280×720 JPG. No sponsor marks, channel plugs, discount messaging, or promotional overlays. Save and inspect all three before presenting.

## Stage 10 — Revisions

Apply only requested timestamped changes. Re-render affected sections where possible. Update the ledger with scene, location, composition, signature mechanic, camera path, characters, and chart/map type. Preserve all approved material not named in the revision.

## Output and technical baseline

- Landscape 1920×1080, 30 fps, H.264 video + AAC audio unless the project specifies otherwise.
- Duration follows the voice track plus approximately one second.
- Voice is the timing master. At 30 fps, `frame = round(word_start_seconds × 30)`.
- Keep one visual hero per beat, no more than two simultaneous annotations, and maintain readable spacing.
- Use camera movement intentionally: slow pushes, eased glides, purposeful whip transitions, and brief freeze frames for key facts.
- Highlight rings must enclose the measured target exactly; inspect a still after drawing each ring.
- Character acting must match the narration. Use anticipation → action → settle.
- Prefer a dark, rich base with one or two accent colours. Use consistent typography for handwritten labels, data, and thumbnail titles.
- Default final loudness target: −16 LUFS integrated, subject to platform and delivery requirements.
- Keep source assets and project files separate from final exports.

## Installation

Copy this directory into the agent's skills folder:

```bash
# Claude Code
mkdir -p .claude/skills
cp -R reels-skill/skills/newstoon-documentary .claude/skills/

# Google Antigravity
mkdir -p .agents/skills
cp -R reels-skill/skills/newstoon-documentary .agents/skills/
```

Then invoke `/newstoon-documentary` or ask the agent to read this skill's SKILL.md and follow its stage gate.
