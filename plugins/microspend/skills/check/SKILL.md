---
description: Check what in this repository drives the hosting bill, and what is worth fixing. Scans the code, then optionally looks at the hosting settings and checks a Vercel or Supabase bill with MicroSpend.
disable-model-invocation: true
disallowed-tools: Edit NotebookEdit
---

# MicroSpend check

Find what in this repository likely drives the user's hosting bill, check it against their real bill if they want, and
say plainly what is worth fixing. Work through the steps in order. Don't change any code or any setting during the check.

## Tell the user first

Say this before you start, in your own short words, and keep every fact in it:

- You read the code here, in their own Claude Code session. Their code is never sent to MicroSpend.
- MicroSpend receives the names of the cost patterns you find and which vendors they use. If they choose to check a
  bill, it also receives the bill lines, the names and versions of known packages, and the answers they approve. If they set a MicroSpend token, it is sent too, so
  MicroSpend knows which account is asking.
- If they choose the settings check, you read a few settings through their own Vercel CLI. MicroSpend doesn't receive them.
- Like any Claude Code session, what you read goes to their model provider. That includes an invoice, if they point
  you to one, and the settings and costs that step 3 reads.

## Step 1. Scan the code

Read [scan.md](scan.md) and follow it exactly. Its rules apply to this step: no file changes and no network. Show its
three sections, then go on to step 2. Don't stop there.

## Step 2. Ask what each pattern drives

Call MicroSpend's `check_patterns` tool with:

- `patterns`: the pattern ID of each problem you found in the code, once. Leave out `none`, and any pattern you only
  noted as not there.
- `vendors`: which of `vercel`, `supabase` and `neon` this project uses, from the code. Leave the field out if you
  can't tell.

Send nothing else. If every finding is `none`, skip this step and say so. If the tool can't be reached, show the scan's
findings and say that MicroSpend couldn't be reached. Offer step 3, which doesn't need it, then stop. Don't fill in
MicroSpend's part from memory.

If a tool says that it doesn't recognise the token, tell the user what it said, show the scan's findings, and stop.
Never print the user's MicroSpend token, look for it in a file, or ask the user to paste it here. To set a new one, they type
`/plugin configure microspend@microspend` themselves and start a new session.

## Step 3. Offer to look at the settings

Some of the costliest causes are settings, not code. If the project is on Vercel or Supabase, ask the user whether to look
at them now. It's free, needs no bill and changes nothing. Skipping is fine: go to step 4.

**Vercel.** Use only the user's own signed-in Vercel CLI. Before you run anything, show the commands below and say what each
one reads. Run no other `vercel` command in this step, and never one that sets, updates, adds or removes something. Never install
the CLI, sign in for the user, or ask for a token. Don't use Vercel's MCP server here: its reply isn't filtered.

1. `vercel whoami` shows whether the CLI is signed in. If it isn't there or isn't signed in, say so and ask the questions
   below instead.
2. `vercel api /v9/projects/<project> | node "${CLAUDE_SKILL_DIR}/settings.mjs" project` reads four build settings of one project.
   The project's name is in `.vercel/project.json` if the folder is linked. If not, ask for it. Never run this command without the part
   after the `|`: Vercel's full reply can hold environment variables and secrets, and `settings.mjs` prints only the four settings.
3. `vercel billing budgets list | node "${CLAUDE_SKILL_DIR}/settings.mjs" budgets` lists the budgets, and whether each one pauses. Keep the
   part after the `|` here too: it takes out webhook addresses.
4. `vercel billing usage --group-by project` shows this billing period's cost so far, by project. Offer it as a separate choice.

If the project belongs to another team, ask for the team's name and add `--scope <team>` after `vercel`. If a command fails, or a
setting is "not given", don't try another way to read it. Ask the user to look:

- Build machine, on-demand concurrent builds and Ignored Build Step: the project's Settings, under Build and Deployment.
- Budget, and whether it pauses production: the team's Settings, under Billing, then Spend Management.

Also look for `ignoreCommand` in this repository's `vercel.json`. If it's there, it wins over the Ignored Build Step setting.

