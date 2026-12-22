"use client";

import { useEffect } from "react";

/**
 * Keyboard navigation for the home page.
 *
 *  - `J` / `ArrowDown` → next section; `K` / `ArrowUp` → previous section.
 *  - Inside the active section's cards: `L` / `ArrowRight` → next card;
 *    `H` / `ArrowLeft` → previous card. A horizontally scrollable card track
 *    (marked with `data-horizontal-track` or detected from its overflow) is
 *    scrolled card-by-card; otherwise the section's own cards are used, so the
 *    same keys work on desktop grids and on a phone where cards stack.
 *
 * The section is resolved from the current scroll position instead of stored
 * state, so wheel scrolling, anchor clicks and the browser's own scroll all
 * keep the keys in sync. The scroll target uses the same `scrollIntoView`
 * (`scroll-margin-top: 5rem`) as clicking a header anchor, and the motion is
 * disabled when the visitor asks for reduced motion.
 *
 * It deliberately refuses modified chords, auto-repeat, dialogs (`aria-modal`
 * / open `<dialog>`) and anything typed into a form field or editable region —
 * the header shortcuts (`a/c/b/p/f`, `W`, `M`, `T`) are separate listeners and
 * are not touched.
 *
 * ## `J` precedence (Sobre vs. next section)
 *
 * `J` is also the hero's "Sobre" shortcut. `NavShortcuts` owns `J` while the
 * hero is the active section: it clicks the Sobre anchor, which lands on
 * `#kpis` — the next section. This listener only takes `J` once the hero is
 * behind the reader, so pressing `J` again walks on to `#arquitetura`. `K`,
 * `H`, `L` and the arrows are exclusively section/card navigation. `W`
 * (WhatsApp) is a global shortcut owned by `NavShortcuts` and never handled
 * here.
 */

const SECTION_SELECTOR = "main section[id]";
const CARD_SELECTOR = "article, .home-card";
const TRACK_SELECTOR = "[data-horizontal-track], [data-card-track], [data-horizontal-cards]";

/**
 * `section[id] { scroll-margin-top: 5rem }` plus the document's
 * `scroll-padding-top` are both applied by `scrollIntoView` and by native
 * anchor links, so a section that has just been navigated to sits that far
 * below the viewport top. Detect the active section against the same line
 * (with a little slack) so the next keypress advances instead of repeating the
 * current target.
 */
const SECTION_DETECTION_SLACK = 12;

function activeSectionLine(): number {
  const rootPadding = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop,
  );
  const firstSection = document.querySelector<HTMLElement>(SECTION_SELECTOR);
  const margin =
    firstSection === null
      ? 80
      : Number.parseFloat(window.getComputedStyle(firstSection).scrollMarginTop) || 80;

  return (Number.isFinite(rootPadding) ? rootPadding : 0) + margin + SECTION_DETECTION_SLACK;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return Boolean(
    target.closest(
      "input, textarea, select, [contenteditable='true'], [role='textbox'], [role='combobox']",
    ),
  );
}

function hasOpenDialog(): boolean {
  return document.querySelector("[aria-modal='true'], dialog[open]") !== null;
}

function sections(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR));
}

/**
 * Index of the section currently occupying the top of the viewport. When the
 * page is at its end the last section wins even if it is shorter than the
 * viewport and never reaches the scroll margin — otherwise the last band would
 * be unreachable by keyboard.
 */
function currentSectionIndex(list: HTMLElement[]): number {
  const line = activeSectionLine();
  const documentElement = document.documentElement;
  const atBottom =
    window.scrollY + window.innerHeight >= documentElement.scrollHeight - 2;

  if (atBottom) {
    return list.length - 1;
  }

  let index = 0;
  for (let i = 0; i < list.length; i += 1) {
    const section = list[i];
    if (section !== undefined && section.getBoundingClientRect().top <= line) {
      index = i;
    }
  }
  return index;
}

/** Innermost matched cards, in DOM order, so a card wrapper never counts twice. */
function cardElements(root: HTMLElement): HTMLElement[] {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(CARD_SELECTOR));
  return candidates.filter(
    (candidate) => !candidates.some((other) => other !== candidate && candidate.contains(other)),
  );
}

/**
 * The active section's horizontal card list, if it has one. Explicitly marked
 * tracks win; otherwise an overflowing `overflow-x: auto|scroll` box counts
 * only when it actually contains at least two cards (this keeps code panels
 * and other prose scrollers out of card navigation).
 */
