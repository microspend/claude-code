# MicroSpend for Claude Code

`/microspend:check` scans your repository for code that likely drives your hosting bill. It can also look at the Vercel and
Supabase settings that often cause one, and check your real bill. It's free and needs no account.

`/microspend:cost` estimates what a change adds to your Vercel Pro or Supabase Pro bill each month, before it ships.
Describe the change after the command, or leave it out to use your uncommitted work. It comes with the MicroSpend plan.

Both run only when you type them.

## Set it up

The [setup page](https://microspend.dev/setup) has every step: adding MicroSpend to Claude Code, connecting your plan, and
updating or removing it later. Then type `/microspend:check` in your project.

## Your token

Only the plan needs one. Make a token on your [MicroSpend account page](https://microspend.dev/account), then follow step 3 of
the [setup page](https://microspend.dev/setup). Claude Code asks for the token, hides it as you paste it, and keeps it in its own
secure store. Treat it like a password: don't paste it into a chat or save it in a repository.

**Updating from 1.0?** That version looked for the token in another place, so set it again.

## What is sent to MicroSpend

- The names of the cost patterns found, from a fixed list, and which vendors you use.
- If you choose to check a bill: the lines, the names and versions of known packages, and the answers you approve first. With the plan, the bill is saved to your
  account for 13 months, until you remove it, or for at most 90 days after the plan ends. Without the plan, we don't keep
  the bill.
- For a cost estimate: the usage figures you agree on, and which setting applies.
- Your token, if you set one, so MicroSpend knows which account is asking. Claude Code can connect to MicroSpend when it
  starts, in any project, and sends the token then too.

Your code is never sent to MicroSpend, and neither are the settings and costs from the settings check. If you also check a
bill, your build machine can be one of the answers you approve. Like any Claude Code session, what Claude reads goes to your model
provider. That includes an invoice if you point it to one, and those settings and costs.

## The settings check

It's optional. Claude asks you about a few settings that can raise a bill, such as Vercel's build machine or a missing budget, and
says where to find each one. If you use the Vercel CLI, Claude can also show this period's cost so far by project, after telling
you what the command reads. It changes nothing.

[Privacy](https://microspend.dev/privacy) · [Setup help](https://microspend.dev/setup) · MIT licence

MicroSpend is not affiliated with Anthropic, Vercel, Supabase, Clerk or any vendor named in this package.
