# Reels Skill

A collection of 27 skills (24 Malayalam reel styles, Stickman Explainer, What-If Story Engine, and NewsToon Documentary) for Claude Code, Google Antigravity, and other AI coding agents that can follow `SKILL.md` instructions. Give your agent a memory, folktale, or recipe to turn into a narrated Malayalam reel. Pick an illustrated style. The agent drafts spoken Malayalam narration, then uses your voice recording to time the shots and captions. Each style includes a working 1080 × 1920 canvas animation, a cast of characters, and a gallery of settings.

![Four portrait frames showing the same demo in Blue Hour, Felt Clay, Ink Sketch, and Neon Dusk](docs/reel-styles.jpg)

*The same beat from the bundled rain story, drawn by four different templates. The style directory below links to a full shot sequence for every look.*

## Use a style with your AI agent

Start with one style. From the root of the project where you want to make your reel, clone this collection:

```sh
git clone https://github.com/Bibinkvr/reels-skill.git
```

Run the command for your agent in that same project directory. Copy the whole style folder so the agent can read its references and run its templates.

| Agent | Install Blue Hour in this project |
| --- | --- |
| Claude Code | `mkdir -p .claude/skills && cp -R reels-skill/skills/bluehour-reels .claude/skills/` |
| Google Antigravity | `mkdir -p .agents/skills && cp -R reels-skill/skills/bluehour-reels .agents/skills/` |

Open the project in your agent and try this prompt:

> /bluehour-reels Write a short Malayalam narration about watching a football final with my father on our old TV. Wait for my voice recording before building the reel.

Once the script sounds right, record it and give the MP3 to the agent in the same conversation. For another look, use the folder name from the style directory below. In an agent with workspace file access, you can also ask it to read `reels-skill/skills/bluehour-reels/SKILL.md` and follow the instructions. Producing the video requires shell and browser access.

