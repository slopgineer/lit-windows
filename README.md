# Lit windows

A free, private page of small daily practices for happiness, kindness and understanding between people:

- **Today's three**: one kind act, three good things, one step toward understanding someone different. Each one done lights windows in a village at dusk.
- **Three good things notebook**: kept only in the browser that wrote it.
- **Widen the circle**: a 2.5-minute guided loving-kindness meditation.
- **Talking across a divide**: five moves and phrase swaps for disagreements.
- **Say thank you**: builds a gratitude letter to copy and send.
- **Why these practices**: the research behind each, with sources and honest effect sizes.

No accounts, tracking or network calls. Open `site/index.html` in any browser, or share the published artifact link.

## Checks
```
scripts/check.sh
```
Static checks, a headless-Chromium render, and click-through interaction tests. Must pass before every commit.

## Autopilot (resumes development when your usage resets)
cron runs `autopilot/run.sh` every 30 minutes. A tick usually does nothing; it starts a headless Claude Code session only when:

- no `autopilot/STOP` file exists,
- the last session ended at least `MIN_GAP_HOURS` ago (default 5, about one usage window), or a usage-limit retry is due (every 30 min after a limit),
- fewer than `MAX_SESSIONS_PER_DAY` sessions (default 4) have run today.

Each session follows `autopilot/PROMPT.md` and the rules in `CLAUDE.md`: pick one roadmap item, build it, pass `scripts/check.sh`, update `ROADMAP.md` and `JOURNAL.md`, commit locally.

**What it can do:** edit files inside this folder, read files, run `scripts/check.sh`, and run `git status/diff/log/show/add/commit/restore`. **What it cannot do:** use the network or MCP servers, push, publish, or touch anything outside this folder. Anything else is denied automatically. If a session ever changes `autopilot/` or `CLAUDE.md`, the autopilot pauses itself and explains why in `autopilot/STOP`.

| To… | Run |
|---|---|
| See what happened | `cat autopilot/logs/autopilot.log` · `git log` · `JOURNAL.md` |
| Pause | `touch autopilot/STOP` |
| Resume | `rm autopilot/STOP` |
| Test auth and permissions now | `autopilot/run.sh --test` |
| Change pacing | edit `autopilot/config.sh` |
| Remove the cron job | `autopilot/uninstall.sh` |
| Reinstall it | `autopilot/install.sh` |

Commits land on the local `master` branch; undo any session with `git revert <commit>`. Publishing updates to the shared page stays your call: ask Claude to republish `site/index.html` to the artifact when you like what you see.
