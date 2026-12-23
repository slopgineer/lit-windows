# Autopilot settings. Edit freely; read by autopilot/run.sh on every tick.

# At most this many real sessions per calendar day.
MAX_SESSIONS_PER_DAY=4

# After a session finishes normally, wait this long before starting another.
# Claude usage limits reset on a rolling ~5-hour window, so 5 means about one session per window.
MIN_GAP_HOURS=5

# When a run reports a usage limit, try again after this many minutes.
LIMIT_RETRY_MINUTES=30

# Hard cap on one session's wall-clock time.
SESSION_TIMEOUT=90m

# Delete autopilot logs older than this many days.
LOG_RETENTION_DAYS=30