**Supabase.** Ask the user whether the spend cap is on. It's under Cost Control on their organization's billing page:
https://supabase.com/dashboard/org/_/billing.

What the answers mean:

- **Build machine.** "turbo" and "enhanced" cost more per minute than "standard". A bigger machine can also finish sooner, so say
  "worth comparing", not "wrong". "elastic" lets Vercel choose the size, and it can go up as well as down.
- **Ignored Build Step.** "no rule" means that every push builds, on every branch, unless preview deployments are off. "a rule is
  set" means that someone chose what to build: leave it alone.
- **On-demand concurrent builds.** "every build at once" means that several quick pushes to one branch each run their own build.
  With "one build per branch", Vercel skips the ones in between. "off" already skips them.
- **Budget.** With none, nothing warns the user before the invoice. A budget that doesn't pause only sends alerts. One that
  pauses takes the site offline at that amount until someone resumes it by hand, so it's a choice, not a must.
- **Spend cap.** Off means that usage over the plan's quota is charged. On means that it's restricted instead. It never covers
  compute.

If you learned the build machine here, use it for `vercelBuildMachine` in step 4 and don't ask again.

## Step 4. Offer to check the bill

Ask the user whether to check a bill too, and how. Skipping is fine: go to step 6.

- **Vercel:** their own signed-in Vercel CLI (`vercel billing invoices list`, then
  `vercel billing invoices inspect <INVOICE_ID>`), Vercel's own MCP server if it is connected, or an invoice PDF. Use
  the latest full month.
- **Supabase:** an invoice PDF they point you to.
- **Any vendor:** lines they type in.

Make one line per charge:

- `product` is the label printed on the invoice, such as "Fast Data Transfer" or "Egress GB". Never put a project name,
  project ID, email address, invoice number, address or note in it.
- `amount` is in US dollars, after that charge's own discount or credit. Leave out tax, subtotals and totals. If the
  invoice isn't in US dollars, ask for the amounts in US dollars.
- On a Supabase invoice, use each group's label and its amount after its "Discount" row. Leave out the rows for single
  projects: their labels are project IDs.
- `source` is `vercel_cli`, `pdf` or `manual`. `confidence` is `low` when you had to guess any part of the line.

For `stack`:

- `sdks`: hosting and service packages from package.json, with their versions.
- `answers`: take what the scan's gate re-check found (yes, no, or `dont_know` for can't tell):
  `browserSupabaseRls`, `triggersOrFunctions`, `supabaseRealtime`, `pgCron`,
  `multiStatementTransactions`, `clerkOrganizations`, `enterpriseSso`, `supabaseAuthOrStorage`, `heavyRowsOrQueries`.
  `extensions` is a list, not yes or no: any of "pgvector", "postgis", "other", "none" or "dont_know".
  Then ask the user, in one message, only those of these that matter for their vendors, and leave out any they skip.
  Say that an answer can change what is recommended. Don't say that it makes the numbers more exact.
  - `takesPayments`: does the app take payments?
  - `activeDeployers`: how many people deploy on Vercel?
  - `vercelBuildMachine`, when the bill has a Vercel build line: "basic", "standard", "enhanced", "turbo", "elastic" or
    "dont_know". It's in Vercel's settings, under Build and Deployment.
  - `supabaseComputeHeadroom`: do Supabase's usage reports show spare compute?
  - `domainDnsOnCloudflare`: is the domain's DNS on Cloudflare?
  - `hourlyValueUsd`: what is an hour of their time worth, in US dollars?

## Step 5. Get a yes, then check the bill

Send one month of each vendor at a time. If the user gave you several invoices of one vendor, check them one by one.

Say what happens to the bill: with the MicroSpend plan and their token set, MicroSpend saves it to their account under
its month, for 13 months or until they remove it, and it replaces a bill saved before for the same vendor and month. When the plan ends, saved bills are deleted within 90 days. It
may also email them about it, unless they turned that off on their account page.
Without the plan, MicroSpend doesn't keep it.

Show the user every line, package and answer you are about to send, exactly as they will be sent. Ask whether to send
them. Call `check_bill` only after a clear yes to that list. If they change something, show the list again.

