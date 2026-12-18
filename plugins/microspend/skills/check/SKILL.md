---
description: Check what in this repository drives the hosting bill, and what is worth fixing. Scans the code, then optionally checks a Vercel or Supabase bill with MicroSpend.
disable-model-invocation: true
allowed-tools: Bash(git ls-files:*)
disallowed-tools: Edit NotebookEdit
---

# MicroSpend check

Find what in this repository likely drives the user's hosting bill, check it against their real bill if they want, and
say plainly what is worth fixing. Work through the steps in order. Don't change any code during the check.

## Tell the user first

Say this before you start, in your own short words, and keep every fact in it:

- You read the code here, in their own Claude Code session. Their code is never sent to MicroSpend.
- MicroSpend receives the names of the cost patterns you find and which vendors they use. If they choose to check a
  bill, it also receives the bill lines, the names and versions of known packages, and the answers they approve. If they set a MicroSpend token, it is sent too, so
  MicroSpend knows which account is asking.
- Like any Claude Code session, what you read goes to their model provider. That includes an invoice, if they point
  you to one.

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
findings, say that MicroSpend couldn't be reached, and stop. Don't fill in its part from memory.

If a tool says that it doesn't recognise the token, tell the user what it said, show the scan's findings, and stop.
Never print `MICROSPEND_TOKEN`, look for it in a file, or ask the user to paste it here.

## Step 3. Offer to check the bill

Ask the user whether to check a bill too, and how. Skipping is fine: go to step 5.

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
  - `supabaseComputeHeadroom`: do Supabase's usage reports show spare compute?
  - `domainDnsOnCloudflare`: is the domain's DNS on Cloudflare?
  - `hourlyValueUsd`: what is an hour of their time worth, in US dollars?

## Step 4. Get a yes, then check the bill

Send one month of each vendor at a time. If the user gave you several invoices of one vendor, check them one by one.

Say what happens to the bill: with the MicroSpend plan and their token set, MicroSpend saves it to their account under
its month, for 13 months or until they remove it, and it replaces a bill saved before for the same vendor and month. When the plan ends, saved bills are deleted within 90 days. It
may also email them about it, unless they turned that off on their account page.
Without the plan, MicroSpend doesn't keep it.

Show the user every line, package and answer you are about to send, exactly as they will be sent. Ask whether to send
them. Call `check_bill` only after a clear yes to that list. If they change something, show the list again.

If the tool refuses a field, it names the field. Remove or fix only that field, tell the user what changed, and try
once more. Don't work around a refusal by putting the same text somewhere else.

## Step 5. Report

Read [reference.md](reference.md) for the plain words behind the keys the tools return. Then write a short report:

1. **What needs a look**, if the reply has `alerts`: one line each, in plain words, with the amounts. Say over which budget
   and by how much, or which line went up and by how much, or which line is new. Say "likely" for a cause. An empty list
   means that nothing stands out: say so in one sentence.
2. **The verdict**, if a bill was checked. `worth_a_look` means there is something worth their time. `youre_fine` means
   there isn't: say "You're fine", and don't mention anything for sale.
3. **What to do:** the `do` findings first, then `optional`, each biggest saving first. For each: what it is, the
   saving per month as a range, the hours it takes as a range, and why.
4. **What not to do:** each `dont` finding in two or three sentences: the move, that it isn't worth it, and the one or
   two reasons that decide it, as plainly as the others. Leave out reasons that don't apply to this code.
5. **Where it comes from.** For each pattern, the file and line from the scan, the bill line it likely drives, and the
   free first step if there is one. Say "likely": a bill doesn't say which code drove a line. Say when a link is
   MicroSpend's inference and not the vendor's own statement.
   A pattern under `scanOnly` is as likely a cause as the others: it only means that no MicroSpend fix covers it.
6. **What wasn't checked:** only lines marked `not_analysed` or `excluded`, and any withheld price, as "price being
   re-checked".
7. **The date the prices were checked**, if a bill was checked.
8. **What was saved**, if a bill was checked: each vendor and month in `saved`, and whether it replaced an earlier one.
   `several_months` means that vendor's lines looked like more than one month, so nothing was saved for it: offer to
   check one month at a time. If there is no `saved`, the bill wasn't saved.

Rules for the report:

- Every amount, saving and date comes from a tool result or the user's own bill. Never work out or guess one yourself.
  If there is no number, say so.
- Amounts in `check_bill` results are in US cents, and `effortTenths` is in tenths of an hour. Convert them.
- A saving is always a range and an estimate. Never promise it.
- `amountCents`, `previousCents` and `budgetCents` in `alerts` are in US cents too.
- Leave out `identifiedAnnualSavingsCents`. It is the low end only, so beside a monthly range it misleads.
- Use plain words. Never show a recipe ID, pattern ID or field name, such as `RC-02` or `uncached_ssr`.
- Say only what the code, the bill, the user or a tool result shows. If a reason says something the user never told
  you, such as their plan with a vendor that isn't on the bill, say that it is assumed.
- When a question went unanswered, say that the user skipped it, not that you didn't ask.
- When a fix is marked available, say that a tested step-by-step fix exists. If the reply has `saved`, the user has the
  plan: it is on their MicroSpend account page, under Fixes, to read or download. Otherwise it comes with the
  MicroSpend plan. When a fix isn't available, say that there is no tested fix yet. Don't write steps and call them
  MicroSpend's.
- If a reason key isn't in reference.md, show the key and say that you don't have its text.

## Step 6. Offer to keep notes

Ask whether to save notes in `.microspend/notes.md` in this repository, so the next check can compare. Write the file
only after a yes. If it exists, read it first and add to it.

Keep: the date, each finding's pattern ID, file and line, and what has been fixed since last time. Leave out all bill
amounts, names and IDs: a repository can be public.
