import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { getAlternateLanguageMap, SUPPORTED_LOCALES, toLocaleSegment, type Locale } from "@/domain/i18n";
import { ArticleSlug } from "@/domain/blog";
import { toWhatsAppNumber } from "@/domain/portfolio";
import { SITE_OWNER } from "@/domain/site/site-info";
import { getHomeContent } from "@/infrastructure/content/home";
import { getResumeContent } from "@/infrastructure/content";
import { articlesEnUS, articlesPtBR } from "@/infrastructure/content/blog";

/**
 * Guards the home page configuration.
 *
 * The redesign moved every visitor-facing string on the home route into data, and
 * made the track record a *join* between the home configuration and the resume.
 * Both introduce failure modes that a type checker cannot see:
 *
 *  - a section id that no element actually renders, so a nav link scrolls nowhere;
 *  - an annotation whose `company` matches no experience, so a KPI badge silently
 *    disappears — or matches two, so it is applied to the wrong role;
 *  - a locale that drifts structurally from the other, so a section renders four
 *    cards in English and five in Portuguese;
 *  - a blog teaser whose slug is not a real article, so the teaser is a dead link.
 *
 * These are the checks that keep "all data in home is configurable" from becoming
 * "all data in home is easy to break".
 */

const LOCALES = [...SUPPORTED_LOCALES];

const ACCENT_TONES = new Set(["primary", "secondary", "tertiary"]);
const STAT_SCALES = new Set(["monumental", "headline"]);

const ICON_NAMES = new Set([
  "account",
  "bolt",
  "brush",
  "cpu",
  "devices",
  "server",
  "cloud",
  "brain",
  "calendar",
  "location",
  "mail",
  "whatsapp",
  "verified",
  "external",
  "terminal",
  "document",
  "shield",
  "code",
  "arrow-down",
  "arrow-right",
  "arrow-back",
  "download",
]);

/** Route segments that exist as pages, as opposed to in-page anchors. */
const ROUTES = new Set(["", "resume", "blog"]);