function horizontalTrack(section: HTMLElement): HTMLElement | null {
  const marked = section.querySelector<HTMLElement>(TRACK_SELECTOR);
  if (marked !== null) {
    return marked;
  }

  const candidates = Array.from(section.querySelectorAll<HTMLElement>("div, ul, ol"));
  return (
    candidates.find((candidate) => {
      if (candidate.scrollWidth <= candidate.clientWidth + 4) {
        return false;
      }
      const overflowX = window.getComputedStyle(candidate).overflowX;
      if (overflowX !== "auto" && overflowX !== "scroll") {
        return false;
      }
      return cardElements(candidate).length >= 2;
    }) ?? null
  );
}

function trackCards(track: HTMLElement): HTMLElement[] {
  const direct = Array.from(track.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement &&
      child.matches("article, li, a, [data-card], [data-nav-card], .home-card"),
  );
  return direct.length >= 2 ? direct : cardElements(track);
}

function clearCardSelection(): void {
  for (const card of document.querySelectorAll<HTMLElement>('[data-nav-card-current="true"]')) {
    card.removeAttribute("data-nav-card-current");
  }
}

function moveSection(direction: 1 | -1): boolean {
  const list = sections();
  if (list.length === 0) {
    return false;
  }

  const current = currentSectionIndex(list);
  const nextIndex = current + direction;
  const target = list[nextIndex];
  if (target === undefined) {
    return false;
  }

  clearCardSelection();
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  return true;
}

function moveCard(direction: 1 | -1): boolean {
  const list = sections();
  const section = list[currentSectionIndex(list)];
  if (section === undefined) {
    return false;
  }

  const track = horizontalTrack(section);
  const cards = track !== null ? trackCards(track) : cardElements(section);
  if (cards.length === 0) {
    return false;
  }

  const selected = cards.findIndex(
    (card) => card.getAttribute("data-nav-card-current") === "true",
  );

  let nextIndex: number;
  if (selected === -1) {
    nextIndex = direction > 0 ? 0 : cards.length - 1;
  } else {
    nextIndex = selected + direction;
    if (nextIndex < 0 || nextIndex >= cards.length) {
      return false;
    }
  }

  const nextCard = cards[nextIndex];
  if (nextCard === undefined) {
    return false;
  }

  for (const card of cards) {
    card.removeAttribute("data-nav-card-current");
  }
  nextCard.setAttribute("data-nav-card-current", "true");
  nextCard.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "nearest",
    inline: "nearest",
  });
  return true;
}

export function HomeKeyboardNav() {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent): void {
      if (event.defaultPrevented || event.repeat) {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      if (isEditableTarget(event.target) || isEditableTarget(document.activeElement)) {
        return;
      }
      if (hasOpenDialog()) {
        return;
      }

      const key = event.key;
      const isArrow = key.startsWith("Arrow");
      if (isArrow && event.shiftKey) {
        return;
      }

      /**
       * `J` on the hero is the "Sobre" shortcut and belongs to NavShortcuts.
       * Leave it unhandled while a visible `[data-shortcut="j"]` control sits
       * in the active section; once that section is scrolled past, J walks to
       * the next section as usual. Kept independent of listener mount order.
       */
      if (key === "j" || key === "J") {
        const active = sections()[currentSectionIndex(sections())];
        const shortcut = active?.querySelector<HTMLElement>('[data-shortcut="j"]');
        if (shortcut !== null && shortcut !== undefined && shortcut.getClientRects().length > 0) {
          return;
        }
      }

      let handled = false;
      switch (key) {
        case "j":
        case "J":
        case "ArrowDown":
          handled = moveSection(1);
          break;
        case "k":
        case "K":
        case "ArrowUp":
          handled = moveSection(-1);
          break;
        case "l":
        case "L":
        case "ArrowRight":
          handled = moveCard(1);
          break;
        case "h":
        case "H":
        case "ArrowLeft":
          handled = moveCard(-1);
          break;
        default:
          break;
      }

      if (handled) {
        event.preventDefault();
      }
    }

    document.documentElement.dataset.homeKeyboardNav = "ready";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      delete document.documentElement.dataset.homeKeyboardNav;
    };
  }, []);

  return null;
}
