<!-- Generated from MicroSpend's own copy. Don't edit. -->

# What the tools' keys mean

## Pattern IDs

| ID | In plain words |
| --- | --- |
| `uncached_ssr` | pages rendered on every visit with no caching |
| `polling_loop` | code that keeps re-fetching data on a timer |
| `unbounded_query` | queries with no limit |
| `query_in_loop` | database calls inside loops |
| `missing_index` | filters on columns with no index |
| `media_paid_storage` | files served from paid storage |
| `image_unoptimized` | images served at full size |
| `realtime_open` | realtime subscriptions left open on every page |
| `vercel_cron` | scheduled jobs and what they call |
| `files_in_db` | files stored in database rows |

## Bill lines (`mapId`)

| ID | Bill line |
| --- | --- |
| `BM-01` | Vercel data transfer |
| `BM-02` | Vercel function invocations |
| `BM-03` | Vercel function CPU and memory |
| `BM-04` | Vercel image optimization |
| `BM-05` | Supabase egress |
| `BM-06` | Supabase compute |
| `BM-07` | Supabase disk |
| `BM-08` | Vercel seats |
| `BM-09` | Neon compute |
| `BM-10` | Supabase image transformations |
| `BM-11` | Vercel builds |

## Findings (`recipeId`)

Use "what it asks" for `do` and `optional`, and "the move" for `dont`.

| ID | What it asks | The move |
| --- | --- | --- |
| `RC-01` | Set a Vercel budget and alerts, and check the Supabase spend cap is still on | Spend caps |
| `RC-02` | Trim Vercel usage overage with caching, ISR, bot rules and image settings | Vercel usage tuning |
| `RC-03` | Remove Vercel developer seats nobody deploys from | Seat cleanup |
| `RC-04` | Right-size Supabase compute one size down | Supabase compute right-sizing |
| `RC-05` | Move storage and its egress to Cloudflare R2 | Storage → R2 |
| `RC-06` | Move off Lemon Squeezy to Polar or Creem before it stops processing on 2027-03-31 | Lemon Squeezy → Polar or Creem |
| `RC-07` | Move hosting to Cloudflare Workers, keeping Next.js and your Postgres | Vercel → Workers |
| `RC-08` | Move Supabase Postgres to Cloudflare D1 | Supabase → D1 |
| `RC-09` | Move auth from Clerk to Better Auth | Clerk → Better Auth |
| `RC-10` | Use a smaller Vercel build machine, and build only the branches you need | Vercel build settings |

## What needs a look (`alerts`)

| `kind` | What it means |
| --- | --- |
| `over_budget` | The month is over a budget the user set. |
| `line_jump` | A line is much higher than on the month before. |
| `new_cause` | A line whose cause is usually in code is on this vendor's bill for the first time. |

`mapId` names the bill line in the table above; its likely causes are the patterns `check_patterns` links to it.

## The free first step (`RC-01`)

This advice is free, so give it in full for the vendors in use:

- Vercel Spend Management is free on Pro. Set a budget with alerts, and choose auto-pause only if downtime costs you less than an overage.
- Supabase Pro has a spend cap on by default. Check it is still on in your organization's billing settings.

## Reasons (`reasonKeys`, `notes` and `hints`)

