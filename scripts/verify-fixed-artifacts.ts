import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { fixedResumeArtifactFiles } from "../src/infrastructure/pdf/fixed-resume-artifact";

/**
 * Checks that every recruiter PDF is on disk, complete, and paginated like its source.
 *
 * The build already fails loudly when the paginator cannot fit a sheet, and the
 * converter reports the page count it wrote. Neither of those notices that a file
 * is *absent* - a build that dies after the first PDF leaves four in the directory
 * and a directory that looks fine to `ls`. Then `availableResumeVariants` reports
 * what it finds, the download route concludes the locale has nothing rendered, and
 * quietly serves the database document instead: a 39KB LaTeX résumé answering a
 * request for a 345KB one.
 *
 * That is a failure with no symptom, which is the only kind worth a script.
 */

const EXPECTED = fixedResumeArtifactFiles();
const DIR = join(process.cwd(), "public", "artifacts", "fixed");

/**
 * How many pages a PDF has, counted from the page objects rather than parsed.
 *
 * `/Type /Pages` is the page tree and `/Type /Page` is a page, and a PDF contains
 * one of the first per tree - so the count is the pages plus one. It is a
 * consistency check rather than a parser: the converter already reported the real
 * number, and this catches the case where the two disagree.
 */
function pageCount(bytes: Buffer): number | null {
  const text = bytes.toString("latin1");
  const pages = (text.match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  const tree = (text.match(/\/Type\s*\/Pages/g) ?? []).length;

  return pages > 0 && tree > 0 ? pages : null;
}

/** The HTML the PDF was rendered from, by the artifact naming contract. */
function htmlFor(name: string): string {
  const match = /^resume-fixed-(pt-BR|en-US)(?:-(.+))?\.pdf$/.exec(name);

  if (!match) throw new Error(`unexpected artifact name: ${name}`);

  const locale = match[1].toLowerCase();
  const variant = match[2];

  return variant
    ? `resume-recruiter-${locale}-${variant}.html`
    : `resume-recruiter-${locale}.html`;
}

function expectedPages(htmlPath: string): number | null {
  if (!existsSync(htmlPath)) return null;

  return (readFileSync(htmlPath, "utf8").match(/class="a4-page"/g) ?? []).length || null;
}

function main(): void {
  const problems: string[] = [];

  console.log("verifying the fixed recruiter PDFs\n");

  for (const name of EXPECTED) {
    const path = join(DIR, name);

    if (!existsSync(path)) {
      problems.push(`${name}: missing`);
      console.log(`  MISSING  ${name}`);
      continue;
    }

    const bytes = readFileSync(path);
    const size = statSync(path).size;

    if (bytes.subarray(0, 4).toString("latin1") !== "%PDF") {
      problems.push(`${name}: not a PDF (starts with "${bytes.subarray(0, 8).toString("latin1")}")`);
      console.log(`  NOT A PDF  ${name}`);
      continue;
    }

    if (size < 20_000) {
      problems.push(
        `${name}: ${Math.round(size / 1024)}KB is far below the other documents - this looks like a PDF from the database path, not a rendered one`,
      );
      console.log(`  TOO SMALL  ${name}  ${Math.round(size / 1024)}KB`);
      continue;
    }

    const pages = pageCount(bytes);
    const html = htmlFor(name);
    const expected = expectedPages(html);

    if (expected === null) {
      problems.push(`${name}: missing source ${html}`);
      console.log(`  NO HTML  ${name}  (missing ${html})`);
      continue;
    }

    if (pages !== null && pages !== expected) {
      problems.push(`${name}: ${pages} pages, expected ${expected} from ${html}`);
      console.log(`  PAGES     ${name}  ${pages} (expected ${expected})`);
      continue;
    }

    console.log(`  ok        ${name}  ${Math.round(size / 1024)}KB  ${pages ?? expected} pages`);
  }

  console.log("");

  if (problems.length > 0) {
    console.error("the fixed recruiter PDFs are not fit to serve:\n");

    for (const problem of problems) {
      console.error(`  - ${problem}`);
    }

    console.error("\nrebuild them with: npm run pdf:fixed:build");

    process.exit(1);
  }

  console.log(`all ${EXPECTED.length} PDFs present and consistent.`);
}

main();
