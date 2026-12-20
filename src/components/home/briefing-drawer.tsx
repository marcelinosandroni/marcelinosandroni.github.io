"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { HomeContact } from "@/domain/portfolio";

type Brief = HomeContact["brief"];
type Briefing = HomeContact["briefing"];

export interface BriefLauncherProps {
  email: string;
  brief: Brief;
  briefing: Briefing;
}

/**
 * Structured briefing launcher (Stitch Redesign §10).
 *
 * The reference screen ships a five-field modal that composes the email draft.
 * The affordance stays a real `mailto:` link first — with JS off the reader
 * still gets a pre-addressed draft — and only opens the drawer on click. The
 * drawer never posts anywhere: it builds the mailto and a copyable text, which
 * is the same contract as the rest of the contact band (no server, nothing
 * swallowed).
 */
export function BriefLauncher({ email, brief, briefing }: BriefLauncherProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [type, setType] = useState(briefing.type.options[0] ?? "");
  const [scope, setScope] = useState("");
  const [timeline, setTimeline] = useState(briefing.timeline.options[0] ?? "");
  const [copied, setCopied] = useState(false);

  const text = useMemo(
    () =>
      briefing.template
        .replace("{name}", name.trim() || "—")
        .replace("{contact}", contact.trim() || "—")
        .replace("{type}", type || "—")
        .replace("{scope}", scope.trim() || "—")
        .replace("{timeline}", timeline || "—"),
    [briefing.template, name, contact, type, scope, timeline],
  );

  const subject = brief.subject.replace("{company}", name.trim() || "—");
  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  const close = useCallback(() => {
    setOpen(false);
    setCopied(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, [text]);

  return (
    <>
      <a
        href={mailtoHref}
        className="button button-quiet w-full"
        data-brief-launcher=""
        onClick={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
      >
        <Icon name="mail" size={20} />
        {brief.ctaLabel}
      </a>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-space-md backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefing-drawer-title"
          data-briefing-drawer=""
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-border-subtle bg-surface-base p-space-xl shadow-2xl">
            <div className="flex items-start justify-between gap-space-md">
              <div className="space-y-space-xs">
                <span className="font-label-mono text-label-mono uppercase text-text-muted">
                  {"// BRIEFING"}
                </span>
                <h2
                  id="briefing-drawer-title"
                  className="font-headline-lg text-headline-lg text-text-primary"
                >
                  {briefing.title}
                </h2>
                <p className="font-body-sm text-body-sm text-text-secondary">{briefing.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={briefing.closeLabel}
                className="tap-target shrink-0 rounded border border-border-subtle px-2 py-1 font-label-mono text-label-mono text-text-muted transition-colors hover:text-text-primary"
              >
                ✕
              </button>
            </div>

            <form
              className="mt-space-lg space-y-space-md"
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = mailtoHref;
              }}
            >
              <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
                <label className="space-y-1 font-label-mono text-label-mono uppercase text-text-muted">
                  <span>{briefing.name.label}</span>
                  <input
                    name="brief-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={briefing.name.placeholder}
                    className="w-full rounded border border-border-subtle bg-surface-raised px-3 py-2 font-body-sm text-body-sm text-text-primary placeholder:text-text-muted"
                  />
                </label>

                <label className="space-y-1 font-label-mono text-label-mono uppercase text-text-muted">
                  <span>{briefing.contact.label}</span>
                  <input
                    name="brief-contact"
                    value={contact}
                    onChange={(event) => setContact(event.target.value)}
                    placeholder={briefing.contact.placeholder}
                    className="w-full rounded border border-border-subtle bg-surface-raised px-3 py-2 font-body-sm text-body-sm text-text-primary placeholder:text-text-muted"
                  />
                </label>

                <label className="space-y-1 font-label-mono text-label-mono uppercase text-text-muted">
                  <span>{briefing.type.label}</span>
                  <select
                    name="brief-type"
                    value={type}
                    onChange={(event) => setType(event.target.value)}
                    className="w-full rounded border border-border-subtle bg-surface-raised px-3 py-2 font-body-sm text-body-sm text-text-primary"
                  >
                    {briefing.type.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 font-label-mono text-label-mono uppercase text-text-muted">
                  <span>{briefing.timeline.label}</span>
                  <select
                    name="brief-timeline"
                    value={timeline}
                    onChange={(event) => setTimeline(event.target.value)}
                    className="w-full rounded border border-border-subtle bg-surface-raised px-3 py-2 font-body-sm text-body-sm text-text-primary"
                  >
                    {briefing.timeline.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1 font-label-mono text-label-mono uppercase text-text-muted">
                <span>{briefing.scope.label}</span>
                <textarea
                  name="brief-scope"
                  value={scope}
                  onChange={(event) => setScope(event.target.value)}
                  placeholder={briefing.scope.placeholder}
                  rows={3}
                  className="w-full rounded border border-border-subtle bg-surface-raised px-3 py-2 font-body-sm text-body-sm text-text-primary placeholder:text-text-muted"
                />
              </label>

              <div className="space-y-1">
                <span className="font-label-mono text-label-mono text-text-muted">
                  {briefing.textLabel}
                </span>
                <pre className="whitespace-pre-wrap rounded border border-border-subtle bg-surface-raised p-space-md font-code-inline text-code-inline text-text-secondary">
                  {text}
                </pre>
              </div>

              <div className="rounded border border-border-subtle bg-surface-raised p-space-md">
                <p className="font-label-mono text-label-mono uppercase text-secondary">
                  {briefing.response.label}
                </p>
                <p className="pt-1 font-body-sm text-body-sm text-text-secondary">
                  {briefing.response.value}
                </p>
              </div>

              <div className="flex flex-col gap-space-sm pt-space-xs sm:flex-row">
                <button type="submit" className="button button-primary flex-1 justify-center">
                  <Icon name="mail" size={20} />
                  {briefing.submitLabel}
                </button>
                <button
                  type="button"
                  onClick={copy}
                  className="button button-quiet flex-1 justify-center"
                >
                  <Icon name="code" size={20} />
                  {copied ? briefing.copiedLabel : briefing.copyLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
