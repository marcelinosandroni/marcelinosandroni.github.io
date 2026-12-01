import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Applies `supabase/migrations/*.sql` to a remote Supabase Postgres, in
 * filename order, using a direct Postgres connection string.
 *
 * ## Required environment
 *
 * `SUPABASE_DB_URL` — full Postgres connection string for the production
 * database, e.g.
 *   postgresql://postgres:<password>@<host>:<port>/postgres
 *
 * It is read only here; never logged, never committed. Set it as a GitHub
 * repository secret (Settings → Secrets and variables → Actions) and reference
 * it in the CI workflow before this script can run against production.
 *
 * ## Safety
 *
 * Every migration runs in its own transaction: a failure leaves the database
 * exactly as it was, so a fix is an edit and a re-run rather than a manual
 * repair. The `supabase_migrations.schema_migrations` ledger makes re-runs
 * safe (already-applied filenames are skipped).
 */

const MIGRATIONS_DIR = join(process.cwd(), "supabase", "migrations");

async function main(): Promise<void> {
  const dbUrl = process.env["SUPABASE_DB_URL"];
  if (!dbUrl) {
    console.error(
      "SUPABASE_DB_URL is not set. Set it as a GitHub Actions secret or export it locally, then re-run.",
    );
    process.exitCode = 1;
    return;
  }

  const { Client } = await import("pg");
  const client = new Client({ connectionString: dbUrl, ssl: { rejectUnauthorized: false } });

  await client.connect();

  try {
    await client.query("create schema if not exists extensions");
    await client.query("alter database postgres set search_path = public, extensions");

    const files = readdirSync(MIGRATIONS_DIR)
      .filter((name) => name.endsWith(".sql"))
      .sort();

    if (files.length === 0) {
      console.warn("No migrations found.");
      return;
    }

    await client.query(`
      create schema if not exists supabase_migrations;
      create table if not exists supabase_migrations.schema_migrations (
        version text primary key,
        statements text[] default '{}'
      );
    `);

    let applied = 0;
    let skipped = 0;

    for (const file of files) {
      const version = file.replace(/\.sql$/, "");
      const sql = readFileSync(join(MIGRATIONS_DIR, file), "utf8");

      const already = await client.query(
        "select 1 from supabase_migrations.schema_migrations where version = $1",
        [version],
      );
      if ((already.rowCount ?? 0) > 0) {
        process.stdout.write(`  ${file} ... skipped (already applied)\n`);
        skipped += 1;
        continue;
      }

      process.stdout.write(`  ${file} ... `);
      try {
        await client.query("begin");
        await client.query(sql);
        await client.query(
          `insert into supabase_migrations.schema_migrations (version, statements)
           values ($1, $2::text[])
           on conflict (version) do nothing`,
          [version, []],
        );
        await client.query("commit");
        console.log("ok");
        applied += 1;
      } catch (error) {
        await client.query("rollback");
        const reason = error instanceof Error ? error.message : String(error);
        console.error(`FAILED\n\n${reason}`);
        process.exitCode = 1;
        return;
      }
    }

    console.log(`\nApplied ${applied} migration(s), skipped ${skipped} already-applied.`);
  } finally {
    await client.end();
  }
}

void main();