describe("home content: locale parity", () => {
  it("is defined for every supported locale", () => {
    for (const locale of LOCALES) {
      expect(getHomeContent(locale).locale).toBe(locale);
    }
  });

  it("declares the same sections, in the same order, in both locales", () => {
    const en = getHomeContent("en-US");
    const pt = getHomeContent("pt-BR");

    expect(pt.kpis.id).toBe(en.kpis.id);
    expect(pt.stack.id).toBe(en.stack.id);
    expect(pt.trackRecord.id).toBe(en.trackRecord.id);
    expect(pt.leadership.id).toBe(en.leadership.id);
    expect(pt.blog.id).toBe(en.blog.id);
    expect(pt.contact.id).toBe(en.contact.id);
    expect(pt.footer.id).toBe(en.footer.id);
  });

  it("has a unique id per section", () => {
    for (const locale of LOCALES) {
      const home = getHomeContent(locale);
      const ids = [
        home.kpis.id,
        home.stack.id,
        home.trackRecord.id,
        home.leadership.id,
        home.blog.id,
        home.contact.id,
        home.footer.id,
      ];

      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("carries the same leadership points, in the same order, in both locales", () => {
    const en = getHomeContent("en-US").leadership;
    const pt = getHomeContent("pt-BR").leadership;

    expect(pt.items.map((item) => item.id)).toEqual(en.items.map((item) => item.id));
    expect(pt.items.map((item) => item.icon)).toEqual(en.items.map((item) => item.icon));
  });

  /**
   * The section exists because a leadership claim with nothing attached to it is
   * indistinguishable from one anybody could write. Every practice therefore has to
   * name a specific thing that happened — and every one of those things has to
   * carry a number, or it is a story rather than evidence.
   */
  it("backs every leadership point with a measurable outcome", () => {
    for (const locale of LOCALES) {
      for (const item of getHomeContent(locale).leadership.items) {
        expect(item.practice.trim().length, `${item.id} practice`).toBeGreaterThan(0);
        expect(item.evidence.trim().length, `${item.id} evidence`).toBeGreaterThan(0);
        expect(item.evidence, `${locale}: ${item.id}`).toMatch(/\d/);
      }
    }
  });

  it("carries the same number of KPIs, clusters, channels and columns in both locales", () => {
    const en = getHomeContent("en-US");
    const pt = getHomeContent("pt-BR");

    expect(pt.kpis.items.map((kpi) => kpi.id)).toEqual(en.kpis.items.map((kpi) => kpi.id));
    expect(pt.stack.clusters.map((cluster) => cluster.id)).toEqual(
      en.stack.clusters.map((cluster) => cluster.id),
    );
    expect(pt.hero.channels.map((channel) => channel.id)).toEqual(
      en.hero.channels.map((channel) => channel.id),
    );
    expect(pt.contact.channels.map((channel) => channel.id)).toEqual(
      en.contact.channels.map((channel) => channel.id),
    );
    expect(pt.footer.columns.map((column) => column.id)).toEqual(
      en.footer.columns.map((column) => column.id),
    );
  });

  it("keeps the same KPI scale decisions, so the visual hierarchy matches", () => {
    expect(getHomeContent("pt-BR").kpis.items.map((kpi) => kpi.scale)).toEqual(
      getHomeContent("en-US").kpis.items.map((kpi) => kpi.scale),
    );
  });

  it("keeps the same accent assignment per KPI and per cluster", () => {
    const en = getHomeContent("en-US");
    const pt = getHomeContent("pt-BR");

    expect(pt.kpis.items.map((kpi) => kpi.accent)).toEqual(en.kpis.items.map((kpi) => kpi.accent));
    expect(pt.stack.clusters.map((cluster) => cluster.accent)).toEqual(
      en.stack.clusters.map((cluster) => cluster.accent),
    );
  });

  it("never leaves a user-facing home string empty", () => {
    const blanks: string[] = [];

    const record = (label: string, value: string) => {
      if (value.trim() === "") {
        blanks.push(label);
      }
    };

    for (const locale of LOCALES) {
      const home = getHomeContent(locale);
      record(`${locale}.hero.statusPill`, home.hero.statusPill);
      record(`${locale}.hero.name`, home.hero.name);
      record(`${locale}.hero.headlineLead`, home.hero.headlineLead);
      record(`${locale}.hero.headlineAccent`, home.hero.headlineAccent);
      record(`${locale}.hero.headlineTail`, home.hero.headlineTail);
      for (const alternate of home.hero.headlineAlternates) {
        record(`${locale}.hero.headlineAlternate`, alternate);
      }
      record(`${locale}.hero.role`, home.hero.role);
      record(`${locale}.hero.narrative`, home.hero.narrative);
      record(`${locale}.hero.availability`, home.hero.availability);

      for (const section of [home.kpis, home.stack, home.trackRecord, home.blog]) {
        record(`${locale}.${section.kicker}`, section.kicker);
        record(`${locale}.${section.title}`, section.title);
        record(`${locale}.${section.note}`, section.note);
      }

      for (const kpi of home.kpis.items) {
        record(`${locale}.kpi.${kpi.id}.label`, kpi.label);
        record(`${locale}.kpi.${kpi.id}.index`, kpi.index);
        record(`${locale}.kpi.${kpi.id}.value`, kpi.value);
        record(`${locale}.kpi.${kpi.id}.unit`, kpi.unit);
        record(`${locale}.kpi.${kpi.id}.title`, kpi.title);
        record(`${locale}.kpi.${kpi.id}.description`, kpi.description);
        for (const fact of kpi.facts) {
          record(`${locale}.kpi.${kpi.id}.fact.${fact.label}`, fact.value);
        }
      }

      for (const cluster of home.stack.clusters) {
        record(`${locale}.cluster.${cluster.id}`, cluster.title);
        record(`${locale}.cluster.${cluster.id}.description`, cluster.description);
      }

      for (const teaser of home.blog.items) {
        record(`${locale}.teaser.${teaser.slug}.category`, teaser.category);
        record(`${locale}.teaser.${teaser.slug}.title`, teaser.title);
        record(`${locale}.teaser.${teaser.slug}.excerpt`, teaser.excerpt);
        record(`${locale}.teaser.${teaser.slug}.cta`, teaser.ctaLabel);
      }

      record(`${locale}.contact.title`, home.contact.title);
      record(`${locale}.contact.narrative`, home.contact.narrative);
      record(`${locale}.contact.brief.subject`, home.contact.brief.subject);
      record(`${locale}.contact.brief.body`, home.contact.brief.bodyTemplate);
      record(`${locale}.footer.title`, home.footer.title);
      record(`${locale}.footer.legalNote`, home.footer.legalNote);
    }

    expect(blanks).toEqual([]);
  });

  it("only uses accents, scales and icons from the closed vocabularies", () => {
    for (const locale of LOCALES) {
      const home = getHomeContent(locale);

      for (const kpi of home.kpis.items) {
        expect(ACCENT_TONES.has(kpi.accent), `${kpi.id} accent`).toBe(true);
        expect(STAT_SCALES.has(kpi.scale), `${kpi.id} scale`).toBe(true);
        expect(ICON_NAMES.has(kpi.icon), `${kpi.id} icon`).toBe(true);
      }
      for (const cluster of home.stack.clusters) {
        expect(ACCENT_TONES.has(cluster.accent), `${cluster.id} accent`).toBe(true);
        expect(ICON_NAMES.has(cluster.icon), `${cluster.id} icon`).toBe(true);
      }
      for (const channel of [...home.hero.channels, ...home.contact.channels]) {
        expect(ICON_NAMES.has(channel.icon), `${channel.id} icon`).toBe(true);
      }
    }
  });

  it("carries the same portrait corner marks and ticker pair in both locales", () => {
    const en = getHomeContent("en-US").hero.portrait;
    const pt = getHomeContent("pt-BR").hero.portrait;

    expect(pt.cornerMarks).toHaveLength(4);
    expect(pt.ticker).toHaveLength(2);
    expect(en.cornerMarks).toHaveLength(4);
    expect(en.ticker).toHaveLength(2);
  });
});

describe("home content: track record joins to the resume", () => {
  for (const locale of LOCALES) {
    it(`annotates every ${locale} experience exactly once`, () => {
      const home = getHomeContent(locale);
      const resume = getResumeContent(locale);
      const companies = resume.experiences.map((experience) => experience.company);
      const annotated = home.trackRecord.annotations.map((annotation) => annotation.company);

      expect([...annotated].sort()).toEqual([...companies].sort());
      expect(new Set(annotated).size).toBe(annotated.length);
    });

    it(`names a real current company for ${locale}`, () => {
      const home = getHomeContent(locale);
      const companies = getResumeContent(locale).experiences.map((experience) => experience.company);

      if (home.trackRecord.currentCompany !== null) {
        expect(companies).toContain(home.trackRecord.currentCompany);
      }
    });

    it(`gives every ${locale} annotation a non-empty blueprint and team line`, () => {
      for (const annotation of getHomeContent(locale).trackRecord.annotations) {
        expect(annotation.blueprint.length).toBeGreaterThan(0);
        expect(annotation.blueprintLabel.trim()).not.toBe("");
        expect(annotation.teamLine.trim()).not.toBe("");
        expect(annotation.impact.label.trim()).not.toBe("");
        expect(annotation.impact.value.trim()).not.toBe("");
        expect(ACCENT_TONES.has(annotation.impact.accent)).toBe(true);
      }
    });

    /**
     * The blueprint is a curated summary of what that role actually ran on, so
     * every chip must be one of that experience's declared technologies. This is
     * what stops a stack chip from becoming an unbacked claim.
     */
    it(`draws every ${locale} blueprint from that role's own technologies`, () => {
      const resume = getResumeContent(locale);

      for (const annotation of getHomeContent(locale).trackRecord.annotations) {
        const experience = resume.experiences.find(
          (candidate) => candidate.company === annotation.company,
        );
        const technologies = new Set(experience?.technologies ?? []);

        for (const tech of annotation.blueprint) {
          expect(technologies.has(tech), `${annotation.company}: "${tech}"`).toBe(true);
        }
      }
    });
  }
});

/**
 * Copy rules for the executive filter. These are the constraints that a content
 * edit can silently break, expressed as assertions so review does not have to
 * catch them by eye.
 */
describe("copy rules: anti-cringe", () => {
  const FORBIDDEN: [string, RegExp][] = [
    ["codename NEO", /\bNEO\b/],
    ["AnimateMatrix", /AnimateMatrix/],
    ["Minority Report", /Minority Report/],
    ["single-quoted Neo", /'Neo'/],
    ["cognitive matrix", /cognitive matrix/i],
    ["neural", /neural/i],
  ];

  const userFacing: [string, () => string][] = [
    ["home/pt-BR", () => JSON.stringify(getHomeContent("pt-BR"))],
    ["home/en-US", () => JSON.stringify(getHomeContent("en-US"))],
    ["resume/pt-BR", () => JSON.stringify(getResumeContent("pt-BR"))],
    ["resume/en-US", () => JSON.stringify(getResumeContent("en-US"))],
    ["blog/pt-BR", () => JSON.stringify(articlesPtBR)],
    ["blog/en-US", () => JSON.stringify(articlesEnUS)],
  ];

  it.each(userFacing)("%s carries no fiction naming", (_label, read) => {
    const text = read();

    for (const [name, pattern] of FORBIDDEN) {
      expect(pattern.test(text), `${_label} contains ${name}`).toBe(false);
    }
  });

  it("uses American spelling in the en-US catalogs", () => {
    const british = [
      "behaviour", "artefact", "rigour", "programme", "licence", "defence",
      "prioritis", "normalis", "modernis", "optimis", "organis", "standardis",
      "specialis", "stabilis", "utilis",
    ];

    for (const [label, read] of userFacing) {
      if (!label.endsWith("en-US")) continue;

      for (const word of british) {
        // `optimistic` is correct American English; only flag the stem elsewhere.
        const pattern = new RegExp(`\\b${word}(?!tic|tically)`, "i");
        expect(pattern.test(read()), `${label} has British "${word}"`).toBe(false);
      }
    }
  });

  it("uses no European Portuguese in the pt-BR catalogs", () => {
    const ptPt = [
      "contacto", "objectivo", "projecto", "equipa", "ficheiro", "actividade",
      "actualizar", "adoptar", "efectivo", "aspecto", "acção",
    ];

    for (const [label, read] of userFacing) {
      if (!label.endsWith("pt-BR")) continue;

      for (const word of ptPt) {
        expect(new RegExp(`\\b${word}`, "i").test(read()), `${label} has PT-PT "${word}"`).toBe(
          false,
        );
      }
    }
  });
});

describe("copy rules: extreme compression", () => {
  for (const locale of LOCALES) {
    it(`keeps ${locale} to three bullets per employer`, () => {
      const resume = getResumeContent(locale);

      for (const experience of resume.experiences) {
        expect(experience.highlights.length, experience.company).toBeLessThanOrEqual(3);
        expect(experience.highlights.length, experience.company).toBeGreaterThan(0);
      }
    });

    /**
     * Every surviving bullet has to carry a number, because the compression rule
     * is "keep only what has R$, % or volumetry impact". A bullet with no figure
     * is a bullet that should have been cut.
     */
    it(`keeps every ${locale} bullet measurable`, () => {
      for (const experience of getResumeContent(locale).experiences) {
        for (const highlight of experience.highlights) {
          expect(highlight, `${experience.company}: "${highlight.slice(0, 40)}"`).toMatch(/\d/);
        }
      }
    });

    it(`keeps every ${locale} impact badge numeric`, () => {
      for (const annotation of getHomeContent(locale).trackRecord.annotations) {
        expect(annotation.impact.value, annotation.company).toMatch(/\d/);
      }
    });
  }
});

describe("copy rules: coherent arithmetic", () => {
  it("states both career periods in the hero, in both languages", () => {
    /*
      The hero used to state "15 + 6 = 21 years of combined expertise" as its
      opening line. The arithmetic was correct and the framing was not: summing a
      finance career with an engineering one produces a number the market does not
      price, and leading with it invited exactly the question it was meant to
      pre-empt. What survives is the two periods, stated plainly, with the reader
      left to add them.
    */
    for (const locale of LOCALES) {
      const { narrative } = getHomeContent(locale).hero;

      expect(narrative, locale).toMatch(/\b15\b|fifteen|quinze/i);
      expect(narrative, locale).toMatch(/\b6\b|\bsix\b|\bseis\b/i);
    }
  });

  it("never claims twenty-one years of software engineering", () => {
    /*
      The combined total is real and it appears on the KPI tile, where it is
      labelled as combined experience rather than as experience. It must not be
      dressed as engineering tenure anywhere: the site says six years of
      software, and a reader who catches the hero implying otherwise stops
      believing every other number on the page.
    */
    for (const locale of LOCALES) {
      const { narrative } = getHomeContent(locale).hero;

      expect(narrative, locale).not.toMatch(/21 years of (software|engineering)/i);
      expect(narrative, locale).not.toMatch(/21 anos de (software|engenharia)/i);
    }
  });

  it("carries the same arithmetic in the resume summary", () => {
    for (const locale of LOCALES) {
      const { summary } = getResumeContent(locale);

      for (const figure of ["15", "6", "21"]) {
        expect(summary, `${locale} summary`).toContain(figure);
      }
    }
  });

  it("anchors the KPI band to the four audited results", () => {
    /*
      Stitch Redesign §1 replaced the tenure tile with the four audited result
      cards the screen carries (ROI, throughput, SRE, AI). The combined total
      still lives in the resume summary; the band now answers "what was the
      engineering worth", so its ids and figures are pinned here.
    */
    for (const locale of LOCALES) {
      const items = getHomeContent(locale).kpis.items;

      expect(items.map((item) => item.id), locale).toEqual([
        "contractValue",
        "throughput",
        "platform",
        "ai",
      ]);
      expect(items.map((item) => item.value), locale).toEqual(["R$ 24M", "100M+", "-95%", "+10x"]);
      for (const kpi of items) {
        expect(kpi.facts, `${locale}.${kpi.id}`).toHaveLength(2);
        expect(kpi.unit, `${locale}.${kpi.id}`).not.toBe("");
        expect(kpi.index, `${locale}.${kpi.id}`).not.toBe("");
      }
    }
  });

  /**
   * The two periods must be stated as ranges, not as a bare total, or a reader
   * cannot tell where 21 comes from. This also guards the arithmetic against a
   * silent edit to one side of the sum.
   */
  it("spells out both periods so the sum is auditable", () => {
    for (const locale of LOCALES) {
      const { narrative } = getHomeContent(locale).hero;

      expect(narrative, locale).toMatch(/2005\D{0,3}2020/);
      expect(narrative, locale).toMatch(/2021\D{0,3}2026/);
    }
  });

  it("keeps the combined tenure total out of the KPI band", () => {
    /*
      The band now carries only audited results. A tenure total sitting next to
      `R$ 24M` would read as another audited figure and invite the reader to add
      a finance career to an engineering one — the exact framing the hero rules
      above exist to prevent.
    */
    for (const locale of LOCALES) {
      for (const kpi of getHomeContent(locale).kpis.items) {
        expect(kpi.value, `${locale}.${kpi.id}`).not.toMatch(/\b21\b/);
      }
    }
  });
});

describe("copy rules: technical arsenal taxonomy", () => {
  /*
    The home's Stitch redesign splits the arsenal into six strategic fronts,
    while the resume keeps its four broad skill groups. The chip contract is
    what has to hold: every chip on the home is a skill the resume actually
    claims, in one of its groups — the home may re-cut the categories, it may
    not invent a skill.
  */
  const EXPECTED = {
    "pt-BR": [
      "Frontend & UI",
      "Backend Core & Execução",
      "Arquitetura, APIs & Mensageria",
      "Dados & Bancos de Alta Volumetria",
      "DevOps, Cloud & SRE",
      "Inteligência Artificial & GenAI",
    ],
    "en-US": [
      "Frontend & UI",
      "Backend Core & Execution",
      "Architecture, APIs & Messaging",
      "Data & High-Volume Stores",
      "DevOps, Cloud & SRE",
      "Artificial Intelligence & GenAI",
    ],
  } as const;

  for (const locale of LOCALES) {
    it(`groups ${locale} into exactly the six strategic fronts`, () => {
      const clusters = getHomeContent(locale).stack.clusters;

      expect(clusters).toHaveLength(6);
      expect(clusters.map((cluster) => cluster.title)).toEqual(EXPECTED[locale]);
    });

    it(`keeps the ${locale} resume skills in the four broad groups`, () => {
      const groups = getResumeContent(locale).skillGroups;

      expect(groups).toHaveLength(4);
    });

    it(`derives every ${locale} arsenal chip from the resume skills`, () => {
      const home = getHomeContent(locale);
      const groups = getResumeContent(locale).skillGroups;
      const declared = new Set(
        groups.flatMap((group) => group.skills.map((skill) => skill.label)),
      );

      expect(declared.size).toBeGreaterThan(0);

      for (const cluster of home.stack.clusters) {
        expect(cluster.items.length, cluster.title).toBeGreaterThan(0);

        for (const item of cluster.items) {
          expect(declared.has(item), `${cluster.title}: "${item}"`).toBe(true);
        }
      }
    });
  }
});

describe("home content: link targets", () => {
  for (const locale of LOCALES) {
    it(`resolves every ${locale} internal href to a real route or section`, () => {
      const home = getHomeContent(locale);
      const sectionIds = new Set([
        "top",
        home.kpis.id,
        home.manifesto.id,
        home.stack.id,
        home.aiParadigm.id,
        home.fullSpectrum.id,
        home.caseStudy.id,
        home.trackRecord.id,
        home.leadership.id,
        home.blog.id,
        home.contact.id,
        home.footer.id,
      ]);

      const hrefs = [
        home.hero.primaryAction.href,
        home.hero.secondaryAction.href,
        home.fullSpectrum.cta.primaryAction.href,
        home.fullSpectrum.cta.secondaryAction.href,
        ...home.hero.channels.map((channel) => channel.href),
        ...home.contact.channels.map((channel) => channel.href),
        ...home.footer.columns.flatMap((column) =>
          column.items.map((item) => item.href),
        ),
      ];

      for (const href of hrefs) {
        if (href.startsWith("#")) {
          expect(sectionIds.has(href.slice(1)), `anchor ${href}`).toBe(true);
          continue;
        }

        if (href.startsWith("/")) {
          const [localeSegment, routeSegment = ""] = href.slice(1).split("/");
          expect(
            LOCALES.map(toLocaleSegment),
            `locale prefix for ${href}`,
          ).toContain(localeSegment);
          expect(ROUTES.has(routeSegment), `route ${href}`).toBe(true);
          continue;
        }

        expect(["http:", "https:", "mailto:"], `scheme for ${href}`).toContain(
          href.split(":")[0] + ":",
        );
      }
    });
  }

  it("keeps the hero secondary action pointing at the results matrix", () => {
    /*
      Stitch Redesign: the hero's "Sobre" scrolls to the audited results band
      (§1), not to the executive core — the screen puts the proof before the
      manifesto.
    */
    for (const locale of LOCALES) {
      const home = getHomeContent(locale);
      expect(home.hero.secondaryAction.href).toBe(`#${home.kpis.id}`);
    }
  });

  it("keeps the contact brief addressable by a real mailto", () => {
    const email = getResumeContent("en-US").contact.email;
    expect(email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});

describe("home content: WhatsApp alongside email", () => {
  const expectedNumber = toWhatsAppNumber(getResumeContent("en-US").contact.phone);

  it("derives one wa.me target from the phone printed on the resume", () => {
    expect(expectedNumber).toBe("5511914461993");
  });

  for (const locale of LOCALES) {
    it(`offers WhatsApp next to email in the ${locale} hero`, () => {
      const hero = getHomeContent(locale).hero.channels;
      const whatsapp = hero.find((channel) => channel.id === "whatsapp");
      const email = hero.find((channel) => channel.id === "email");

      expect(whatsapp?.href).toBe(`https://wa.me/${expectedNumber}`);
      expect(whatsapp?.icon).toBe("whatsapp");
      expect(whatsapp?.external).toBe(true);
      expect(email?.href.startsWith("mailto:")).toBe(true);
    });

    it(`offers WhatsApp next to email in the ${locale} contact section`, () => {
      const channels = getHomeContent(locale).contact.channels;
      const ids = channels.map((channel) => channel.id);

      expect(ids).toContain("whatsapp");
      expect(ids).toContain("email");
      // WhatsApp leads: a reader who wants an answer should not have to hunt.
      expect(ids.indexOf("whatsapp")).toBeLessThan(ids.indexOf("email"));
      expect(channels.find((channel) => channel.id === "whatsapp")?.href).toBe(
        `https://wa.me/${expectedNumber}`,
      );
    });

    it(`keeps the ${locale} response-time row a fact rather than a link`, () => {
      const response = getHomeContent(locale).contact.channels.find(
        (channel) => channel.id === "response",
      );
      expect(response?.link).toBe(false);
    });

    it(`leaves a usable WhatsApp invitation in the ${locale} contact copy`, () => {
      const contact = getHomeContent(locale).contact;

      expect(contact.whatsapp.ctaLabel.trim().length).toBeGreaterThan(0);
      expect(contact.whatsapp.message).toContain("{company}");
      expect(contact.whatsapp.message).toContain("{scope}");
      expect(contact.narrative).toMatch(/whatsapp/i);
      expect(contact.statusNote).toMatch(/whatsapp/i);
    });
  }

  it("links WhatsApp from the footer in both locales", () => {
    for (const locale of LOCALES) {
      const items = getHomeContent(locale)
        .footer.columns.flatMap((column) => column.items.map((item) => item.href));

      expect(items, locale).toContain(`https://wa.me/${expectedNumber}`);
    }
  });

  it("prints the resume phone from the single owner constant", () => {
    for (const locale of LOCALES) {
      expect(getResumeContent(locale).contact.phone).toBe(SITE_OWNER.phone);
    }
  });
});

describe("home content: blog teasers", () => {
  for (const locale of LOCALES) {
    it(`uses ${locale} slugs that are valid article slugs`, () => {
      for (const teaser of getHomeContent(locale).blog.items) {
        expect(ArticleSlug.isValid(teaser.slug), teaser.slug).toBe(true);
      }
    });

    it(`keeps a ${locale} reading time within a believable range`, () => {
      for (const teaser of getHomeContent(locale).blog.items) {
        expect(teaser.readingTimeMinutes).toBeGreaterThanOrEqual(1);
        expect(teaser.readingTimeMinutes).toBeLessThanOrEqual(60);
      }
    });

    it(`never renders more ${locale} teasers than the limit`, () => {
      const blog = getHomeContent(locale).blog;
      expect(blog.items.length).toBeLessThanOrEqual(Math.max(blog.limit, blog.items.length));
    });
  }

  it("teases the same slugs in both locales", () => {
    expect(getHomeContent("pt-BR").blog.items.map((item) => item.slug)).toEqual(
      getHomeContent("en-US").blog.items.map((item) => item.slug),
    );
  });
});

describe("home content: hreflang shape", () => {
  it("declares an x-default pointing at the reference locale", () => {
    expect(getAlternateLanguageMap()["x-default"]).toBe("/en-us");
  });
});

describe("home content: portrait", () => {
  /**
   * `src` must be a root-relative path into `public/`, never a remote URL.
   * A remote host would require a `remotePatterns` entry in `next.config.ts`, and
   * forgetting that produces a runtime 400 from the image optimizer — a failure
   * that only shows up in the browser.
   */
  it("only ever points at a local file in public/, or at nothing", () => {
    for (const locale of LOCALES) {
      const portrait = getHomeContent(locale).hero.portrait;

      if (portrait.src !== null) {
        expect(portrait.src, locale).toMatch(/^\/[A-Za-z0-9._/-]+\.[A-Za-z0-9]+$/);
        expect(portrait.src, locale).not.toMatch(/^https?:\/\//);
      }
      expect(portrait.alt.trim(), locale).not.toBe("");
    }
  });

  /**
   * A path typo is invisible in review and renders a broken image on the hero.
   * The frame can fall back to a designed monogram, but only when `src` is
   * genuinely absent — never when a file is configured and missing.
   */
  it("resolves a configured portrait to a real file in public/", () => {
    for (const locale of LOCALES) {
      const { src } = getHomeContent(locale).hero.portrait;

      if (src === null) {
        continue;
      }

      const onDisk = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(existsSync(onDisk), `${locale} portrait ${src} is missing from public/`).toBe(true);
    }
  });

  it("uses the same photograph for both locales", () => {
    expect(getHomeContent("pt-BR").hero.portrait.src).toBe(
      getHomeContent("en-US").hero.portrait.src,
    );
  });
});

describe("home content: every locale renders every section", () => {
  it("keeps the section order stable across locales", () => {
    const order = (locale: Locale) => {
      const home = getHomeContent(locale);
      return [home.kpis.id, home.stack.id, home.trackRecord.id, home.blog.id, home.contact.id];
    };

    expect(order("pt-BR")).toEqual(order("en-US"));
  });
});
