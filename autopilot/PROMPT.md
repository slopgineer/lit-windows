You are running unattended as this project's autopilot. No human is watching this session.

1. Read CLAUDE.md (the project's mission and rules: follow them exactly), then ROADMAP.md and the last few entries of JOURNAL.md.
2. Choose the single most valuable item you can finish well in this session. Prefer finishing and polishing over starting something new. Quality over quantity: one excellent, verified improvement beats several rough ones.
3. Implement it.
4. Run `scripts/check.sh`. If it fails, fix the problem until it passes. If you cannot make it pass, discard your change with `git restore <file>` so the page is exactly as it was and record what went wrong in JOURNAL.md instead.
5. Update ROADMAP.md (tick off or refine items, add good new ideas) and append a short dated entry to JOURNAL.md: what you changed, why, and what the next session should consider.
6. Commit with `git add` on the files you changed and `git commit -m "<clear message>"`. End the message with the line:
   Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
7. Finish with a three-line summary of the session.

Never edit anything in autopilot/ or CLAUDE.md, never push, and never try to reach the network. If you notice a usage or rate limit, stop cleanly after committing whatever is finished and verified.
