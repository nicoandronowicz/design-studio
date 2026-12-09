# Aerolab: brand summary for agents

Full source material in `source/`. This is the short version agents must follow.

**Feel:** elevated, expert, human. Geometric precision built on the golden ratio. Visual language from meteorological reports: wind fields, currents, cloud forms, data plots.

**Voice:** a smart, confident friend who happens to be a world-class expert. Short headlines, direct sentences, real personality. Never press release, LinkedIn bro, or pitch deck. No "innovative", no buzzwords.

**Color:** dark (graphite) or light (cloud-white / foam) grounds, color as accent. Twilight blue panels are allowed for brand moments.

**Type:** ABC Repro for everything. JetBrains Mono only for technical labels. Big type, tight leading on display sizes.

**Motifs:** kite pattern, dash field, clouds, loops. One per piece. Patterns recede behind content.

**Margins:** at least half the headline size.

**Do:** one idea per piece, generous space, exact geometry.
**Don't:** gradients, drop shadows, rounded friendly blobs, stock 3D, emoji decoration, filler subtitles, fake code or data used as decoration.

## Fonts
Licensed: ABC Repro Regular (otf, woff2) and Medium (woff2). Everything else Aerolab has from Dinamo is the **Unlicensed Trial** set (Bold, Light, Black, Mono, Variable...): fine for internal tests, never for published pieces. If a design needs Bold or Mono in production, flag that the license doesn't cover it yet.
Source: private repo `Aerolab/brand-assets-private` (`aerolab/fonts/`). `scripts/fonts/install.sh` syncs them into `brand/fonts/` (gitignored: this repo is public) and installs them as system fonts, so HTML renders use the real face. If they're missing, renders fall back to Inter: say so at every gate.
