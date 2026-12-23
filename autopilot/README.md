# Autopilot

Runs unattended Claude Code development sessions on the owner's machine, resuming shortly after the owner's usage limit resets.

cron runs `autopilot/run.sh` every 30 minutes. A tick usually does nothing; it starts a headless session only when:

- no `autopilot/STOP` file exists,
- no session is already running,
- a usage-limit retry is due (every 30 min after a limit), or the last session ended on its own at least `MIN_GAP_HOURS` ago (default 1),
- fewer than `MAX_SESSIONS_PER_DAY` sessions (default 12) have run today.

Each session follows [PROMPT.md](PROMPT.md) and the rules in [CLAUDE.md](../CLAUDE.md). It works through the roadmap item by item until its usage runs out (or after 5 hours): build the item, pass `scripts/check.sh`, check visuals with `scripts/screenshot.sh`, update `ROADMAP.md` and `JOURNAL.md`, and commit locally.

**What a session can do:** edit files inside the project folder, read files, run `scripts/check.sh` and `scripts/screenshot.sh`, and run `git status/diff/log/show/add/commit/restore`.
**What it cannot do:** use the network or MCP servers, push, publish, or touch anything outside the folder. Anything else is denied automatically. If a session ever changes `autopilot/` or `CLAUDE.md`, the autopilot pauses itself and writes the reason to `autopilot/STOP`.

Publishing is a human decision: commits stay local until the owner pushes `main`, and the push deploys the site.

| To… | Run |
|---|---|
| See what happened | `cat autopilot/logs/autopilot.log` · `git log` · `JOURNAL.md` |
| Pause / resume | `touch autopilot/STOP` / `rm autopilot/STOP` |
| Test auth and permissions | `autopilot/run.sh --test` |
| Change pacing | edit `autopilot/config.sh` |
| Install / remove the cron job | `autopilot/install.sh` / `autopilot/uninstall.sh` |
| Undo a session's commit | `git revert <commit>` |
