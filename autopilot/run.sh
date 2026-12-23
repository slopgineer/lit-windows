#!/usr/bin/env bash
# Autopilot tick. cron runs this every 30 minutes; it starts a headless Claude Code session
# only when one is due, so development resumes shortly after your usage limit resets.
#
#   Pause:      touch autopilot/STOP        Resume:  rm autopilot/STOP
#   Uninstall:  autopilot/uninstall.sh
#   Test now:   autopilot/run.sh --test     (tiny prompt, checks auth and limits, changes nothing)
#   Publishing: each tick (and each session's end) runs autopilot/publish.sh, which pushes finished,
#               checked commits to GitHub when AUTO_PUBLISH=1 in config.sh.
set -u
DIR="$(cd "$(dirname "$0")/.." && pwd)"
AP="$DIR/autopilot"; STATE="$AP/state"; LOGS="$AP/logs"
mkdir -p "$STATE" "$LOGS"
export PATH="$HOME/.local/bin:/snap/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
export TZ=UTC   # commit timestamps in UTC, so the public history does not reveal a time zone
# shellcheck source=/dev/null
. "$AP/config.sh"
TEST=0; [ "${1:-}" = "--test" ] && TEST=1

note(){ echo "$(date '+%F %T') $*" >> "$LOGS/autopilot.log"; }

# Publish finished work first (it has its own lock, so it also runs while a session is working).
[ $TEST -eq 0 ] && [ "${AUTO_PUBLISH:-0}" = 1 ] && "$AP/publish.sh"

[ -e "$AP/STOP" ] && [ $TEST -eq 0 ] && exit 0

# Only one tick at a time.
exec 9>"$STATE/lock"
flock -n 9 || exit 0

now=$(date +%s)
if [ $TEST -eq 0 ]; then
  next=$(cat "$STATE/next_try" 2>/dev/null); next=${next:-0}
  [ "$now" -lt "$next" ] && exit 0
  today=$(date +%F)
  count=$(grep -c "^$today " "$STATE/sessions" 2>/dev/null); count=${count:-0}
  if [ "$count" -ge "$MAX_SESSIONS_PER_DAY" ]; then exit 0; fi
fi

find_claude(){
  command -v claude && return
  ls -1d "$HOME"/.vscode*/extensions/anthropic.claude-code-*/resources/native-binary/claude 2>/dev/null | sort -V | tail -1
}
CLAUDE="$(find_claude)"
if [ -z "$CLAUDE" ] || [ ! -x "$CLAUDE" ]; then
  note "ERROR: Claude Code CLI not found; retrying in 6h"
  echo $((now + 21600)) > "$STATE/next_try"; exit 1
fi

cd "$DIR" || exit 1
find "$LOGS" -name '*.log' ! -name autopilot.log -mtime +"$LOG_RETENTION_DAYS" -delete 2>/dev/null

# Tools the unattended session may use. acceptEdits allows file edits inside this folder only;
# --permission-prompts none denies anything else that would normally ask you.
ALLOW=(Read Glob Grep "Bash(scripts/check.sh)" "Bash(scripts/screenshot.sh:*)" "Bash(git status:*)" "Bash(git diff:*)" "Bash(git log:*)"
       "Bash(git show:*)" "Bash(git add:*)" "Bash(git commit:*)" "Bash(git restore:*)")
DENY=(WebFetch WebSearch Agent "Bash(git push:*)" "Bash(git reset:*)" "Bash(git config:*)")

before=$(git rev-parse --verify -q HEAD 2>/dev/null)
out="$LOGS/$(date +%Y%m%d-%H%M%S)$([ $TEST -eq 1 ] && echo -test).log"
if [ $TEST -eq 1 ]; then
  echo "Run the shell command: git status --short. Then reply with exactly: autopilot ok" | timeout 5m "$CLAUDE" -p --strict-mcp-config \
    --permission-mode acceptEdits --permission-prompts none \
    --allowedTools "${ALLOW[@]}" --disallowedTools "${DENY[@]}" > "$out" 2>&1
else
  note "starting session (claude: $CLAUDE)"
  timeout "$SESSION_TIMEOUT" "$CLAUDE" -p --strict-mcp-config \
    --permission-mode acceptEdits --permission-prompts none \
    --allowedTools "${ALLOW[@]}" --disallowedTools "${DENY[@]}" < "$AP/PROMPT.md" > "$out" 2>&1
fi
rc=$?
now=$(date +%s)

# Safety net: the session must never change the autopilot or the project rules.
if [ -n "$before" ] && { ! git diff --quiet "$before" -- autopilot CLAUDE.md || ! git diff --quiet -- autopilot CLAUDE.md; }; then
  echo "Autopilot paused: a session changed autopilot/ or CLAUDE.md. Review with: git diff $before -- autopilot CLAUDE.md" > "$AP/STOP"
  note "PAUSED: protected files changed (see autopilot/STOP)"
fi

if grep -qiE "usage limit|limit reached|hit your limit|out of (extra )?usage|rate.?limit|resets? (at|in) " "$out"; then
  note "usage limit reported; retrying in ${LIMIT_RETRY_MINUTES}m (rc=$rc, log: $out)"
  [ $TEST -eq 0 ] && echo $((now + LIMIT_RETRY_MINUTES * 60)) > "$STATE/next_try"
elif [ $rc -eq 0 ] || [ $rc -eq 124 ]; then
  note "session finished$([ $rc -eq 124 ] && echo " (time limit)") (log: $out)"
  if [ $TEST -eq 0 ]; then
    echo "$(date +%F) $(date +%T) $out" >> "$STATE/sessions"
    echo $((now + MIN_GAP_HOURS * 3600)) > "$STATE/next_try"
    echo 0 > "$STATE/failures"
  fi
else
  f=$(cat "$STATE/failures" 2>/dev/null); f=$(( ${f:-0} + 1 ))
  wait_min=$(( 30 * (1 << (f > 4 ? 4 : f - 1)) ))   # 30, 60, 120, 240, 480 minutes
  note "session failed (rc=$rc, failure #$f); retrying in ${wait_min}m (log: $out)"
  if [ $TEST -eq 0 ]; then
    echo "$f" > "$STATE/failures"
    echo $((now + wait_min * 60)) > "$STATE/next_try"
  fi
fi
[ $TEST -eq 0 ] && [ "${AUTO_PUBLISH:-0}" = 1 ] && "$AP/publish.sh"
[ $TEST -eq 1 ] && cat "$out"
exit 0
