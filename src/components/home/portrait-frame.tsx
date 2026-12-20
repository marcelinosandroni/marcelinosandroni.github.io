import Image from "next/image";

import { PortraitLoopGlitch } from "@/components/effects/portrait-loop-glitch";
import { PortraitVideoGate } from "@/components/effects/portrait-video-gate";
import type { HomePortrait } from "@/domain/portfolio";

export interface PortraitFrameProps {
  portrait: HomePortrait;
  /** Rendered in the HUD header as `[ NAME ]`. */
  name?: string;
}

/**
 * Hero portrait card — the Stitch reference's right-hand column.
 *
 * HUD header (`[ NAME ]` + `STATUS: ONLINE`), the media, and a telemetry strip
 * reading `IA // MATRIX | AGENTES & SISTEMAS`. The mock photo in the reference
 * is a placeholder; what ships in its place is the production portrait loop —
 * the same muted, inline, looping `<video>` over the still that acts as its
 * fallback — so the reader never sees a hole and a reduced-motion reader gets
 * the photograph instead of nothing.
 */
export function PortraitFrame({ portrait, name }: PortraitFrameProps) {
  const handle = (name ?? "").toUpperCase();

  return (
    <div className="home-card relative w-full max-w-[340px] space-y-3 rounded-2xl border border-border-subtle bg-surface-overlay/95 p-3 shadow-2xl">
      {/* HUD header */}
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle/80 px-3 py-2 font-mono text-[11px] text-text-muted">
        <span className="flex items-center gap-1.5 font-semibold text-primary-container">
          <span aria-hidden="true" className="msd-pulse h-1.5 w-1.5 rounded-full bg-primary-container" />
          <span className="truncate">[ {handle} ]</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-text-secondary">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-secondary" />
          STATUS: ONLINE
        </span>
      </div>

      {/*
        The measurement anchor for the first-visit intro.

        The intro's face is drawn in the centre of the screen and the hero's face
        is here, so without this the hand-off moves the portrait sideways at the
        exact moment the reader starts reading. The intro measures this box and
        lands its own portrait on it, which is why the attribute is on the
        outermost media box rather than on the whole frame.
      */}
      <div
        data-portrait-anchor="hero"
        className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border-subtle/80 bg-surface-base"
      >
        {portrait.src ? (
          <>
            {/*
              The jitter target, and deliberately a child rather than the anchor
              itself: `getBoundingClientRect` returns the *transformed* box, so
              animating the anchor would make the landing target move while the
              glitch is active. A child carries the jitter and the measured box
              stays still.
            */}
            <div className="msd-portrait-media absolute inset-0">
              {/*
                The still is the element that exists. It is the LCP candidate, it
                is server-rendered with a srcset the browser can act on before any
                JavaScript runs, and it is the fallback for every reader who does
                not get the loop — reduced motion, a metered connection, or a
                browser that declines to play it.

                The video sits on top of it and fades in once it can paint a frame,
                so the reader never sees a hole.
              */}
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 340px"
                className="object-cover object-top grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
              />
              <PortraitVideoGate className="msd-portrait-video absolute inset-0 h-full w-full object-cover object-top grayscale contrast-125" />
              <PortraitLoopGlitch />
            </div>
          </>
        ) : (
          <Monogram alt={portrait.alt} />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-base/90 via-transparent to-surface-base/20"
        />
      </div>

      {/* Discreet telemetry strip */}
      <div className="flex items-center justify-between rounded-lg border border-primary-container/20 bg-surface-base/80 px-3.5 py-2.5 font-mono text-xs">
        <span className="font-semibold text-primary-container">IA // MATRIX</span>
        <span className="text-[11px] text-text-muted">AGENTES &amp; SISTEMAS</span>
      </div>
    </div>
  );
}

/**
 * Instrument-panel monogram. Rendered on the same aspect box as the photograph
 * it replaces, so swapping in an image causes no layout shift.
 */
function Monogram({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(186,243,54,0.08),transparent_65%)]"
    >
      <div className="text-center">
        <span className="block font-metric-stat text-metric-stat font-extrabold tracking-tight text-text-primary/90">
          MSD
        </span>
        <span className="mt-space-sm block font-label-mono text-label-mono uppercase tracking-widest text-text-muted">
          Architect // Tech Lead
        </span>
      </div>
    </div>
  );
}
