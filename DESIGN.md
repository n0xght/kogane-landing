# DESIGN.md — Kogane Store Landing Page

## Concept Card
- **Style:** Clean modern editorial with layered aurora mesh hero (`Rebecca Purple` + `Razzmatazz` + `Tropical Mint`) over subtle grid & grain, crisp `Porcelain` canvas, hairline rules, and soft floating cards (non-brutalist).
- **Palette:**
  - Razzmatazz: `#f61067` (hero mesh glow, `failed` status, warning badge tint via accessible `#ad0646`, active switcher indicator, CTA hover)
  - Rebecca Purple: `#5e239d` (hero base, headings, ink, dark status section band, deep footer `#3b1366`)
  - Tropical Mint: `#00f0b5` (hero primary pill CTA, hero mesh glow, `success` matrix cells, copied state, price highlight)
  - Tropical Mint 2: `#6decaf` (`success` badge background, CTA hover, matrix cell edge)
  - Porcelain: `#f4f4ed` (main canvas, text on purple, floating cards)
- **Typography:** `Inter` (headings weight 500 tight tracking `-0.025em`) + `IBM Plex Mono` (tabular numerals, commands, status codes, badges).
- **Data Sync:** Live anonymized activity data lives in `src/data/activity.json` (max 7 rows in feed tab, up to 50 slots in matrix tab).
