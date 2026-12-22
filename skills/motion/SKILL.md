---
name: motion
description: How to make looping motion for social posts and brand pieces that lands near-final on the first serious round. Use whenever someone asks for an animated version, a loop, a video or motion of a design ("hacela animada", "un loop para X", "make it move"), for /motion, or any MP4/GIF export. Encodes the learnings from "Our 3 new roles" (6.5 -> 9.5).
---

# Motion

Built from one job's 20 iterations (`projects/aerolab/jobs/our-3-new-roles-x`, client 9.5). Rules marked **[hard]** cost a full round when broken. The rest are defaults you can argue with.

## 1. Before any code: the motion brief (6 answers)

Write these into the job's `brief.md` under `## Motion` and get a yes at the brief gate. Every one of them was a round of feedback last time.

| Question | Default (from taste) |
|---|---|
| What is the hero motion, the one thing to see? | One element or group. Everything else is ambient. |
| Structure: ambient loop, or sequence (enter, hold, leave)? | Sequence for announcements; ambient for backgrounds. |
| Where does the loop start? | **At the beginning of the sequence. Never mid-sequence.** [hard] Ask before changing. |
| Loop length and dead air? | 5-7s. Empty stage <= 0.5s total. Hold the complete state >= 1.8s. |
| Accent behaviour? | Accent is a moment: arrives in orange, settles to white. |
| Background: none, **pattern** (fixed matrix, marks only rotate/nudge in place) or **simulation** (things travel)? | Pattern. Check `projects/<brand>/brand/motion/` first and reuse a module. This one question cost three rounds on the reference job. |

Then write the timeline table (Emil Kowalski's `choreograph` format: element, role, start, duration, motion, relationship) and show it at the brief gate.

## 2. Craft rules

**Easing and rhythm**
- Ease-out only for everything that arrives or leaves. No bounce, overshoot, lean or push. [hard]
- Stagger overlapping items ~0.5s apart, one after another. Long waits read as a queue. [hard]
- Leave in sequence too, same order as entry, shorter (0.6s).
- Draw-on 0.9s easeOutQuart, settle-to-white 0.7s easeOutCubic, fade 0.6s easeOutCubic. (`MotionKit.seqState`)

**Geometry and drawing**
- Never grow strokes piece by piece. Every element is always its exact final geometry; motion reveals it with soft fronts (`MotionKit.revealStrokes`). Growing strokes always produced a stub, nub, pop or overlap somewhere. [hard]
- Order the reveal so every visible piece is joined to something already visible. For arrows: shaft tail -> point, then the head tip-first (`MotionKit.arrowParts`). [hard]
- Each hero element gets its own layer at full opacity, then one alpha. Fading individual strokes makes their overlaps brighter. [hard]
- Never blend accent and white (or any two brand colours) through alpha or RGB mixing: it reads salmon/brown. Move a front across instead. [hard]
- Hero glyphs match the type: an icon's box = the capital-letter box, stroke = the letter stem. Line caps must not poke past joins. [hard]

**Pattern backgrounds** (client, r5: the simulated version was "horrible")
- A pattern is a fixed matrix (same grid for dots or lines, ~24px). Marks never travel; at most they rotate a few degrees in place following a wind pattern, or nudge <=1.5px. [hard]
- Uniform under everything: no knockouts or dimming behind type and icons, it reads as a shadow. [hard]
- Lines short enough never to touch at any rotation (length < spacing / 2), constant width, no taper, no opacity gradient. [hard]
- Ask whether the client wants a pattern or a simulation before building; they are different briefs.

**Ambient simulations** (only when a simulation was asked for)
- Simulate the real thing (pressure field, flow) rather than faking it (zoom, pulse).
- Ambient motion is slower than the thing it carries: contour drift ~2-3 px/s median, wind 8-30 px/s. Measure it.
- Keep moving particles off the type (clearance ~70px). Static patterns are the exception: they run under everything.
- Very subtle: contour lines 8-13% white, particles ~30%, short tapered trails.

**Loop integrity**
- The renderer is a pure function of t, wrapped into [0, T). Reset all canvas state every frame. Verify frame(T) == frame(0) at 0 difference. [hard]
- Periodic everything: every drift term is a sine of the loop period.
- Downscale 2x renders with area averaging (Lanczos leaves a dark halo).

## 3. Process: get to a 9 in one serious round

1. **Brief gate**: the 5 answers + timeline table approved.
2. **Static first**: the frame at the full-hold moment must already be a 9 as a still. Glyph-level QA in Figma at 4-8x (caps, joins, chip sizes, icon scale vs cap height) before any motion.
3. **Build**: copy `templates/motion/` into `jobs/<job>/motion/`, export type layers with the Figma export helper (`scripts/figma/`), set geom.json, use a brand background module or write one, then the renderer with `MotionKit`.
4. **Automated QA** (`node scripts/motion/review.mjs ...`, ~30s): seam = 0, hero growth <= 1.6x/frame, no halo. Fix before any human or critic sees it.
5. **Critic** (`critic-motion` agent): inspects at 4-8x, uses the QA artifacts (strip, phone), returns flaws and no score. Loop until nothing is broken, max 3 rounds before showing the human.
6. **Human gate**: send a 30fps MP4. On a pick, export 60fps at the platform's max (X and LinkedIn: 1920x1080 for 16:9). Export the Figma type layers at 2x for it (the export helper with `rescale(2)`), or the text upscales soft.
7. **Log**: scores.json per version (human scores), decisions.md, then `/compile`.

## 4. Tools

| Tool | Use |
|---|---|
| `scripts/motion/kit.js` | Easing, wrap, layers, soft-front reveal, Aerolab arrow parts, sequence state |
| `scripts/motion/capture.mjs` | `--dir <job>/motion <layout> <fps> <out.mp4>` renders and encodes; `--frames` for stills |
| `scripts/motion/review.mjs` | Automated QA + strip + phone preview |
| `templates/motion/` | Starter renderer (sequence of arrows on a plain background) |
| `projects/<brand>/brand/motion/` | Brand background modules. Aerolab: `backgrounds.js` with `pressure`, `wind` (line matrix) and `dots`; served at `/brand/` by capture.mjs |
| Reference job | `projects/aerolab/jobs/our-3-new-roles-x/motion/` (arrow sequence 9.5; dots and wind pattern 9) |

Figma motion is fine for simple UI transitions. For simulations (flow, fields) or glyph reveals with masks, render in code and keep Figma as the source of the static layers.
