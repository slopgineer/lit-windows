#!/usr/bin/env bash
# Adds the autopilot to your crontab (every 30 minutes). Safe to run twice.
set -eu
RUN="$(cd "$(dirname "$0")" && pwd)/run.sh"
LINE="*/30 * * * * $RUN >/dev/null 2>&1 # lit-windows-autopilot"
( crontab -l 2>/dev/null | grep -v 'lit-windows-autopilot' || true; echo "$LINE" ) | crontab -
echo "Installed: $LINE"
