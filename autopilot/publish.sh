#!/usr/bin/env bash
# Publishes finished autopilot work: pushes local main to GitHub, which deploys the public site,
# but only when every gate below passes. Run by autopilot/run.sh on each cron tick and after each session.
# Unattended sessions themselves cannot push; only this script does.
#
# Gates, in order (a refusal is logged to autopilot/logs/autopilot.log and needs a human):
#   1. fast-forward only: GitHub's main must be an ancestor of local main
#   2. no commit touches autopilot/, CLAUDE.md or .github/ (push those yourself)
#   3. every commit's author and committer is the repo's anonymous identity
#   4. no added line contains a local home path, and no commit matches autopilot/state/private-patterns
#      (a git-ignored, local-only list of personal identifiers, one per line, matched case-insensitively)
#   5. scripts/check.sh passes on a clean checkout of exactly the commits being pushed
set -u
DIR="$(cd "$(dirname "$0")/.." && pwd)"
AP="$DIR/autopilot"; STATE="$AP/state"; LOGS="$AP/logs"
mkdir -p "$STATE" "$LOGS"
export PATH="$HOME/.local/bin:/snap/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
export TZ=UTC
IDENTITY="Mr. Slop <slopgineer@users.noreply.github.com>"
note(){ echo "$(date '+%F %T') $*" >> "$LOGS/autopilot.log"; }

exec 8>"$STATE/publish.lock"
flock -n 8 || exit 0
cd "$DIR" || exit 1

timeout 60 git fetch -q origin main 2>/dev/null || { note "publish: could not reach GitHub; will retry"; exit 1; }
head=$(git rev-parse main); remote=$(git rev-parse origin/main)
[ "$head" = "$remote" ] && exit 0
# Don't re-run the gates every tick for a commit that was already refused.
[ "$(cat "$STATE/publish_refused" 2>/dev/null)" = "$head" ] && exit 0
refuse(){ note "publish REFUSED for ${head:0:7}: $1"; echo "$head" > "$STATE/publish_refused"; exit 1; }

git merge-base --is-ancestor "$remote" "$head" || refuse "GitHub's main has commits that local main lacks (fast-forward impossible)"

git diff --name-only "$remote" "$head" | grep -qE '^(autopilot/|CLAUDE\.md$|\.github/)' \
  && refuse "commits touch autopilot/, CLAUDE.md or .github/; review and push those by hand"

[ -n "$(git log --format="%an <%ae>|%cn <%ce>" "$remote..$head" | grep -vxF "$IDENTITY|$IDENTITY")" ] \
  && refuse "a commit has an unexpected author or committer"

git diff "$remote" "$head" | grep -E '^\+' | grep -q '/home/' && refuse "added lines contain a local home path"
if [ -s "$STATE/private-patterns" ] && git log -p "$remote..$head" | grep -qiF -f "$STATE/private-patterns"; then
  refuse "commits contain personal information (matched autopilot/state/private-patterns)"
fi

out="$LOGS/publish-$(date +%Y%m%d-%H%M%S).log"
WT="$DIR/.publish"
git worktree remove --force "$WT" 2>/dev/null; rm -rf "$WT"; git worktree prune
git worktree add -q --detach "$WT" "$head" >> "$out" 2>&1 || refuse "could not create a clean checkout (log: $out)"
( cd "$WT" && scripts/check.sh ) >> "$out" 2>&1; rc=$?
git worktree remove --force "$WT" 2>/dev/null; rm -rf "$WT"; git worktree prune
[ $rc -eq 0 ] || refuse "scripts/check.sh failed on the commits to publish (log: $out)"

if timeout 120 git push -q origin "$head:refs/heads/main" >> "$out" 2>&1; then
  note "published ${remote:0:7}..${head:0:7} to GitHub; the site redeploys if site/ changed (log: $out)"
else
  note "publish: push failed; will retry (log: $out)"; exit 1
fi
