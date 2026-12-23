#!/usr/bin/env bash
# Removes the autopilot from your crontab. Your project files are left as they are.
set -eu
( crontab -l 2>/dev/null | grep -v 'lit-windows-autopilot' || true ) | crontab -
echo "Autopilot removed from crontab."
