# Calibration

A blind check of critic scores against a person's. Critics no longer score in the workflow (see the decision at the end), so run this only to test bringing a score back.

1. Pick about 10 pieces that cover the whole range: human work that could be a 9-10, average commercial work, studio output, one-prompt AI output, and a couple of weak ones. Shuffle them and give them neutral names (p01...).
2. Critics score them blind: only the images and the scale, one fresh agent per critic, no scoreboard, no taste.md, no sources. Drop Brand fidelity, it does not apply to other brands' work.
3. The person scores the same pieces in `templates/calibration/calibration.html` (an artifact with its own db). Critic scores and sources stay in `sealed/<set>`, which the page never reads.
4. When the person says "listo", copy each sealed entry to `reveal/<piece>` and the page shows both scores side by side.
5. Write the result here as `<set>.json` and act on it: order first (do both rank the pieces the same way?), then the gap at the top, middle and bottom.

Third-party images are for internal reference. Keep them in the private artifact with credit and link; never commit them.

| Set | Date | Pieces | Board | Status |
|---|---|---|---|---|
| c1 | 2026-12-22 | 10 | https://claude.ai/artifact/J6uvgrRp9oMRuuSM1huHPU | done: `c1.json`. Critics do not rank like Nico above the weak pieces. Draft fix `scale-v2-draft.md` was rejected in c2 |
| c2 | 2026-12-22 | 10 | https://claude.ai/artifact/JbnChSHjrmRRX7j2kWDvzo | done: `c2.json`. Both drafts failed: scale v2 ranks worse than the current scale out of sample, and the draft explorer rules lost both pairs |
| c3 | 2026-12-22 | 4 | https://claude.ai/artifact/Ezp4b58HxthkguyddamuWg | done: `c3-images.md`. Tests how images are made, not critics. Neither method passed, no rule changed |

## What two sets say (2026-12-22)

Counting only the pieces Nico scored above 2, across both sets (57 pairs):

| Critic | Same order as Nico | Opposite order | Tied |
|---|---|---|---|
| Current critics, plain average | 29 | 26 | 2 |
| Critic with the other set as examples, run 1 | 25 | 25 | 7 |
| Critic with the other set as examples, run 2 | 32 | 20 | 5 |

- Scale v2 looked good on c1, where it was written, and fell to 10 and 12 of 31 pairs on c2 (current critics: 18 of 31).
- None of these is reliable enough to rank good options. Do not write another scale from the same twenty pieces.
- Critics are too low on human work with a strong personality and a visible flaw, and too high on tidy but empty work.
- **Decision (Nico, 2026-12-22): critics lose the score.** They find concrete flaws, those get fixed, and the human sees every option in random order without scores. Only what is still broken is dropped. The cost is one or so more weak option per round.

## Do critics find what is broken? (2026-12-22)

A first check of the new critic instructions. Six defects planted in two of four studio pieces: a wrong time, a typo, invisible text, a button label wider than its button, a title spilling off its shape, and two text blocks colliding. Layout, copy and craft critics each saw all four, one run per critic, without being told anything was planted.

- Each of the three found all six and marked them `blocker`.
- No false blocker on the two untouched pieces (Nico: 9 and 8). They got three `fix` lines between them.
- Limits: the defects were obvious ones, on four pieces, and `critic-brand` and `critic-motion` were not tested. Subtle defects are still unknown.
