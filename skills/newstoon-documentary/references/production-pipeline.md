# Production pipeline

## Engine layout

The supplied NewsToon pack uses Remotion and React. Its reference implementation is organized around:

- `src/Root.tsx`: composition registry and video dimensions.
- `src/styles/newstoon/core.tsx`: time helpers, camera, depth, transitions, flash, freeze, finish.
- `src/styles/newstoon/rig2.tsx`: character rig, pose and expression interpolation.
- `src/styles/newstoon/fx.tsx`: tags, handwritten labels, rings, arrows, counters, particles, beams and chip graphics.
- `src/styles/newstoon/fx2.tsx`: measured ring boxes, 3D bars, stands and detailed memory-module graphics.
- `src/styles/newstoon/thumb.tsx`: thumbnail titles, backdrop, sparks and rim-light helpers.
- `src/videos/<slug>/`: story compositions, scene plates, map plates, word timings, and SFX cues.
- `public/<slug>/`: rendered environment plates, maps, audio, and other public assets.

The example in `assets/example/` is the visual calibration reference when included. Study its scene composition, camera, character acting, measured rings, 3D map and thumbnail structure. Do not copy the example's exact scene layout or story.

## Voice-first timing

1. Import the approved voice track or generate it with a verified local TTS installation.
2. Trim only long pauses; preserve natural phrasing.
3. Align spoken words to timestamps.
4. Convert word timestamps to frames at the composition frame rate.
5. Start actions on the spoken word. Begin a location glide roughly 0.3–0.5 seconds before the narration needs the new location.
6. Place freeze frames on key words and hold for approximately 0.8–1.0 seconds.

If forced to estimate alignment because a word aligner is unavailable, mark timing approximate in the project status.

## Render QA

Before final render:
- typecheck the project;
- validate composition IDs and duration;
- confirm every referenced asset exists;
- render key stills for every scene transition and every measured highlight ring;
- inspect at full size and at phone size;
- confirm captions are not clipped and no elements overlap;
- inspect audio peak/loudness measurements if tools are available;
- verify final MP4 codec, dimensions, frame rate, duration, and audio stream.

Do not say "render complete" until the output file exists and these checks have been run.

## Render estimate

Use measured benchmark data only:
`render_seconds = seconds_per_frame × fps × target_duration_seconds`.
Add the voice tail and any known encoding overhead. If no benchmark is available, label the estimate as unmeasured.

## Sound

Narration is primary. Use subtle, story-relevant sound effects under speech. Default to no music; the project owner must explicitly request music. Do not add sponsor stings, branded audio, or promotional outro music.

## Credits

Include the research sources, third-party assets, map-data attribution, and synthetic-media disclosure where applicable. Credits must not contain channel promotion, affiliate links, sponsor messages, or calls to action.
