# MicroSpend for Claude Code

`/microspend:check` scans your repository for code that likely drives your hosting bill. It can also look at the Vercel and
Supabase settings that often cause one, and check your real bill. It's free and needs no account.

`/microspend:cost` estimates what a change adds to your Vercel Pro or Supabase Pro bill each month, before it ships.
Describe the change after the command, or leave it out to use your uncommitted work. It comes with the MicroSpend plan.

Both run only when you type them.

## Install

You need Claude Code and Git. In Claude Code:

```text
/plugin marketplace add microspend/claude-code
/plugin install microspend@microspend
```

Then type `/microspend:check` in your project.

To update or remove it, type `/plugin`, open `microspend` on the Installed tab, and choose "Update now" or "Uninstall".
Uninstalling deletes the saved token here. Remove it on your account page too.
Automatic updates are off until you turn them on for the `microspend` marketplace, on the Marketplaces tab.

## Your token

Only the plan needs one. Make a token on your [MicroSpend account page](https://microspend.dev/account). Then type this in
Claude Code, paste the token where it asks, and start a new session:

```text
/plugin configure microspend@microspend
```

Claude Code hides the token as you paste it and keeps it in its own credential store. Treat it like a password: don't paste it
into a chat or save it in a repository. If it stops working, remove it on your account page, make a new one and run the
command again. To go back to the free checks, uninstall the package and install it again: that deletes the saved token.

**Updating from 1.0?** That version read the token from your Claude Code settings file. This one doesn't, so set it again with the
command above and take the old line out of the file.

## What is sent to MicroSpend

- The names of the cost patterns found, from a fixed list, and which vendors you use.
- If you choose to check a bill: the lines, the names and versions of known packages, and the answers you approve first. With the plan, the bill is saved to your
  account for 13 months, until you remove it, or for at most 90 days after the plan ends. Without the plan, we don't keep
  the bill.
- For a cost estimate: the usage figures you agree on, and which setting applies.
- Your token, if you set one, so MicroSpend knows which account is asking. Claude Code can connect to MicroSpend when it
  starts, in any project, and sends the token then too.

Your code is never sent to MicroSpend, and neither are the settings and costs that the settings check reads. If you also check a
bill, your build machine can be one of the answers you approve. Like any Claude Code session, what Claude reads goes to your model
provider. That includes an invoice if you point it to one, and those settings and costs.

## The settings check

It's optional, and it runs through your own Vercel CLI, if you have it and are signed in. Claude shows each command first and
changes nothing. Vercel's reply about a project can hold environment variables, so a small script in this package,
`skills/check/settings.mjs`, shows Claude only four build settings. Without the CLI, Claude asks you instead.

[Privacy](https://microspend.dev/privacy) · [Setup help](https://microspend.dev/setup) · MIT licence

MicroSpend is not affiliated with Anthropic, Vercel, Supabase, Clerk or any vendor named in this package.
