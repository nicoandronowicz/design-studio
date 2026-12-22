# Taste log: Aerolab

Brand-level learnings from picks across jobs. Agents read this every round. Rules backed by one job are marked (weak) until a second job confirms them.

## Likes
- Centred zigzag ladder (Ladder 01) over left-aligned stacks for announcement posts. [our-3-new-roles-x, 2026-12-01] (weak)
- Meteorological background that actually behaves like weather: contours from a real pressure field, wind that follows the isobars, clockwise around lows (southern hemisphere, Buenos Aires). [our-3-new-roles-x] (weak)
- Arrows sized to the capital-letter box, stroke matching the letter stems (~8px at 84px type). [our-3-new-roles-x] (weak)
- Orange as a moment, not a state: an element arrives orange and settles to white. [our-3-new-roles-x] (weak)
- Motion that is staggered and overlapping (~0.5s apart), ease-out only, decelerating into place. [our-3-new-roles-x] (weak)
- Background very subtle: ~12-14% white for pattern marks. [our-3-new-roles-x] (weak)

## Dislikes
- Background knockouts/dimming behind type and icons: reads as a shadow. Patterns run uniformly under everything. [our-3-new-roles-x r5, client]
- Simulated, drifting texture for a pattern background ("quedó horrible"). Patterns are fixed matrices; elements may only rotate slightly in place. [r5, client]
- Concentric pressure rings as a background (head of design: "raro"). [r5, Dami]
- Intro/outro title-card loops on social; fake background motion (zoom) standing in for real behaviour. [r1, 6.5]
- Bounce, overshoot, lean/push, aggressive acceleration curves. [r4 feedback]
- Any colour blend between white and orange (reads salmon/brown). [r2]
- Anything glyph-level off: line caps poking past a chevron, mismatched chip heights, arrows out of scale with type. [r2 feedback, 8/10]
- Long empty stage in a loop; long waits between sequenced elements. [r4]
- Loops that start mid-sequence. [r4]

## Background patterns (r5)
- Fixed grid (same matrix for dots or lines), uniform opacity, uniform under type. Lines short enough never to touch, constant width, no taper, no gradient. Motion = slight rotation in place following a wind pattern, nothing travels.
- The rotation should read as a breeze passing (a soft band turning lines ~20deg once per loop), visible but calm. Dots: a nudge <=1.5px is enough. [r6, both scored 9]

## What the 9s share (from r4v5, 9.5)
- One hero motion (the arrow sequence), everything else ambient and quiet.
- Every element is always its final, exact geometry; motion reveals it, never rebuilds it piece by piece.
- No frame, inspected at 4-8x, shows a stub, nub, overlap, halo or off-palette blend.

## Documents (PDF proposal classic)
From the Endeavor One 2027 proposal (Nov 2026), Nico's feedback. Spec: `templates/deliveries/pdf-proposal-classic/`.
- White pages in the Aerolab brand; the client appears only as its logo, never its colors. [endeavor-proposal, 2026-11] (weak)
- Mostly text, easy to read and forward inside the client's company, with a small roadmap and a few visual elements. [endeavor-proposal] (weak)
- Icons in soft foam boxes, small orange accents, dawn-tinted notes and a total bar carry the visual weight. [endeavor-proposal] (weak)
- One PDF file at the end, never one file per page. [endeavor-proposal] (weak)
- Liked the result as a whole: "whatever skill or combination of things you used, keep them". [endeavor-proposal]

## Proposal decks (animated)
From the app proposal of December 2026: 51 notes in two rounds, then 9.5. Full rules: `templates/deliveries/animated-deck-proposal/README.md`.
- Titles are one to three word labels; no slogans, no AI or colloquial lines. Same as in documents. [app-proposal-deck, endeavor-proposal]
- Show the product working inside the slide instead of linking out to it. [app-proposal-deck] (weak)
- Contents and dividers read like a book index: names and slide numbers, no chips. [app-proposal-deck] (weak)
- Icons on every list, and the same number of text lines on every item. [app-proposal-deck] (weak)
- Dark gradients need grain; background art stays subtle and doesn't float. [app-proposal-deck] (weak)
- Generous space above the footer; footer in small, faint caps. [app-proposal-deck] (weak)
- Price slide: the number, one line, what it includes. Anything else goes on another slide. [app-proposal-deck] (weak)
- Cases in the case's own brand, as a bento with real mockups, never one cropped image. [app-proposal-deck] (weak)

## Open questions
- Is the minimal Aerolab system getting too small and boring? Nico, board 2026-12-18, on the wind pattern (8, down from 9): "el brand ya está quedando chico y aburrido". Dots rescored 8.5 (from 9): sober, less room to go wrong. Nico confirmed it's about the brand, not the piece.
- **Rebrand coming.** The brand team is building a new system with new guidelines (Nico, 2026-12-18). Until it lands, keep using the current kit and don't redesign the brand inside a job. When it arrives: extract it as kit v2 (brand-extract skill, approval gate), keep v1 in `brand/v1/` for reference, and re-check every rule in this file against v2 before agents use it. Rules marked (weak) are the first to drop.

## Critic blind spots
- Critic scored r2 v7 at 9.0, client 8: critic judged motion and missed glyph geometry. Fixed by having the critic inspect at 4-8x with a glyph checklist; after that, critic 9.0 vs client 9.5. Critics stopped scoring on 2026-12-22; the checklist stays.
