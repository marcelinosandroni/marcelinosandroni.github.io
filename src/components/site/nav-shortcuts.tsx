"use client";

import { useEffect } from "react";

/**
 * The header's single-key shortcuts — the keycaps the navigation advertises.
 *
 * ## Why it clicks instead of navigating
 *
 * The keycap sits inside the real `<a>` it stands for. Pressing the key finds
 * that anchor by its `data-shortcut` attribute and clicks it, so the shortcut
 * travels the exact same path as a mouse: `next/link`'s client navigation on a
 * route change, an in-page scroll on a fragment, the link's own `target` and
 * `rel` on an external one. There is no second list of destinations to keep in
 * step, and a link that disappears from the header takes its shortcut with it.
 *
 * ## What it refuses
 *
 * Modified chords (the browser owns those), auto-repeat, and anything typed
 * into a field — a shortcut that fires while someone is writing a briefing is
 * a bug, not a feature. The theme's `T` is registered separately by its own
 * control and is deliberately not in this set.
 */
export function NavShortcuts() {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent): void {
      if (event.defaultPrevented || event.repeat) {
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;

      if (target !== null) {
        const tag = target.tagName;

        if (target.isContentEditable || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
          return;
        }
      }

      const key = event.key.toLowerCase();
      const link = document.querySelector<HTMLElement>(`#site-header [data-shortcut="${key}"]`);

      if (link === null) {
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
