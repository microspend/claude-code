---
description: Estimate what a change adds to the Vercel or Supabase bill before it ships, as a monthly range from dated prices.
disable-model-invocation: true
disallowed-tools: Edit Write NotebookEdit
---

# What will this change cost?

Estimate what one change adds to the user's hosting bill each month. The change is what the user describes after the
command, or else the uncommitted work in this repository. Don't change any file.

## Tell the user first

Say this before you start, in your own short words, and keep every fact in it:

- You read the code here, in their own Claude Code session. Their code is never sent to MicroSpend.
- MicroSpend receives only usage figures and setting choices: numbers, the name of a meter, on or off. Their
  MicroSpend token is sent too, so MicroSpend knows which account is asking.
- The estimate is part of the MicroSpend plan. It needs the plan, and their token saved in this package's settings
  (step 3 of the setup page on microspend.dev). Without them MicroSpend gives no figure. Ask whether to
  go on if they say they don't have them.
- MicroSpend can't see their traffic, so the answer is only as good as the figures you agree on together.
- Like any Claude Code session, what you read goes to their model provider.

## Step 1. Find what the change uses

Read the change and the code around it. Work out which of these it adds to, if any:

- **Vercel function calls:** a polling loop, a scheduled job, a page rendered on every visit, a new API route. Use
  `functions`. Each call from the web also counts as a CDN request, and `functions` prices both, so don't send
  `vercel.cdn_requests` for the same calls.
- **One meter.** Use `usage` with one of these in `meter`:
  - `vercel.fast_data_transfer`, in GB: pages, images and files served from Vercel;
  - `vercel.cdn_requests`, in requests: every file or page a browser asks Vercel for;
  - `supabase.egress`, in GB: data Supabase sends out, from the database, Storage or Realtime;
  - `supabase.egress.cached`, in GB: files served from Supabase's cache;
  - `supabase.storage_size`, in GB kept for the month;
  - `supabase.storage_image_transformations`, in different source images resized in a month.

If it adds to none of them, say so and stop. If it only adds work to the database, say that MicroSpend can't price
that: more load can mean a bigger Supabase compute size, but nothing says when.

## Step 2. Agree on the figures

Take from the code what the code shows: how often a timer runs, a schedule, a file's size, a function's memory setting.
Ask the user, in one message, for what it can't show: visitors, open tabs, hours a day, files a month, and:

- for a Supabase meter: how much of it they use in a month now, and whether the spend cap is on;
- for a Vercel CDN meter: how much of it they use in a month now, and whether Flat Rate CDN is on;
- for functions: how long a call runs, how much of that is processor time, and the memory size. If browsers, apps or
  other servers make the calls, also how many CDN requests they have in a month now, and whether Flat Rate CDN is on.

Say where to look: the usage and billing pages in each dashboard. For a setting they don't know, use `dont_know`. If
they can't give a rough figure for today's usage, say that this meter can't be estimated without it. Don't make one up.
For `functions`, leave `currentCdnRequests` out instead, and the tool says that requests aren't in its figure.

Don't state a vendor's default, limit or price from memory, such as a default memory size. If the code doesn't show it,
ask, and say where to look.

Then show a low and a high guess for each figure, with the sum behind it in one line, such as "5 to 10 tabs × 1,800
calls an hour × 8 hours × 30 days". High must be above low. Ask whether the figures look right, and go on after a yes.

## Step 3. Get the estimate

Call MicroSpend's `estimate_change` tool once for `functions`, and once for each meter in `usage`. Give usage and calls
in full numbers, not in millions. `calledFrom` is `web` for calls from browsers, apps and other servers, and `schedule`
for a Vercel Cron Job. Send nothing else.

If the tool refuses a field, fix only that field and try once more. If it can't be reached, say so and stop. Don't
estimate a price yourself.

If it says that the estimate is part of the plan, or that the plan is paused, tell the user what it said and stop. Don't
try again, and don't estimate a price yourself.

If a tool says that it doesn't recognise the token, tell the user what it said and stop. Never print the user's
MicroSpend token, look for it in a file, or ask the user to paste it here. To set a new one, they follow
step 3 of the setup page on microspend.dev themselves and start a new session.

## Step 4. Report

Read [reference.md](reference.md) for the plain words behind what the tool returns. Keep the report short:

1. **The answer:** the added cost per month as a range, for each estimate. If there is more than one, don't add them
   up: Vercel's monthly credit would be counted twice.
2. **What it rests on:** the figures you agreed on, and each of the tool's assumptions in plain words.
3. **What drives it:** for functions, the largest part, before the credit. The parts are before the credit, so they can
   add up to more than the low end.
4. **What else it may move:** the other meters the tool names, as not priced here. Don't say whether that would be small
   or large: you don't know.
5. **The date the prices were checked.**

Rules for the report:

- Every price and cost comes from the tool. `addedCentsPerMonth` is in US cents: show dollars.
- Always give the range, never its middle. Never call it a promise.
- $0 at the low end means the plan may already cover it. Say that, not that the change is free.
- If there is no figure, give the reason and stop there.
- Use plain words. Never show a field name or an ID, such as `credit_unknown` or `vercel.cdn_requests`.
- If a cheaper way to build it is plain from the code, such as polling less often, say so in one sentence, as your own
  suggestion and not MicroSpend's. Offer to run the estimate again with it.
