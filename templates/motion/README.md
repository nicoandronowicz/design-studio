# Motion starter

Copy this folder to `projects/<project>/jobs/<job>/motion/`, then:

1. Export the static type layer from Figma as a transparent 1600x900 PNG into `assets/` (hide moving layers with opacity 0, never `visible=false`) and set `"fg": "assets/<name>.png"`.
2. Put hero element positions and timings in `geom.json` (the defaults are the timings the client scored 9.5).
3. Add the ambient layer in `drawAmbient(t)`.
4. Render: `node scripts/motion/capture.mjs --dir <this folder> main 30 review/r1/main.mp4`
5. QA: `node scripts/motion/review.mjs --dir <this folder> --layout main --out <this folder>/review/r1 --hero x,y,w,h --hero-times 0.05,1.05`

Rules and process: `skills/motion/SKILL.md`.