If the tool refuses a field, it names the field. Remove or fix only that field, tell the user what changed, and try
once more. Don't work around a refusal by putting the same text somewhere else.

## Step 6. Report

Read [reference.md](reference.md) for the plain words behind the keys the tools return. Then write a short report:

1. **What needs a look**, if the reply has `alerts`: one line each, in plain words, with the amounts. Say over which budget
   and by how much, or which line went up and by how much, or which line is new. Say "likely" for a cause. An empty list
   means that nothing stands out: say so in one sentence.
2. **The verdict**, if a bill was checked: `resultState`, not `verdict`. `worth_a_look` means there is something worth their
   time. `youre_fine` means there isn't: say "You're fine", and don't mention anything for sale. `couldnt_check` means
   MicroSpend has no prices for too much of the bill: say "We can't say yet", how much was checked out of how much
   (`spendCentsPerMonth`), and name the lines marked `not_analysed`. Never say "You're fine" then, and don't mention
   anything for sale.
3. **What to do:** the `do` findings first, then `optional`, each biggest saving first. For each: what it is, the
   saving per month as a range, the hours it takes as a range, and why.
4. **What not to do:** each `dont` finding in two or three sentences: the move, that it isn't worth it, and the one or
   two reasons that decide it, as plainly as the others. Leave out reasons that don't apply to this code.
5. **Where it comes from.** For each pattern, the file and line from the scan, the bill line it likely drives, and the
   free first step if there is one. Say "likely": a bill doesn't say which code drove a line. Say when a link is
   MicroSpend's inference and not the vendor's own statement.
   A pattern under `scanOnly` is as likely a cause as the others: it only means that no MicroSpend fix covers it.
6. **What the settings show**, if step 3 was done: only the settings worth a change, each with where to change it, then one
   sentence naming those that are fine. Give no saving for a setting unless `check_bill` returned one. Costs from
   `vercel billing usage` are before credits and discounts: say that they aren't the invoice amount.
7. **What wasn't checked:** only lines marked `not_analysed` or `excluded`, and any withheld price, as "price being
   re-checked". Name any setting the user couldn't tell you.
8. **The date the prices were checked**, if a bill was checked.
9. **What was saved**, if a bill was checked: each vendor and month in `saved`, and whether it replaced an earlier one.
   `several_months` means that vendor's lines looked like more than one month, so nothing was saved for it: offer to
   check one month at a time. If there is no `saved`, the bill wasn't saved. If the user says they have the plan, their token probably isn't set:
   say how to set it, as in step 2.

Rules for the report:

- Every amount, saving and date comes from a tool result, the user's own bill or their Vercel CLI. Never work out or guess one yourself.
  If there is no number, say so.
- Amounts in `check_bill` results are in US cents, and `effortTenths` is in tenths of an hour. Convert them.
- A saving is always a range and an estimate. Never promise it.
- `amountCents`, `previousCents` and `budgetCents` in `alerts` are in US cents too.
- Leave out `identifiedAnnualSavingsCents`. It is the low end only, so beside a monthly range it misleads.
- Use plain words. Never show a recipe ID, pattern ID or field name, such as `RC-02` or `uncached_ssr`.
- Say only what the code, the bill, the user or a tool result shows. If a reason says something the user never told
  you, such as their plan with a vendor that isn't on the bill, say that it is assumed.
- When a question went unanswered, say that the user skipped it, not that you didn't ask.
- When a fix is marked available, say that a step-by-step fix exists, and that its page says how it was checked. If the reply has `saved`, the user has the
  plan: it is on their MicroSpend account page, under Fixes, to read or download. Otherwise it comes with the
  MicroSpend plan. When a fix isn't available, say that there is no step-by-step fix yet. Don't write steps and call them
  MicroSpend's.
- If a reason key isn't in reference.md, show the key and say that you don't have its text.

## Step 7. Offer to keep notes

Ask whether to save notes in `.microspend/notes.md` in this repository, so the next check can compare. Write the file
only after a yes. If it exists, read it first and add to it.

Keep: the date, each finding's pattern ID, file and line, and what has been fixed since last time. Leave out all bill
amounts, settings, names and IDs: a repository can be public.
