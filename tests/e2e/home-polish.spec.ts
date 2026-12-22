import { expect, test, type Page } from "@playwright/test";

/**
 * Home v0.55 polish contract: what the visitor reported from the live home and
 * the behaviour that must keep holding after it is fixed.
 *
 *  - hero typewriter: the headline reserves its tallest state at each
 *    breakpoint, so typing/erasing never changes the h1 height nor moves the
 *    band below it;
 *  - hero typewriter (fixed lead): the fixed text "Engenharia de Sistemas e
 *    Inteligência Artificial" lives in its own block and its bounding box is
 *    identical at every instant of the typing/erasing cycle, at 390 and 1440
 *    and in both locales; only the rotating phrase below it changes;
 *  - keyboard navigation: J/↓ and K/↑ move between sections, H/← and L/→ move
 *    between the active section's cards (horizontal tracks included), on
 *    desktop and phone, without stealing keys from fields, dialogs or the
 *    existing header shortcuts;
 *  - W opens the same WhatsApp link as the hero button (lowercase and uppercase);
 *    J on the hero is the "Sobre" shortcut (#kpis), then advances sections;
 *  - the section 2 eyebrow is the neutral hero treatment, not a lime badge;
 *  - the full-spectrum CTA pair is aligned at 390 and 1440;
 *  - the resume link carries the locale, and unprefixed legacy paths redirect
 *    to the visitor's locale instead of 404ing.
 */

const SKIP_INTRO = () => {
  try {
    window.localStorage.setItem(
      "msd:intro-seen:v1",
      JSON.stringify({ seenAt: Date.now(), lastActiveAt: Date.now() }),
    );
  } catch {
    /* private mode */
  }
};

/** Wait for the home keyboard island to hydrate and attach its listener. */
async function waitForKeyboardNav(page: Page): Promise<void> {
  await expect(page.locator('html[data-home-keyboard-nav="ready"]')).toHaveCount(1);
}

/** Redirect targets may be origin-relative; compare paths only. */
function locationPath(headers: Record<string, string>): string {
  return new URL(headers["location"] ?? "", "http://127.0.0.1").pathname;
}

/** Wait until the smooth scroll animation has actually come to rest. */
async function waitForScrollIdle(page: Page): Promise<void> {
  await page.waitForFunction(
    () =>
      new Promise<boolean>((resolve) => {
        let last = window.scrollY;
        let stable = 0;
        let frames = 0;
        const tick = (): void => {
          frames += 1;
          if (Math.abs(window.scrollY - last) < 1) {
            stable += 1;
          } else {
            stable = 0;
            last = window.scrollY;
          }
          if (stable >= 8 || frames >= 180) {
            resolve(true);
            return;
          }
          window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
      }),
    undefined,
    { timeout: 6_000 },
  );
}

/** Wait until the smooth scroll settles a section on its scroll offset. */
async function expectSettledOn(page: Page, id: string): Promise<void> {
  const settled = async (): Promise<boolean> => {
    if (id === "top") {
      return (await page.evaluate(() => Math.round(window.scrollY))) < 3;
    }

    return page.evaluate((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element === null) {
        return false;
      }
      const rootStyle = window.getComputedStyle(document.documentElement);
      const sectionStyle = window.getComputedStyle(element);
      const scrollPadding = Number.parseFloat(rootStyle.scrollPaddingTop) || 0;
      const scrollMargin = Number.parseFloat(sectionStyle.scrollMarginTop) || 0;
      const top = element.getBoundingClientRect().top;
      // Layout can shave a little height while the first smooth scroll runs,
      // so the section lands slightly above the steady-state offset.
      return Math.abs(top - (scrollPadding + scrollMargin)) <= 80 && top >= 60;
    }, id);
  };

  await expect.poll(settled, { timeout: 6_000 }).toBe(true);
  await waitForScrollIdle(page);
  await expect
    .poll(settled, { timeout: 1_000, message: `section ${id} stays at the top after settling` })
    .toBe(true);
}

