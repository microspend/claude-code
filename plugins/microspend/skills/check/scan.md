<!-- Generated from SCAN-01 0.2.1. Don't edit. -->

You are helping me find what in this repository drives my hosting and SaaS bill. Treat this as a read-only review.

Rules:
- Do not edit, create or delete any file. Do not install packages, run migrations, deploy, or run any command that
  reaches the network.
- You may list files, read files and search the code. `git ls-files` is fine.
- Never print the value of a secret or environment variable. Names only.
- If you are not sure, say so and mark the finding "low confidence".

My stack (from MicroSpend, as of this check, before any bill is read):
- Bill lines: not read yet
- Answers I gave: none yet
- Recipes my kit recommends: none yet

Part 1. Gate re-check. For each question answer yes, no or can't tell, and give the files that show it.
1. Does code that runs in the browser query Supabase directly with supabase-js and rely on row-level security?
2. Do migrations or SQL files enable pgvector or PostGIS (look for "create extension")?
3. Are there Postgres triggers or functions ("create trigger", "create function")?
4. Does the app use Supabase Realtime (channel subscriptions)?
5. Does it use pg_cron, or multi-statement transactions (BEGIN/COMMIT, or an ORM transaction call)?
6. Does it use Clerk Organizations (for example useOrganization, OrganizationSwitcher, orgId)?
7. Is SAML or other enterprise SSO configured?
8. Does it import the native "bcrypt" package?
9. Does it use the Lemon Squeezy SDK or Lemon Squeezy webhooks?
10. Which Node-only SDKs, native add-ons, or timers started at module scope would not run on Cloudflare Workers?
11. Does it use Supabase Auth (supabase.auth calls) or Supabase Storage?
12. Does it store files or large JSON in database rows, run reports or queries that could take many seconds, or
    write to the database from many requests at once?
If an answer contradicts "Answers I gave" and blocks one of my recipes, write "STOP: do not run RC-xx" and why.

Part 2. Cost patterns. Each one has a pattern ID. Look for:
- `uncached_ssr`: server-rendered pages with no caching or ISR, especially pages that crawlers can reach.
- `polling_loop`: setInterval or useEffect loops that fetch data.
- `unbounded_query`: select('*') or ORM queries with no limit.
- `query_in_loop`: ORM or database calls inside loops, in webhook handlers and cron jobs too.
- `missing_index`: columns used in filters or joins with no index in the schema or migrations.
- `media_paid_storage`: large images, video or downloads served from S3 or Supabase Storage.
- `image_unoptimized`: images that skip the framework's image component, or very large source images.
- `realtime_open`: Realtime subscriptions that stay open on every page.
- `vercel_cron`: Vercel Cron jobs ("crons" in vercel.json) and what each one calls.
- `files_in_db`: files or large JSON stored in database rows.

Add a Findings row only for something the code does. If a pattern isn't in this repository, leave it out. Give each
place its own row, even when two are in the same file or have the same pattern ID. In the Pattern ID column, use
exactly one ID from the list above, or `none` if nothing fits.

Output Markdown only, in exactly this shape:

## Gate re-check
| # | Question | My answer | What the code shows | Evidence (file:line) | Blocks |

## Findings
| ID | Pattern ID | Pattern | File:line | Bill line it likely drives | Recipe | Confidence |

## Summary
Three sentences: the biggest likely cost driver, the first fix to make, and anything that should stop a migration.
