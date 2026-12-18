# design-studio

This repo is a design workflow (a Claude Code plugin: skills/, agents/, commands/, scripts/) plus brand projects (projects/<brand>/).

When the person asks to design, make or explore any visual piece (posts, carousels, slides, sections, banners, animations), in any language, or says "sigamos" on a design job: load and follow `skills/design-studio/SKILL.md`, section **Autopilot**. Start with the job cover message and the setup card. Motion requests also load `skills/motion/SKILL.md`.

- Active brand: `.studio/active` (default `aerolab`). Brands live in `projects/<brand>/` (kit, taste, scoreboard, jobs, brand/motion).
- Step-by-step guide with who does what: `docs/workflow.md`.
- Each brand has a board (claude.ai artifact) for scores and feedback: URL in `projects/<brand>/board/board.json`. Upload each round there and read it back with `scripts/board.mjs sync` (skill section **Brand board**). Studio-wide craft rules: `studio/taste.md`.
- Fonts: at the start of design work run `scripts/fonts/install.sh`. Licensed fonts live in the private repo `Aerolab/brand-assets-private` (`<brand>/fonts/`), cloned next to this repo; if it isn't attached to the session, attach it and clone it to `../brand-assets-private`. Trial fonts (`fonts/trial/`) are for internal tests only. Never commit font files here (public repo).
- Commit and push finished work; final exports in `export/` are versioned.
