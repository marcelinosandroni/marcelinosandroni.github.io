"use client";

import { useEffect, useState } from "react";

/** Pause after a phrase lands, before it is erased again. */
const HOLD_MS = 2800;
/** Per-character cadence while typing. */
const TYPE_MS = 42;
/** Per-character cadence while erasing. */
const DELETE_MS = 22;
/** Beat between an erased phrase and the next one. */
const GAP_MS = 340;

export interface HeroHeadlineProps {
  /** The owner's name — carried in the heading for the document outline, not shown. */
  name: string;
  /** The fixed part of the headline — the discipline. */
  lead: string;
  /** The first (and server-rendered) closing phrase. */
  tail: string;
  /** Further closing phrases the headline rotates through. */
  alternates: readonly string[];
}

/**
 * The hero `<h1>` — the only one on the page — with the reference's typewriter.
 *
 * ## What is server-rendered and what moves
 *
 * The complete sentence is always in the accessibility tree: an `sr-only` span
 * carries `lead` + `tail`, so a screen reader, a crawler and an e2e assertion
 * read the same headline the page opens with. The visible spans are
 * `aria-hidden`, because a cursor cycling through marketing phrases is motion,
 * not content.
 *
 * The server renders the first phrase in full rather than an empty box: the
 * headline is the LCP element, and a client that clears it on hydration would
 * trade a first paint for a flicker. The rotation starts after a hold instead.
 *
 * ## Why the fixed lead and the rotating phrase are separate blocks
 *
 * Inline, the rotating phrase shared line boxes with the fixed lead: as the
 * phrase grew or shrank, the lead rewrapped and its box — and the hero below
 * it — moved. The fixed lead is now its own `display: block` line, so its
 * width, height and position depend only on the column and the type scale,
 * never on the phrase. The rotating phrase sits on its own block whose height
 * is reserved for the longest phrase at every breakpoint (`.hero-title-rotating`),
 * so typing and erasing cannot change the height of the heading either.
 *
 * Reduced motion is honoured by never starting the timer — the markup is
 * already the finished state, and the caret is hidden by CSS.
 */
export function HeroHeadline({ name, lead, tail, alternates }: HeroHeadlineProps) {
  const key = [tail, ...alternates].join("\u0001");
  const [phrase, setPhrase] = useState(tail);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const phrases = key.split("\u0001");
    let index = 0;
    let chars = phrases[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = (): void => {
      const current = phrases[index] ?? "";

      if (!deleting) {
        chars += 1;
        setPhrase(current.slice(0, chars));

        if (chars >= current.length) {
          deleting = true;
          timer = setTimeout(tick, HOLD_MS);
          return;
        }

        timer = setTimeout(tick, TYPE_MS);
        return;
      }

      chars -= 1;
      setPhrase(current.slice(0, Math.max(0, chars)));

      if (chars <= 0) {
        deleting = false;
        index = (index + 1) % phrases.length;
        chars = 0;
        timer = setTimeout(tick, GAP_MS);
        return;
      }

      timer = setTimeout(tick, DELETE_MS);
    };

    timer = setTimeout(tick, HOLD_MS);

    return () => clearTimeout(timer);
  }, [key]);

  return (
    <h1
      id="hero-heading"
      className="hero-title text-3xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-5xl"
    >
      <span className="sr-only">
        {name}. {lead} {tail}
      </span>
      {/*
       * Two blocks, never inline flow: the lead's box must not depend on the
       * phrase beside it. `data-hero-fixed` is the handle the e2e suite measures
       * across the typing cycle.
       */}
      <span aria-hidden="true" data-hero-fixed="" className="hero-title-fixed">
        {lead}
      </span>
      {/*
       * The phrase and its caret share the rotating block; the block's reserved
       * height is what absorbs every phrase length without growing the h1.
       */}
      <span
        aria-hidden="true"
        data-hero-rotating=""
        className="hero-title-rotating text-primary-container"
      >
        {phrase}
        <span className="home-caret ml-1 inline-block h-[0.82em] w-[0.32em] bg-primary-container align-baseline" />
      </span>
    </h1>
  );
}