[Claude Code skills guide](https://code.claude.com/docs/en/skills) · [Antigravity skills guide](https://antigravity.google/docs/skills/)

## Try the Blue Hour demo

From the cloned collection’s root (`cd reels-skill`), run these commands in a shell with Bash and Ruby. The local server uses Ruby’s WEBrick gem. If Ruby reports that it cannot load `webrick`, run `gem install webrick` first.

```bash
bash skills/bluehour-reels/scripts/new_reel.sh ./my-reel
ruby ./my-reel/serve.rb 8770
```

Open [the local player](http://127.0.0.1:8770/) in Chrome and press **Play**. The demo runs without a voice recording. Drag the timeline to inspect a frame, or open [the cast and places gallery](http://127.0.0.1:8770/gallery.html) to see the available characters and sets.

## Make a reel from your own story

1. **Pick a style.** Open its instructions in the directory below. To use it with a skill-enabled assistant, add the complete style folder to the assistant’s skills directory. Each folder is self-contained.
2. **Give it a memory.** Write in Malayalam, English, or Manglish. For example, “Use Blue Hour. When I was ten, my father let me stay up to watch the final on our old TV. Write it in Malayalam from my point of view.”
3. **Record the script.** Read the approved narration aloud or use a speech generator. Return the MP3 in the same conversation, along with the final wording if you changed any lines.
4. **Build and review.** The setup script embeds the MP3 and prints phrase timings. The assistant maps those timings to shots and captions in `my-reel/story.js`. Review the [shot contact sheet](http://127.0.0.1:8770/?sheet=.6&cols=5) before recording.

To prepare the example project with your narration, run the following from the repository root. Voice timing requires Perl and either FFmpeg or macOS’s `afconvert`.

```bash
bash skills/bluehour-reels/scripts/new_reel.sh ./my-reel ./voice.mp3 8770
```

Reload the player after editing the story. Click **Record video** and keep the tab visible until the reel ends. The server saves to `~/Downloads` by default. The player requests MP4 first and falls back to WebM when supported by the browser.

## Stickman Explainer 2.0

Use this skill for a narrated explanation of a topic, such as how compound interest works. Choose a horizontal (16:9), vertical (9:16), or square (1:1) video and a presenter from 11 characters with six poses each. Install the `stickman-explainer` folder using the same project-level commands above, substituting it for `bluehour-reels`.

> /stickman-explainer Explain compound interest to a beginner in a 45-second vertical video. Use the finance presenter and show how the balance grows.

[Five additional character references](skills/stickman-explainer/references/additional-characters.md) · [Skill and setup](skills/stickman-explainer/README.md) · [Character preview](skills/stickman-explainer/resources/characters/roster_sheet.png) · [Sample animation source](skills/stickman-explainer/examples/demo_compound_interest.html) · [Original ZIP on Google Drive](https://drive.google.com/file/d/16FthxIuXum3rWiHalFMZhEvX5sHGS2sX/view?usp=drive_link)

## NewsToon Documentary

Use this skill for researched, landscape-format technology and digital-business documentaries. It adds a strict ten-stage workflow: trending categories, topic selection, sourced research, duration, script, materials, collection, video production (only after you write **start**), three original thumbnails, and timestamped revisions.

The visual direction is premium 2D/2.5D character storytelling with painted environments, parallax, maps, data graphics, voice-synchronized scenes, and restrained sound design. Editorial rules prohibit sponsor segments, paid placements, affiliate links, product plugs, channel promotion, promotional end cards, and calls to action. Company and product marks may appear only as factual identifiers.

Install it with the same project-level commands above, substituting `newstoon-documentary` for `bluehour-reels`. Start with `/newstoon-documentary`. The skill includes research, visual-language, production-pipeline, thumbnail, project-status, and anti-template-ledger references.

[NewsToon Documentary skill](skills/newstoon-documentary/SKILL.md)

## What-If Story Engine

Plan a fictional animation from 30 seconds to 10 minutes long. Choose a duration, then supply a premise or pick from ten ideas. The skill writes a separate prompt for each silent ten-second clip, keeps characters and props consistent between clips, and supplies English narration timed to the action. Type `NEXT` after narration for a thumbnail prompt, five title ideas, and a video description.

Use the installation commands above with `what-if-story-engine` in place of `bluehour-reels`. Start with `/what-if-story-engine`. When the agent asks for an idea, try “What if every missing sock came back with a clue about where it had been?”

[Skill instructions](skills/what-if-story-engine/SKILL.md) · [Three-clip example](skills/what-if-story-engine/references/red-button.md) · [The Shadow Swap — illustrated cast and storyboard](skills/what-if-story-engine/examples/the-shadow-swap.md)

## Style directory

| Style and instructions | Visual signature | Demo |
| --- | --- | --- |
| [Blue Hour](skills/bluehour-reels/SKILL.md) | dusky blue rooms · gentle faces · warm lamps · old TV glow | [Frames](skills/bluehour-reels/assets/preview/demo-contact-sheet.jpg) |
| [Candle Lore](skills/candlelore-reels/SKILL.md) | folk legends · candlelit shrines · shadow spirits · parchment banners | [Frames](skills/candlelore-reels/assets/preview/demo-contact-sheet.jpg) |
| [Cassette Warm](skills/cassette-reels/SKILL.md) | cosy brown cartoon · rainy verandas · cassette close-ups · colour words | [Frames](skills/cassette-reels/assets/preview/demo-contact-sheet.jpg) |
| [Cinema](skills/cinema-reels/SKILL.md) | paper-cut characters · jewel-toned Kerala interiors · cinematic close-ups | [Frames](skills/cinema-reels/assets/preview/demo-contact-sheet.jpg) |
| [Comic Strip](skills/comicstrip-reels/SKILL.md) | bright cartoon village · speech bubbles · comic shouts · caption boxes | [Frames](skills/comicstrip-reels/assets/preview/demo-contact-sheet.jpg) |
| [Doodle Detective](skills/doodledetective-reels/SKILL.md) | stick-doodle hero · painted backgrounds · evidence boards · mystery | [Frames](skills/doodledetective-reels/assets/preview/demo-contact-sheet.jpg) |
| [Felt Clay](skills/feltclay-reels/SKILL.md) | felt-and-clay texture · big round heads · moody sets · gold-word pills | [Frames](skills/feltclay-reels/assets/preview/demo-contact-sheet.jpg) |
| [Glass Map](skills/glassmap-reels/SKILL.md) | 3D terrain flyovers · route lines · frosted-glass cards · blue words | [Frames](skills/glassmap-reels/assets/preview/demo-contact-sheet.jpg) |
| [Glossy 3D](skills/glossy-reels/SKILL.md) | glossy 3D characters · pastel homes · floating UI · teal captions | [Frames](skills/glossy-reels/assets/preview/demo-contact-sheet.jpg) |
| [Ink Sketch](skills/inksketch-reels/SKILL.md) | hand-drawn ink · textured paper · wobbly lines · handwritten words | [Frames](skills/inksketch-reels/assets/preview/demo-contact-sheet.jpg) |
| [Kerala Flat](skills/keralaflat-reels/SKILL.md) | clean flat vector · bright eyes · red earth & palms · comic bursts | [Frames](skills/keralaflat-reels/assets/preview/demo-contact-sheet.jpg) |
| [Kitchen Render](skills/kitchenrender-reels/SKILL.md) | glossy food renders · hands only · steam · clean recipe cards | [Frames](skills/kitchenrender-reels/assets/preview/demo-contact-sheet.jpg) |
| [Lamplight](skills/lamplight-reels/SKILL.md) | soft 3D look · oil-lamp glow · calm faces · gentle captions | [Frames](skills/lamplight-reels/assets/preview/demo-contact-sheet.jpg) |
| [Mascot Origin](skills/mascotorigin-reels/SKILL.md) | talking product mascot · era panels · year badges · history | [Frames](skills/mascotorigin-reels/assets/preview/demo-contact-sheet.jpg) |
| [Neon Dusk](skills/neondusk-reels/SKILL.md) | expressive cartoon · fairy-light rooms · magenta sunsets · year stamps | [Frames](skills/neondusk-reels/assets/preview/demo-contact-sheet.jpg) |
| [Night Route](skills/nightroute-reels/SKILL.md) | journey on a map · glowing route · clock & km HUD · bold titles | [Frames](skills/nightroute-reels/assets/preview/demo-contact-sheet.jpg) |
| [Paper Craft](skills/papercraft-reels/SKILL.md) | cut-paper dioramas · torn edges · notes & labels · Kerala maps | [Frames](skills/papercraft-reels/assets/preview/demo-contact-sheet.jpg) |
| [Poly Terrain](skills/polyterrain-reels/SKILL.md) | low-poly landscapes · rivers & mountains · blocky globe · title pills | [Frames](skills/polyterrain-reels/assets/preview/demo-contact-sheet.jpg) |
| [Poster Frame](skills/posterframe-reels/SKILL.md) | story in a framed card · sunset backdrop · lettered title · vintage wash | [Frames](skills/posterframe-reels/assets/preview/demo-contact-sheet.jpg) |
| [Silhouette Pop](skills/silhouette-reels/SKILL.md) | black silhouettes · glowing line-eyes · dusk skylines · bold gold words | [Frames](skills/silhouette-reels/assets/preview/demo-contact-sheet.jpg) |
| [Simple Shapes](skills/simpleshapes-reels/SKILL.md) | geometric figures · flat bright colours · big sun · label captions | [Frames](skills/simpleshapes-reels/assets/preview/demo-contact-sheet.jpg) |
| [Spotlight](skills/spotlight-reels/SKILL.md) | dark stage · warm spotlights · minimal figures · clean info cards | [Frames](skills/spotlight-reels/assets/preview/demo-contact-sheet.jpg) |
| [Sticker Story](skills/stickerstory-reels/SKILL.md) | retro paper cartoon · talking objects · sticker labels · origin stories | [Frames](skills/stickerstory-reels/assets/preview/demo-contact-sheet.jpg) |
| [Toybox](skills/toybox-reels/SKILL.md) | toy-figure comedy · outlined cartoon eyes · sunny plazas · one big word | [Frames](skills/toybox-reels/assets/preview/demo-contact-sheet.jpg) |

## Inside a style folder

| Path | What you’ll find |
| --- | --- |
| `SKILL.md` | The conversation flow, production steps, and recording instructions |
| `references/` | Notes on writing Malayalam narration, choosing shots, drawing scenes, and designing sound |
| `assets/template/` | The editable demo, local player, canvas drawing code, and recording server |
| `assets/preview/` | Cover, cast and setting sheets, printable PDF, and demo frames |
| `scripts/` | Project setup and speech-pause detection |
