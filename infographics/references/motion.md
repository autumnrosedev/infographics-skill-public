# Motion mode
Read when the user asks for movement, or when the topic is a process and you offer it. Moved here from SKILL.md without changing the rules, with the Motion check from Step 4 at the end.

## Motion mode (animated infographics)
Default output stays static. Switch motion on when the user asks for it moving, animated, alive or like a reference clip, and offer it when the topic is a process (git, request lifecycle, pipelines, data flows). Motion is a layer on the same HTML, never a separate redesign, so the static page, the PNGs and the animated page all come from one file.

Example: a dark neon grid of command cards. A spotlight outline steps through the cards one at a time, and inside each mini diagram the idea plays out: nodes pop in, a branch line draws itself, a label slides, a glow pulse travels along the path. Then it loops.

Three layers, built in this order:
1. Spotlight (the conductor). One shared timeline. N cards, each active for D seconds (default 1.2 to 1.6s), full cycle T = N x D (aim for 10 to 16s). Give each card a CSS variable --i. One keyframe set, animation-duration T, infinite, linear, with animation-delay calc(var(--i) * var(--D) - var(--T) + .02s). The negative delay puts every card in its finished state at load and makes a Replay button (set every animation's currentTime to 0) behave exactly like a fresh load. The active window lights the card outline and glow in the look's accent. Dimming inactive cards a little (opacity .82) helps focus. Rows, steps and grids all work the same way.
2. Story (the mini diagram plays). Each mini diagram runs its own keyframes with the same delay and duration as its card, so it resets and replays only while lit. Techniques, all compositor friendly: draw a line with pathLength="1", stroke-dasharray 1 and stroke-dashoffset 1 to 0; pop a node with scale 0 to 1 plus opacity (transform-box: fill-box; transform-origin: center); slide a label with translateX; send a pulse along a straight connector by placing a small circle at the start and animating translate to the end with --tx and --ty custom properties (offset-path does not move SVG shapes in Chrome, so do not rely on it); pulse a glow with drop-shadow in dark themes only. Plan each story as 3 to 5 beats inside the card's window, one thing moving at a time, ease-out for arrivals. Build the beats as separate keyframe sets per beat (for example pop0 to pop4), each holding its hidden starting state until its own start percent, instead of giving each element its own delay, so nothing flashes in its finished state before its turn. Draw sliding labels beneath the nodes in the SVG so a moving label never covers a node or a pulse.
3. Ambient (optional, subtle). Dashed connectors marching, a slow 6 to 8s breathing glow on hub nodes. Keep it quiet so the spotlight stays the focus.

Rules:
- The end state of every story is the complete static diagram. Define the base styles as the finished state and let keyframes animate toward it, so PNG exports, reduced motion and no animation contexts all look finished.
- Honor prefers-reduced-motion: no spotlight, no story, just the finished diagram.
- Animate only transform, opacity, stroke-dashoffset and filter. Never animate layout properties (width, top, margin), so nothing reflows and text never shifts.
- Add a small Play/Pause and Replay control next to the Light and Dark toggle, styled in the look. Pause by toggling animation-play-state on a root class.
- Text never moves except labels that are part of the story (HEAD, branch names), and they stay readable at 12px or more during the move.
- Motion keeps the same real logos, tokens and look in both themes, and glow effects are dark only.
- Add "motion" to the design log: cycle seconds, per card seconds, techniques used.

Export:
- PNG per theme uses the finished state: call document.getAnimations().forEach(a => a.finish()) before the screenshot, or load the page with a ?static flag that sets the root class to no motion.
- For video (Instagram, TikTok, X, decks), load the page with an ?export flag (hides the controls and fills the frame), expose a replay hook, record exactly one full cycle with Playwright recordVideo at 1080x1350 (4 by 5) or 1080x1920, note how long after context creation the replay started, trim that lead in with ffmpeg -ss and -t, and convert on the command line. The ?static and ?export flags work from the local file only, since a published artifact passes just a #hash: ffmpeg -i in.webm -c:v libx264 -pix_fmt yuv420p -movflags +faststart out.mp4. Offer a GIF only for short loops, since GIFs are large and low color. Say plainly that the published page and the MP4 move, while PNGs and the chat preview stay still.

## Motion check (moved from Step 4)
finish all animations first, then run the geometry check on the end state. Then capture frames at 0, 25, 50, 75 and 100 percent of the cycle and confirm that nothing overlaps or shifts while it plays, only one story moves at a time, the spotlight order matches the numbering, and reduced motion shows the complete static diagram.
