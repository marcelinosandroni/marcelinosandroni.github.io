# Home redesign — visual parity with Stitch 469b

Reference screen: **"Marcelino Sandroni Dias — Portfólio Redesign"**
(`469b87e32f094344a1e9bc80fc9771b0`), rendered from the exported HTML at the
same viewports as the production build.

| File | What it is |
| --- | --- |
| `compare-top-1440.jpg` | Stitch reference (left) × dev build (right), 1440×900 |
| `compare-top-390.jpg` | Stitch reference (left) × dev build (right), 390×844 |
| `home-full-1440.jpg` | Full home page, desktop, production build |
| `home-full-390.jpg` | Full home page, mobile, production build |

## Deliberate departures from the reference

- **Portrait** — the reference uses a stock photo. The build ships the owner's
  own portrait (`portrait-1280.webp` + loop video) inside the reference's HUD
  card (`[ MARCELINO SANDRONI ]`, `STATUS: ONLINE`, `IA // MATRIX`).
- **Header rail on a phone** — the reference hides its main navigation below
  `md`; the build keeps the four links, so they get their own scrollable row and
  the rail's lime CTA is desktop-only (the hero's WhatsApp button is the mobile
  conversion path).
- **Owner control** — the reference lists three utility controls (audio, theme,
  language); the build keeps its fourth (owner lock) beside them at the same size.
- **Narrative years** — the hero paragraph spells both career periods
  (`2005–2020`, `2021–2026`); the unit contract requires every claim to carry its
  arithmetic window.
- **Contact band** — the reference's static contact list is replaced by the
  briefing gateway already in the repo (WhatsApp / e-mail + 5-field structured
  briefing drawer).

## What this parity pass changed

- **Header** — back to the reference's rail: four prime destinations only
  (`Agente` A, `Currículo` C, `Blog` B, `Projetos` P), active item as a lime pill
  with the pulsing dot, utilities (`Audio` bars + `[M]`, theme `T`, owner lock,
  language) and the lime CTA `Falar com o Agente` `F`. The per-section anchors
  are gone from the rail; the rail is a map of the site, not a table of contents.
- **Hero** — eyebrow pill, typewriter `<h1>` (server-rendered full sentence,
  caret inline and scaling with the type), narrative, WhatsApp primary (`W`) +
  `Sobre` secondary (`J` `↓` → `#kpis`), then the channel row
  `↗ GitHub · ↗ LinkedIn · ↗ E-mail | Modalidades: CLT / PJ · Remoto`.
  The role line and the three-figure proof band left the hero: the reference has
  neither, the claims live in the KPI matrix the secondary button scrolls to.
- **Specs** — `home-redesign`, `home-overview` and `dev-environment` e2e assert
  the four-item rail, the keycaps, the WhatsApp CTA, the channel row and the
  absence of the proof band.
