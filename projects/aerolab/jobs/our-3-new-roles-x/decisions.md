# Decisions

## 2026-12-01, round 1
Picked: none
Rejected: a, b (intro/outro loops, 6-7)
Why (human's words): "at best a 6, 7 maybe. I would prefer a loop that does not have an intro/outro... the background needs to actually look like a pressure map working. Arrows should move with its flow and realistically simulate. But subtle."
Carry forward: static layouts, pressure background concept, ABC Repro type, orange accent on one arrow
Never again: entrance/exit choreography for social loops; fake background motion (zoom) standing in for real behavior

## 2026-12-01, round 2 (motion polish, v1 to v7)
Picked: v7 (independent critic 9.0)
Path: 6.5 -> 7.3 -> 8.2 -> 8.8 -> 8.8 -> 9.0
What moved the score: real flow simulation instead of fake zoom; a perfect seam (pure function of t, canvas state reset each frame); orange drawn along the arrow instead of colour blends (any white/orange blend reads salmon); even particle density (low-discrepancy births); never leaving a static partial-alpha remnant.
Carry forward: renderer in motion/ is reusable for any Aerolab pressure-map loop.
Never again: colour crossfades between white and orange; held offsets on emphasised elements; decorative hPa/"L" labels (declined, minimal text).
Human score: see scores.json

## 2026-12-01, round 2 feedback
Human: Ladder 01 v7 = 8 (critic said 9.0). Gap +1.0: critic missed glyph-level bugs (arrow tip overflow, arrow scale vs type, chip sizes) and the client's priority (the arrow sequence is "the most important thing to see").
Going forward: Ladder 01 only. Arrow box = capital letter box; arrows intro orange -> white one by one, hold, fade, loop.

## 2026-12-01, round 3 (Ladder 01 only)
Picked: r3v3 (critic 9.0 on the client-calibrated bar). Path 7.8 -> 8.4 -> 9.0.
Declined critic asks: move the low away from the type (client likes the background, must match Figma); brighter wind (client asked for subtler).
Lesson for the critic: inspect glyph geometry at 4-8x (tips, caps, chip heights, arrow scale vs cap height), not only motion.
Poster frame: the file starts at the full white ladder so X's preview shows the whole message.
Human score: see scores.json

## 2026-12-01, round 4 feedback (on r3v3)
Client: "ya casi estamos ready". No bounce/lean; ease-out only; staggered appearance (~0.5s apart, overlapping); staggered fade; fix brighter overlap at shaft/chevron joint while fading; loop must start at the beginning, not mid-sequence.
Applied: easeOutQuart draw-on 0.9s, easeOutCubic to-white 0.7s and fade 0.6s; starts 0.25/0.75/1.25s; fades 4.75/5.0/5.25s; each arrow composited on its own layer before fading; startAt 0; loop 6.8s.
Note: the poster-frame offset was my idea and the client found it weird. Don't change loop start without asking.

## 2026-12-01, round 4 result
Picked: r4v5 (critic 9.0). Path 8.6 -> 8.8 -> 8.9 -> 8.9 -> 9.0.
Key lesson: growing strokes piece by piece always leaves artefacts (stubs, nubs, pops, overlaps). Reveal the final glyph with soft fronts instead, ordered so every visible piece is joined: shaft tail -> point, then head tip-first.
Human score: see scores.json

## 2026-12-02, final
Human: r4v5 = 9.5 ("9.5-10 tranquilamente"). Critic 9.0. Shipped: export/our-3-new-roles-x_ladder01_loop_v3.mp4.

## 2026-12-02, round 5: Dami's feedback (head of design)
Feedback: "Está raro ese fondo de círculos concéntricos. Pondría la trama de líneas o flechitas de forma sutil."
Read as: try the original Wind 01 dash field (simulated wind, subtle) and the Ladder 01 dot grid (barely animated), keeping the approved arrow sequence.
Built: ladder01_wind (dash vanes turning with a slow periodic flow field + one gust per loop) and ladder01_dots (dot grid, gust nudges <=1.5px and brightens). Both dark, to keep the approved white-settling arrows; a light Ladder 01 version would need graphite arrows (ask).
Taste signal: concentric pressure rings read as odd to the head of design. Prefer quieter, more textural backgrounds (lines, dots).
Round 5 result: wind 7.3 -> 8.8 (+ the critic's two fixes for a 9, applied, not re-reviewed); dots 8.3 (ceiling ~8.6). Critic recommends wind. Both exported at 60fps for the client and Dami to choose.

## 2026-12-02, round 5 client feedback
Wind (critic 8.8): "quedó horrible". Deprecated. A pattern must be a fixed matrix; elements only rotate slightly in place following a wind pattern; short lines that never touch; no gradient, no width change.
Dots: picked, but no knockout behind type/arrows ("looks like a shadow"): one uniform pattern across the frame.
Critic miss: scored the simulated wind 8.8 while the client rejected the concept. The critic judged execution against my brief, not the brief against the client's intent. Patterns != simulations.

## 2026-12-09, round 6 client feedback
Both 9. Dots: done as is. Wind pattern: make the rotation a bit more visible, a breeze passing that turns the lines, "not crazy".
Applied in code, not rendered (client asked not to): swell +-7 -> +-9 deg, plus a breeze band crossing once per loop adding ~20 deg. Render with: node scripts/motion/capture.mjs --dir <job>/motion ladder01_wind 60 export/our-3-new-roles-x_ladder01_wind_loop.mp4

## 2026-12-10, HD delivery for X
Dots loop re-rendered at 1920x1080 60fps for upload (X shows up to 1080p; larger gains nothing). Type layers re-exported from Figma at 2x (3200x1800) so text stays sharp; render at 2x, area-downscaled. export/our-3-new-roles-x_ladder01_dots_loop_1080p.mp4

## 2026-12-18: rescored in the brand board
- Wind pattern 9 → 8. + Clean, minimal without being boring, fits Aerolab. − "El brand ya está quedando chico y aburrido."
- Dots 9 → 8.5. Same as wind, more minimal and sober, less chance of getting it wrong.
- Carried forward: logged as an open question in taste.md (brand range), not as a rule yet.