| Key | Reason |
| --- | --- |
| `G-02.fails` | Not worth it yet: six months of savings don't cover the hours it takes. |
| `G-02.fix_in_place` | Worth doing when you have time; the saving is small for the hours. |
| `G-02.high_only` | Only worth it at the high end of the saving. |
| `G-04.stale_price` | Price being re-checked. |
| `G-04.unverifiable_price` | Price being re-checked. |
| `G-05.fair_floor` | Vercel Pro plus Supabase Pro is the usual floor for a paid app. That isn't waste; it's the price of running. |
| `G-05.hobby_not_for_commercial` | Don't drop to Vercel Hobby: it is for non-commercial use only. |
| `G-10.size_now` | Your database is over 5 GB, and D1 caps each database at 10 GB. |
| `G-10.size_projected` | At its growth rate your database would pass D1's 10 GB cap within a year. |
| `G-10.unknown` | We need your database size and growth to check D1's 10 GB cap. |
| `G-11` | Browser code relies on row-level security, which D1 doesn't have. |
| `G-11.unknown` | Check whether browser code relies on row-level security; D1 doesn't have it. |
| `G-12` | It uses pgvector, and D1 has no Postgres extensions. |
| `G-12.other_extension` | It uses a Postgres extension, and D1 has none. |
| `G-12.unknown` | Check which Postgres extensions you use; D1 has none. |
| `G-13` | It uses PostGIS, and D1 has no Postgres extensions. |
| `G-14` | It uses triggers or Postgres functions, which D1 doesn't run. |
| `G-14.unknown` | Check for triggers or Postgres functions; D1 doesn't run them. |
| `G-15` | It uses Supabase Realtime, which has no D1 equivalent. |
| `G-15.unknown` | Check whether you use Supabase Realtime; it has no D1 equivalent. |
| `G-16` | It uses pg_cron, a Postgres extension D1 doesn't have. |
| `G-16.unknown` | Check whether you use pg_cron; D1 doesn't have it. |
| `G-17` | It uses multi-statement transactions, which D1 rejects. |
| `G-17.unknown` | Check for multi-statement transactions; D1 rejects them. |
| `G-18` | Supabase Auth or Storage shares the project, so moving the database would strand them. |
| `G-18.unknown` | Check whether Supabase Auth or Storage shares the project; moving the database would strand them. |
| `G-19` | Large rows, long queries or heavy concurrent writes don't fit D1's limits. |
| `G-19.unknown` | Check for large rows, long queries or heavy concurrent writes; D1's limits are tight. |
| `G-20` | You use Clerk Organizations, and Better Auth's Clerk guide doesn't migrate them. |
| `G-20.unknown` | Check whether you use Clerk Organizations; Better Auth's guide doesn't migrate them. |
| `G-21` | You use enterprise SSO, which the migration guide doesn't cover. |
| `G-21.unknown` | Check whether you use enterprise SSO; the migration guide doesn't cover it. |
| `G-22` | You're on Clerk's free tier, so there's nothing to save. |
| `G-23` | Every user would have to sign in again, and you can't ask that of them. |
| `G-23.unknown` | Every user would have to sign in again. Tell us whether that's acceptable. |
| `G-24` | Every user will need to sign in again. |
| `G-25` | Self-hosted password auth needs Workers Paid; its monthly fee is counted against the saving. |
| `G-26` | The guide's native bcrypt won't load on Workers; the tested fix swaps in a pure-JS build. |
| `G-26.bcrypt_in_package_json` | Your app uses native bcrypt, which won't load on Workers; the tested fix swaps in a pure-JS build. |
| `G-30` | The tested fix uses OpenNext first, and vinext only if OpenNext doesn't support your Next.js version and vinext's check lists no issues. If neither works, it stops. |
| `G-31` | The target cost includes Workers Paid's monthly minimum. |
| `G-32` | Some packages need Node or native add-ons, which adds fix steps. |
| `G-33` | Your Postgres stays where it is, reached through Hyperdrive. |
| `G-40.paypal_subscriptions` | PayPal subscriptions can't be migrated. |
| `G-40.subscriptions` | Subscribers on India-issued cards will need to authorise again. |
| `G-41` | Lemon Squeezy stopped processing on 2027-03-31, so this move is no longer offered. |
| `G-42.location_unknown` | Stripe Managed Payments is left out: it isn't open to every business location. |
| `G-45` | Your S3 egress fits the free allowance and storage is small, so there's little to save. |
| `G-46` | The saving uses your own invoice amounts, not a list price. |
| `G-47` | This move needs your domain's DNS on Cloudflare, and yours isn't there, so it doesn't fit yet. |
| `G-47.unknown` | Tell us whether your domain's DNS is on Cloudflare: this move needs it. |
| `RC-04.headroom` | Check compute headroom in Supabase's usage reports and answer the question to firm up this range. |
| `RC-10.machine` | Check which build machine your projects use, in Vercel's settings under Build and Deployment, and answer the question to firm up this range. |
| `RC-08.offer_rc07_keep_postgres` | Keep Postgres instead: Workers can reach it through Hyperdrive. |
