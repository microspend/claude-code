# MicroSpend for Claude Code

`/microspend:check` scans your repository for code that likely drives your hosting bill, and can check it against your
real Vercel or Supabase bill. It's free and needs no account.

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
After uninstalling, take the token out of the file below and remove it on your account page.
Automatic updates are off until you turn them on for the `microspend` marketplace, on the Marketplaces tab.

## Your token

Only the plan needs one. Open `~/.claude/settings.json` (on Windows, `%USERPROFILE%\.claude\settings.json`). Installing has
already put settings in this file. Keep them, and paste this line right after the first `{`:

```text
"env": { "MICROSPEND_TOKEN": "your token" },
```

If the file already has an `env` part, add only `"MICROSPEND_TOKEN": "your token",` inside it. Then make a token on your
[MicroSpend account page](https://microspend.dev/account), put it in place of `your token`, save the file and start a new
Claude Code session. Treat the token like a password: don't paste it into a chat or save it in a
repository. If it stops working, remove it there and make a new one.

## What is sent to MicroSpend

- The names of the cost patterns found, from a fixed list, and which vendors you use.
- If you choose to check a bill: the lines, the names and versions of known packages, and the answers you approve first. With the plan, the bill is saved to your
  account for 13 months, until you remove it, or for at most 90 days after the plan ends. Without the plan, we don't keep
  the bill.
- For a cost estimate: the usage figures you agree on, and which setting applies.
- Your token, if you set one, so MicroSpend knows which account is asking. Claude Code can connect to MicroSpend when it
  starts, in any project, and sends the token then too.

Your code is never sent to MicroSpend. Like any Claude Code session, what Claude reads goes to your model provider,
and that includes an invoice if you point it to one.

[Privacy](https://microspend.dev/privacy) · [Setup help](https://microspend.dev/setup) · MIT licence

MicroSpend is not affiliated with Anthropic, Vercel, Supabase, Clerk or any vendor named in this package.
