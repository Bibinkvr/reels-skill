# NewsToon Documentary skill

This skill adds a research-led technology documentary workflow to Reels Skill. It is designed for landscape 16:9 documentaries rather than vertical Malayalam story reels.

## Included

- Ten-stage gated production workflow.
- Research and fact-checking standards.
- Visual language and scene grammar.
- Voice-first production pipeline.
- Three-concept thumbnail system.
- Project status and anti-template ledger templates.
- Runtime verification script and pinned Remotion dependency manifest.

## Install

```bash
# Claude Code
mkdir -p .claude/skills
cp -R reels-skill/skills/newstoon-documentary .claude/skills/

# Google Antigravity
mkdir -p .agents/skills
cp -R reels-skill/skills/newstoon-documentary .agents/skills/
```

Invoke `/newstoon-documentary` or ask your agent to follow `SKILL.md`.

## Runtime

The reference pack uses Node.js, npm, FFmpeg/ffprobe, Python, Remotion 4.0.250, React 18.3.1 and TypeScript 5.5.4. Kokoro TTS, PocketSphinx alignment, and basemap downloads are optional capabilities; verify them locally before relying on them.

Run:

```bash
bash skills/newstoon-documentary/scripts/check-runtime.sh
```

The supplied ZIP's full Remotion scene engine and rendered example assets remain a separate source bundle; this repository integration adds the skill specification and reusable production references without copying the ZIP's large binary media. Do not claim the engine example has been rendered unless it is installed and tested in the working project.

## Promotion-free output policy

Generated documentaries must not contain sponsorships, ads, affiliate links, sales messaging, channel promotion, product purchase prompts, promotional end cards, or subscription/follow calls to action. Story-relevant brands and products may be shown neutrally as factual subjects.
