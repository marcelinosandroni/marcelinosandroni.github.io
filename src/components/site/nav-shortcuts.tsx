"use client";

import { useEffect } from "react";

/**
 * Single-key shortcuts for every control the UI advertises — the header
 * keycaps (`A` Agente, `C` Currículo, `B` Blog, `P` Projetos, `F` Falar) and
 * the hero CTAs (`W` WhatsApp, `J` Sobre).
 *
 * ## Why it clicks instead of navigating
 *
 * The keycap sits inside the real `<a>` it stands for. Pressing the key finds
 * that anchor by its `data-shortcut` attribute and clicks it, so the shortcut
 * travels the exact same path as a mouse: `next/link`'s client navigation on a
 * route change, an in-page scroll on a fragment, the link's own `target` and
 * `rel` on an external one. There is no second list of destinations to keep in
 * step, and a link that disappears from the page takes its shortcut with it.
 *
 * The lookup is document-wide rather than header-scoped: `W` (WhatsApp) and
 * `J` (Sobre) live on the hero, not inside `#site-header`, and a header-only
 * query silently ignored them.
 *
 * ## `J` precedence (Sobre vs. next section)
 *
 * `J` is both the hero's "Sobre" shortcut and `HomeKeyboardNav`'s "next
 * section" key. Inside a `<main>` section a shortcut is contextual: a
 * navigation key (`J`, `K`, `H`, `L`) only fires this listener while its own
 * section is the active one. On the hero, `J` clicks Sobre, which lands on
 * `#kpis` — the next section. Once the reader scrolls past the hero, this
 * listener leaves `J` alone and `HomeKeyboardNav` moves to the next section.
 * Header shortcuts (outside `<main>`) and non-navigation keys such as `W`
 * stay global.
 *
 * ## What it refuses
 *
 * Modified chords (the browser owns those), auto-repeat, anything typed into
 * a field or editable region, and open dialogs. The theme's `T` is registered
 * separately by its own control and is deliberately not in this set.
 */
const NAV_KEYS = new Set(["j", "k", "h", "l"]);
const SECTION_SELECTOR = "main section[id]";
const SECTION_DETECTION_SLACK = 12;

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return (
    target.isContentEditable ||
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.closest("[contenteditable='true'], [role='textbox'], [role='combobox']") !== null
  );
}

function hasOpenDialog(): boolean {
  return document.querySelector("[aria-modal='true'], dialog[open]") !== null;
}

/** Same geometry and scroll line `HomeKeyboardNav` resolves the active section with. */
function activeSectionId(): string | null {
  const sections = Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR));
  const first = sections[0];
  if (first === undefined) {
    return null;
  }

  const rootPadding = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop,
  );
  const margin =
    Number.parseFloat(window.getComputedStyle(first).scrollMarginTop) || 80;
  const line = (Number.isFinite(rootPadding) ? rootPadding : 0) + margin + SECTION_DETECTION_SLACK;

  const documentElement = document.documentElement;
  if (window.scrollY + window.innerHeight >= documentElement.scrollHeight - 2) {
    return sections[sections.length - 1]?.id ?? null;
  }

  let active = first;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) {
      active = section;
    }
  }
  return active.id;
}

function isVisible(element: HTMLElement): boolean {
  return element.getClientRects().length > 0 && window.getComputedStyle(element).visibility !== "hidden";
}

export function NavShortcuts() {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent): void {
      if (event.defaultPrevented || event.repeat) {
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (isEditable(event.target) || isEditable(document.activeElement) || hasOpenDialog()) {
        return;
      }

      const key = event.key.toLowerCase();
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>(`[data-shortcut="${key}"]`),
      ).filter(isVisible);

      const link = candidates.find((candidate) => {
        const section = candidate.closest("main section[id]");
        if (section === null || !NAV_KEYS.has(key)) {
          return true;
        }
        return section.id === activeSectionId();
      });

      if (link === undefined) {
        return;
      }

      event.preventDefault();
      link.click();
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
