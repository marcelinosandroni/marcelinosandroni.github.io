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

- **Portrait** — the reference uses a stock photo. The build ships the
  production `portrait-loop.webm` loop inside the same HUD card (`IA // MATRIX`,
  `STATUS: ONLINE`), so no mock photo is committed.
- **Header** — the reference advertises four nav items; the real site has seven
  destinations, all carrying their keycap (`V C S E R P B`) plus the hero's
  primary action (`F` → `#contact`). Every keycap is a working shortcut
  (`NavShortcuts`), not decoration.
- **Hero proof band** — the three claims strip stays below the CTAs: it is a
  repository contract (`home-overview.spec.ts`) and the only numbers a reader is
  guaranteed to see above the fold.
- **Contact band** — the reference's static contact list is replaced by the
  briefing gateway already in the repo (WhatsApp / e-mail + 5-field structured
  briefing drawer).

## What the parity pass changed

- Hero `<h1>` typewriter (`HeroHeadline`): server-renders the full sentence
  (`sr-only`, name + headline) and rotates the closing phrase client-side,
  respecting `prefers-reduced-motion`.
- Header: keycap shortcuts on every nav item, working single-key navigation,
  and the lime primary CTA on `md+`.
- Section headings: lime accents on the executive core (`arquitetura distribuída
  resiliente`) and the applied-AI band (`Contratos Rígidos, Telemetria & Swarms
  Autônomos`); full-spectrum header is a two-column heading + note, as in the
  reference.
- `.hero-title` and the owner's name in the `<h1>` restored (contract asserted
  by `pdf-download.spec.ts`).
