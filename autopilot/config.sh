# Autopilot settings. Edit freely; read by autopilot/run.sh on every tick.
#
# Each session works through the roadmap until it ends on its own or hits your usage limit.
# After a usage limit, the next tick retries every LIMIT_RETRY_MINUTES, so work resumes soon after your usage resets.

# At most this many sessions per calendar day.
MAX_SESSIONS_PER_DAY=12

# After a session ends on its own (not from a limit), wait this long before starting another.
MIN_GAP_HOURS=1

# When a run reports a usage limit, try again after this many minutes.
LIMIT_RETRY_MINUTES=30

# Hard cap on one session's wall-clock time.
SESSION_TIMEOUT=5h

# Delete autopilot logs older than this many days.
LOG_RETENTION_DAYS=30

# Push finished, checked commits to GitHub automatically (which redeploys the public site).
# See autopilot/publish.sh for the gates every push must pass. Set to 0 to publish by hand.
AUTO_PUBLISH=1
