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

**Publishing.** With `AUTO_PUBLISH=1` in `config.sh` (the default), every tick and the end of every session runs [publish.sh](publish.sh). It pushes local `main` to GitHub, which redeploys the site, only when all of these pass:
1. fast-forward only (it never overwrites GitHub);
2. no new commit touches `autopilot/`, `CLAUDE.md` or `.github/` (the owner reviews and pushes those by hand);
3. every commit's author and committer is the repo's anonymous identity;
4. no added line contains a local home path, and nothing matches `autopilot/state/private-patterns`, a git-ignored, local-only list of the owner's personal identifiers;
5. `scripts/check.sh` passes on a clean checkout of exactly the commits being pushed.

A refusal is logged as `publish REFUSED` in `autopilot/logs/autopilot.log` and waits for a human. The session agent itself has no push permission.

| To… | Run |
|---|---|
| See what happened | `cat autopilot/logs/autopilot.log` · `git log` · `JOURNAL.md` |
| Pause / resume | `touch autopilot/STOP` / `rm autopilot/STOP` |
| Stop auto-publishing | set `AUTO_PUBLISH=0` in `autopilot/config.sh` |
| Publish now | `autopilot/publish.sh` |
| Test auth and permissions | `autopilot/run.sh --test` |
| Change pacing | edit `autopilot/config.sh` |
| Install / remove the cron job | `autopilot/install.sh` / `autopilot/uninstall.sh` |
| Undo a session's commit | `git revert <commit>` |