test.describe("Home v0.55 polish", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(SKIP_INTRO);
  });

  /* ---------------------------------------------------------------- 1 -- */

  for (const preset of [
    { label: "mobile 390", width: 390, height: 844, lines: 4 },
    { label: "desktop 1440", width: 1440, height: 900, lines: 3 },
  ]) {
    test(`hero typewriter reserves ${preset.lines} lines without reflow (${preset.label})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: preset.width, height: preset.height });
      await page.goto("/pt-br");
      await page.evaluate(() => document.fonts.ready);

      const data = await page.evaluate(async () => {
        const h1 = document.getElementById("hero-heading");
        const kpis = document.getElementById("kpis");
        if (h1 === null || kpis === null) {
          throw new Error("hero heading or KPI section missing");
        }

        const style = window.getComputedStyle(h1);
        const lineHeight = Number.parseFloat(style.lineHeight);
        const minHeight = Number.parseFloat(style.minHeight);
        const measuredHeights = new Set<number>();
        const kpisBottoms = new Set<number>();
        const visibleTexts = new Set<string>();
        const rotating = h1.querySelectorAll('[aria-hidden="true"]')[1] ?? null;

        for (let index = 0; index < 70; index += 1) {
          measuredHeights.add(Math.round(h1.getBoundingClientRect().height));
          kpisBottoms.add(Math.round(kpis.getBoundingClientRect().top + window.scrollY));
          if (rotating !== null) {
            visibleTexts.add(rotating.textContent ?? "");
          }
          await new Promise((resolve) => setTimeout(resolve, 100));
        }

        return {
          lineHeight,
          minHeight,
          heights: [...measuredHeights],
          kpisTops: [...kpisBottoms],
          textCount: visibleTexts.size,
        };
      });

      expect(data.minHeight, "reserved min-height").toBeCloseTo(
        preset.lines * data.lineHeight,
        0,
      );
      expect(data.heights, "h1 height never changes while typing").toHaveLength(1);
      expect(data.heights[0]).toBe(Math.round(preset.lines * data.lineHeight));
      expect(data.kpisTops, "the band below never shifts").toHaveLength(1);
      expect(data.textCount, "the typewriter is actually running during sampling").toBeGreaterThan(
        1,
      );
    });
  }

  const fixedLeadExpectations = [
    { path: "/pt-br", label: "pt-BR", fixed: "Engenharia de Sistemas e Inteligência Artificial" },
    { path: "/en-us", label: "en-US", fixed: "Systems Engineering and Artificial Intelligence" },
  ];
  for (const viewport of [
    { label: "mobile 390", width: 390, height: 844 },
    { label: "desktop 1440", width: 1440, height: 900 },
  ]) {
    for (const locale of fixedLeadExpectations) {
      test(`hero fixed lead stays pixel-identical through the typewriter cycle (${viewport.label}, ${locale.label})`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(locale.path);
        await page.evaluate(() => document.fonts.ready);

        const data = await page.evaluate(async () => {
          const h1 = document.getElementById("hero-heading");
          const hero = document.getElementById("top");
          const kpis = document.getElementById("kpis");
          if (h1 === null || hero === null || kpis === null) {
            throw new Error("hero heading, hero section or KPI section missing");
          }
          const fixed = h1.querySelector("[data-hero-fixed]");
          const rotating = h1.querySelector("[data-hero-rotating]");
          if (fixed === null || rotating === null) {
            throw new Error("hero fixed/rotating blocks missing");
          }

          const box = (element: Element) => {
            const rect = element.getBoundingClientRect();
            return {
              x: rect.x,
              y: rect.y,
              width: rect.width,
              height: rect.height,
              top: rect.top,
              left: rect.left,
              right: rect.right,
              bottom: rect.bottom,
            };
          };

          const samples: Array<{
            t: number;
            fixed: ReturnType<typeof box>;
            rotating: ReturnType<typeof box>;
            h1Height: number;
            heroHeight: number;
            kpisTop: number;
            rotatingMinHeight: number;
            phrase: string;
          }> = [];

          for (let index = 0; index < 70; index += 1) {
            samples.push({
              t: index * 100,
              fixed: box(fixed),
              rotating: box(rotating),
              h1Height: h1.getBoundingClientRect().height,
              heroHeight: hero.getBoundingClientRect().height,
              kpisTop: kpis.getBoundingClientRect().top + window.scrollY,
              rotatingMinHeight: Number.parseFloat(
                window.getComputedStyle(rotating).minHeight,
              ),
              phrase: rotating.textContent ?? "",
            });
            await new Promise((resolve) => setTimeout(resolve, 100));
          }

          return {
            fixedText: (fixed.textContent ?? "").trim(),
            fixedDisplay: window.getComputedStyle(fixed).display,
            rotatingDisplay: window.getComputedStyle(rotating).display,
            fixedCount: h1.querySelectorAll("[data-hero-fixed]").length,
            samples,
          };
        });

        expect(data.fixedCount).toBe(1);
        expect(data.fixedText).toBe(locale.fixed);
        expect(data.fixedDisplay, "fixed lead is its own block").toBe("block");
        expect(data.rotatingDisplay, "rotating phrase is its own block").toBe("block");
        expect(data.samples.length).toBeGreaterThan(2);
        expect(
          new Set(data.samples.map((sample) => sample.phrase)).size,
          "the typewriter is actually running during sampling",
        ).toBeGreaterThan(1);

        const first = data.samples[0];
        if (first === undefined) {
          throw new Error("no samples collected");
        }
        expect(first.rotatingMinHeight, "rotating block reserves height").toBeGreaterThan(0);
        expect(
          Math.abs(first.rotating.top - first.fixed.bottom),
          "rotating phrase starts on the line right below the fixed lead",
        ).toBeLessThanOrEqual(0.5);

        for (const sample of data.samples) {
          for (const key of [
            "x",
            "y",
            "width",
            "height",
            "top",
            "left",
            "right",
            "bottom",
          ] as const) {
            expect(
              Math.abs(sample.fixed[key] - first.fixed[key]),
              `fixed lead ${key} moved at t=${sample.t}ms`,
            ).toBeLessThanOrEqual(0.5);
          }
          // The reserved rotating block itself must keep its box too: if it
          // grew for a prefix, the h1 (and everything below) would shift.
          for (const key of ["x", "y", "width", "height", "top", "left"] as const) {
            expect(
              Math.abs(sample.rotating[key] - first.rotating[key]),
              `rotating block ${key} changed at t=${sample.t}ms`,
            ).toBeLessThanOrEqual(0.5);
          }
          expect(
            Math.abs(sample.h1Height - first.h1Height),
            `h1 height changed at t=${sample.t}ms`,
          ).toBeLessThanOrEqual(0.5);
          expect(
            Math.abs(sample.heroHeight - first.heroHeight),
            `hero container height changed at t=${sample.t}ms`,
          ).toBeLessThanOrEqual(0.5);
          expect(
            Math.abs(sample.kpisTop - first.kpisTop),
            `band below the hero shifted at t=${sample.t}ms`,
          ).toBeLessThanOrEqual(0.5);
        }
      });
    }
  }

  /* ---------------------------------------------------------------- 2 -- */

  for (const viewport of [
    { label: "desktop 1440", width: 1440, height: 900 },
    { label: "mobile 390", width: 390, height: 844 },
  ]) {
    test(`J/K and ArrowDown/ArrowUp walk the home sections (${viewport.label})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/pt-br");
      await expect(page.locator("#top")).toBeVisible();
      await waitForKeyboardNav(page);

      await page.keyboard.press("j");
      await expectSettledOn(page, "kpis");

      await page.keyboard.press("j");
      await expectSettledOn(page, "arquitetura");

      await page.keyboard.press("k");
      await expectSettledOn(page, "kpis");

      await page.keyboard.press("ArrowDown");
      await expectSettledOn(page, "arquitetura");

      await page.keyboard.press("ArrowDown");
      await expectSettledOn(page, "arsenal");

      await page.keyboard.press("ArrowUp");
      await expectSettledOn(page, "arquitetura");

      await page.keyboard.press("ArrowUp");
      await expectSettledOn(page, "kpis");

      await page.keyboard.press("k");
      await expectSettledOn(page, "top");
    });

    test(`H/L and ArrowLeft/ArrowRight walk the active section's cards (${viewport.label})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/pt-br");
      await waitForKeyboardNav(page);
      await page.keyboard.press("j");
      await expectSettledOn(page, "kpis");

      const cards = page.locator("#kpis article");
      await expect(cards).toHaveCount(4);

      await page.keyboard.press("l");
      await expect(cards.nth(0)).toHaveAttribute("data-nav-card-current", "true");
      await expect(page.locator('[data-nav-card-current="true"]')).toHaveCount(1);

      await page.keyboard.press("l");
      await expect(cards.nth(1)).toHaveAttribute("data-nav-card-current", "true");

      await page.keyboard.press("h");
      await expect(cards.nth(0)).toHaveAttribute("data-nav-card-current", "true");

      await page.keyboard.press("ArrowRight");
      await expect(cards.nth(1)).toHaveAttribute("data-nav-card-current", "true");

      await page.keyboard.press("ArrowLeft");
      await expect(cards.nth(0)).toHaveAttribute("data-nav-card-current", "true");
    });
  }

  test("keyboard section navigation clears the previous card highlight", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");
    await waitForKeyboardNav(page);

    await page.keyboard.press("j");
    await expectSettledOn(page, "kpis");
    await page.keyboard.press("l");
    await expect(page.locator('[data-nav-card-current="true"]')).toHaveCount(1);

    await page.keyboard.press("j");
    await expectSettledOn(page, "arquitetura");
    await expect(page.locator('[data-nav-card-current="true"]')).toHaveCount(0);
  });

  test("keyboard navigation ignores fields and open dialogs", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");
    await waitForKeyboardNav(page);

    await page.keyboard.press("j");
    await expectSettledOn(page, "kpis");

    await page.locator('[data-click="copilot-open"]').click();
    const input = page.locator('section:has([data-click="copilot-open"]) input').first();
    await input.click();

    const before = await page.evaluate(() => Math.round(window.scrollY));
    await page.keyboard.press("j");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("l");
    const after = await page.evaluate(() => Math.round(window.scrollY));

    expect(after).toBe(before);
    await expect(input).toHaveValue(/j/);
    await expect(page.locator('[data-nav-card-current="true"]')).toHaveCount(0);

    await page.keyboard.press("Escape");
  });

  test("existing header shortcuts still work alongside the new keys", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");
    await waitForKeyboardNav(page);

    await page.keyboard.press("c");
    await expect(page).toHaveURL(/\/pt-br\/resume$/);

    await page.goto("/pt-br");
    await waitForKeyboardNav(page);
    await page.keyboard.press("b");
    await expect(page).toHaveURL(/\/pt-br\/blog$/);
  });

  test("W and the WhatsApp button both open the same link (shortcut lives outside the header)", async ({
    page,
    context,
  }) => {
    await context.route(/https:\/\/wa\.me\/.*/, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>wa</title>ok" }),
    );
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");
    await expect(page.locator("#top")).toBeVisible();
    await waitForKeyboardNav(page);

    const button = page.locator('#top [data-shortcut="w"]');
    await expect(button).toBeVisible();
    const href = await button.getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\//);

    for (const key of ["w", "W"]) {
      const [popup] = await Promise.all([context.waitForEvent("page"), page.keyboard.press(key)]);
      await popup.waitForURL(/^https:\/\/wa\.me\//);
      expect(popup.url()).toBe(href);
      await popup.close();
    }

    const [byClick] = await Promise.all([context.waitForEvent("page"), button.click()]);
    await byClick.waitForURL(/^https:\/\/wa\.me\//);
    expect(byClick.url()).toBe(href);
    await byClick.close();
  });

  test("J on the hero is Sobre (to #kpis); after leaving it, J advances one section", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/pt-br");
    await waitForKeyboardNav(page);

    await page.keyboard.press("j");
    await expectSettledOn(page, "kpis");
    await page.keyboard.press("j");
    await expectSettledOn(page, "arquitetura");
  });

  /* ---------------------------------------------------------------- 3 -- */

  test("section 2 eyebrow uses the neutral hero treatment", async ({ page }) => {
    await page.goto("/pt-br");

    const heroEyebrow = page.locator("[data-hero-eyebrow]");
    const manifestoKicker = page.locator("#arquitetura [data-section-kicker]");
    await expect(heroEyebrow).toHaveCount(1);
    await expect(manifestoKicker).toHaveCount(1);

    const read = (locator: typeof heroEyebrow) =>
      locator.evaluate((element) => {
        const style = window.getComputedStyle(element);
        const dot = element.querySelector("span[aria-hidden='true']");
        return {
          color: style.color,
          backgroundColor: style.backgroundColor,
          borderColor: style.borderColor,
          fontFamily: style.fontFamily,
          fontSize: style.fontSize,
          letterSpacing: style.letterSpacing,
          padding: style.padding,
          dotColor: dot === null ? null : window.getComputedStyle(dot).backgroundColor,
        };
      });

    const heroStyle = await read(heroEyebrow);
    expect(await read(manifestoKicker)).toEqual(heroStyle);

    // Every home kicker shares the neutral treatment, none carries the lime badge.
    const kickers = page.locator("main [data-section-kicker]");
    const count = await kickers.count();
    expect(count).toBeGreaterThan(5);
    for (let index = 0; index < count; index += 1) {
      expect(await read(kickers.nth(index)), `kicker ${index}`).toEqual(heroStyle);
    }
  });

  /* ---------------------------------------------------------------- 4 -- */

  for (const preset of [
    { label: "mobile 390", width: 390, height: 844, stacked: true },
    { label: "desktop 1440", width: 1440, height: 900, stacked: false },
  ]) {
    test(`full-spectrum CTA pair stays aligned (${preset.label})`, async ({ page }) => {
      await page.setViewportSize({ width: preset.width, height: preset.height });
      await page.goto("/pt-br");
      await page.locator("#full-spectrum").scrollIntoViewIfNeeded();
      await page.evaluate(() => document.fonts.ready);

      const buttons = page.locator("#full-spectrum aside a.button");
      await expect(buttons).toHaveCount(2);

      const metrics = await buttons.evaluateAll((nodes) =>
        nodes.map((node) => {
          const rect = node.getBoundingClientRect();
          const style = window.getComputedStyle(node);
          return {
            top: rect.top,
            bottom: rect.bottom,
            left: rect.left,
            right: rect.right,
            width: rect.width,
            height: rect.height,
            scrollWidth: node.scrollWidth,
            clientWidth: node.clientWidth,
            whiteSpace: style.whiteSpace,
            lines: Math.round(rect.height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)),
          };
        }),
      );

      const [first, second] = metrics;
      expect(first).toBeDefined();
      expect(second).toBeDefined();

      expect(Math.abs(first!.height - second!.height), "same height").toBeLessThanOrEqual(1);
      expect(first!.whiteSpace, "labels stay on one line").toBe("nowrap");
      expect(second!.whiteSpace, "labels stay on one line").toBe("nowrap");
      expect(first!.scrollWidth, "first button does not overflow").toBeLessThanOrEqual(
        first!.clientWidth + 1,
      );
      expect(second!.scrollWidth, "second button does not overflow").toBeLessThanOrEqual(
        second!.clientWidth + 1,
      );

      const asideOverflow = await page.evaluate(() => {
        const aside = document.querySelector("#full-spectrum aside");
        return aside === null ? Number.NaN : aside.scrollWidth - aside.clientWidth;
      });
      expect(asideOverflow, "the CTA card does not overflow horizontally").toBeLessThanOrEqual(1);

      if (preset.stacked) {
        expect(Math.abs(first!.left - second!.left), "stacked: same left edge").toBeLessThanOrEqual(
          1,
        );
        expect(Math.abs(first!.width - second!.width), "stacked: same width").toBeLessThanOrEqual(1);
        const gap = second!.top - first!.bottom;
        expect(gap, "stacked: consistent vertical gap").toBeGreaterThanOrEqual(8);
        expect(gap, "stacked: consistent vertical gap").toBeLessThanOrEqual(20);
      } else {
        expect(Math.abs(first!.top - second!.top), "row: same baseline box").toBeLessThanOrEqual(1);
        expect(Math.abs(first!.bottom - second!.bottom), "row: same bottom").toBeLessThanOrEqual(1);
        const gap = second!.left - first!.right;
        expect(gap, "row: consistent horizontal gap").toBeGreaterThanOrEqual(8);
        expect(gap, "row: consistent horizontal gap").toBeLessThanOrEqual(24);
      }
    });
  }

  /* ---------------------------------------------------------------- 5 -- */

  test("resume links carry the locale and the CTA lands on the resume page", async ({ page }) => {
    await page.goto("/pt-br");

    const hrefs = await page
      .locator('main a[href*="/resume"], footer a[href*="/resume"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));

    expect(hrefs.length).toBeGreaterThanOrEqual(2);
    expect(hrefs).toContain("/pt-br/resume");
    expect(hrefs.filter((href) => href === "/resume")).toEqual([]);
    expect(hrefs.filter((href) => href.startsWith("/pt-br/pt-br"))).toEqual([]);

    const cta = page.locator("#full-spectrum aside a.button", { hasText: /PDF/ });
    await expect(cta).toHaveAttribute("href", "/pt-br/resume");
    await cta.click();
    await expect(page).toHaveURL(/\/pt-br\/resume$/);
    await expect(page.locator("h1")).toBeVisible();

    await page.goto("/en-us");
    const englishHrefs = await page
      .locator('main a[href*="/resume"], footer a[href*="/resume"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
    expect(englishHrefs).toContain("/en-us/resume");
    expect(englishHrefs.filter((href) => href.startsWith("/pt-br/"))).toEqual([]);
  });

  test("unprefixed paths redirect to the visitor's locale once, never looping", async ({
    playwright,
    baseURL,
  }) => {
    // One throwaway request context per call: the cookie set by a redirect must
    // not bleed into the next assertion (the browser's jar is what makes the
    // cookie win over Accept-Language, and that is tested explicitly below).
    const fetch = async (path: string, headers: Record<string, string>, maxRedirects = 0) => {
      const context = await playwright.request.newContext({
        baseURL: baseURL ?? "http://127.0.0.1:3001",
      });
      try {
        const response = await context.get(path, { headers, maxRedirects });
        return { status: response.status(), headers: response.headers(), url: response.url() };
      } finally {
        await context.dispose();
      }
    };

    const ptResume = await fetch("/resume", { "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8" });
    expect(ptResume.status).toBe(307);
    expect(locationPath(ptResume.headers)).toBe("/pt-br/resume");
    expect(ptResume.headers["vary"] ?? "").toContain("Accept-Language");
    expect(ptResume.headers["set-cookie"] ?? "").toContain("NEXT_LOCALE=pt-BR");

    const enResume = await fetch("/resume", { "Accept-Language": "en-US,en;q=0.9" });
    expect(enResume.status).toBe(307);
    expect(locationPath(enResume.headers)).toBe("/en-us/resume");

    const root = await fetch("/", { "Accept-Language": "pt-BR,pt;q=0.9" });
    expect(root.status).toBe(307);
    expect(locationPath(root.headers)).toBe("/pt-br");

    // Cookie preference wins over the browser header.
    const cookiePreferred = await fetch("/resume", {
      "Accept-Language": "pt-BR,pt;q=0.9",
      Cookie: "NEXT_LOCALE=en-US",
    });
    expect(cookiePreferred.status).toBe(307);
    expect(locationPath(cookiePreferred.headers)).toBe("/en-us/resume");

    // Legacy query-string links keep working: explicit locale beats cookie and
    // only the locale parameter is stripped from the target.
    const legacy = await fetch("/curriculum?locale=pt-BR&utm_source=old", {
      Cookie: "NEXT_LOCALE=en-US",
    });
    expect(legacy.status).toBe(307);
    const legacyLocation = new URL(legacy.headers["location"] ?? "", "http://127.0.0.1");
    expect(legacyLocation.pathname).toBe("/pt-br/curriculum");
    expect(legacyLocation.searchParams.get("utm_source")).toBe("old");
    expect(legacyLocation.searchParams.has("locale")).toBe(false);

    // Wrong locale casing canonicalizes with 308.
    const casing = await fetch("/PT-BR/resume", {});
    expect(casing.status).toBe(308);
    expect(locationPath(casing.headers)).toBe("/pt-br/resume");

    // Following the chain lands on 200 with no second prefix or loop.
    const followed = await fetch("/resume", { "Accept-Language": "pt-BR,pt;q=0.9" }, 5);
    expect(followed.status).toBe(200);
    expect(new URL(followed.url).pathname).toBe("/pt-br/resume");
  });
});
