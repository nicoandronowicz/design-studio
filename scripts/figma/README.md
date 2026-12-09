# Figma layer export (for motion)

Motion renders composite static type layers exported from Figma with layers animated in code. Each layer is a transparent 1600x900 PNG in `<job>/motion/assets/`.

1. Load the `figma-use` skill. Edit the constants at the top of `export-layers.js` (frame, page, moving components, moving text) and run it with `use_figma`. It returns one temporary frame id per layer.
2. For each id: `get_screenshot` with `contentsOnly: true` and `maxDimension` equal to the frame width (it never upscales, so you get 1x). Download the URL with curl into `assets/<layout>_<layer>.png`. Check it has alpha: `ffprobe ... pix_fmt` should be `rgba`.
3. Run `cleanup.js` with the ids. It only deletes frames named `TMP export ...`.
4. Verify positions: render one frame with `scripts/motion/capture.mjs --frames 0` and compare against a Figma screenshot of the original frame.

Gotchas this encodes (each cost a retry on "Our 3 new roles"):
- Hide with `opacity = 0`, never `visible = false`: auto-layout collapses hidden rows and the exported layer shifts.
- Keyframes can't be written on layers inside instances; the helper skips them.
- A component edit (e.g. rebuilding an arrow's vectors) drops instance overrides like colour; re-apply them after.
- Responses over ~48 KB fail: export PNGs through get_screenshot URLs, not SVG strings in the return value.
