#!/usr/bin/env bash
# Verifies site/index.html: required tags are present and every script ran in a real browser.
# Usage: scripts/check.sh   (exit 0 = pass)
set -u
cd "$(dirname "$0")/.." || exit 1
PAGE="site/index.html"
fail=0
ok(){ echo "  ok   $1"; }
bad(){ echo "  FAIL $1"; fail=1; }

echo "Static checks"
head -c 15 "$PAGE" | grep -q '<!DOCTYPE html' && ok "doctype" || bad "missing <!DOCTYPE html>"
grep -q '<title>[^<]\+</title>' "$PAGE" && ok "title" || bad "missing <title>"
grep -q 'name="claude:search"' "$PAGE" && ok "claude:search meta" || bad "missing claude:search meta"
grep -q 'width=device-width' "$PAGE" && ok "viewport meta" || bad "missing viewport meta"
grep -qE 'src="https?://' "$PAGE" && grep -oE 'src="https?://[^"]+' "$PAGE" | grep -vqE 'cdnjs.cloudflare.com|cdn.jsdelivr.net|unpkg.com' \
  && bad "script loaded from a host the artifact sandbox blocks" || ok "no blocked script hosts"
grep -qiE '(google-analytics|gtag\(|fbq\(|fetch\(.https?:)' "$PAGE" && bad "tracking or remote fetch found (the page promises none)" || ok "no tracking / remote fetch"

echo "Browser checks (headless Chromium)"
CHROME="$(command -v chromium || command -v chromium-browser || command -v google-chrome || true)"
if [ -z "$CHROME" ]; then
  bad "no Chromium found; cannot run browser checks"
else
  DOM="$(timeout 120 "$CHROME" --headless --disable-gpu --no-sandbox --virtual-time-budget=4000 \
          --dump-dom "file://$PWD/$PAGE" 2>/dev/null | cat)"
  # Strip <script> bodies so we only count rendered elements, not template strings.
  BODY="$(printf '%s' "$DOM" | python3 -c 'import re,sys; print(re.sub(r"(?s)<script.*?</script>","",sys.stdin.read()))')"
  cnt(){ printf '%s' "$BODY" | grep -o "$1" | wc -l; }
  [ "$(cnt 'data-t="')" -eq 3 ] && ok "3 daily tasks rendered" || bad "daily tasks not rendered (script error?)"
  [ "$(cnt 'class="win')" -ge 12 ] && ok "village windows rendered ($(cnt 'class="win'))" || bad "village not rendered"
  [ "$(cnt '<cite>')" -ge 5 ] && ok "evidence list rendered ($(cnt '<cite>'))" || bad "evidence list not rendered"
  printf '%s' "$BODY" | grep -q 'id="preview"[^>]*>Dear ' && ok "letter preview rendered" || bad "letter preview empty"
  printf '%s' "$BODY" | grep -q 'Today: [0-3] of 3 done' && ok "status line rendered" || bad "status line missing"

  echo "Interaction checks"
  TMP="site/.check-tmp.html"   # inside the project: snap Chromium cannot read /tmp
  python3 -c 'import sys; p,t=open(sys.argv[1]).read(),open(sys.argv[2]).read(); print(p.replace("</body>","<script>"+t+"</script></body>"))' "$PAGE" scripts/interaction-test.js > "$TMP"
  OUT="$(timeout 120 "$CHROME" --headless --disable-gpu --no-sandbox --virtual-time-budget=4000 \
          --dump-dom "file://$PWD/$TMP" 2>/dev/null | cat | python3 -c 'import re,sys,html; m=re.search(r"(?s)<pre id=\"__t\">(.*?)</pre>",sys.stdin.read()); print(html.unescape(m.group(1)) if m else "FAIL test harness did not run")')"
  rm -f "$TMP"
  printf '%s\n' "$OUT" | sed 's/^/  /'
  printf '%s' "$OUT" | grep -q FAIL && fail=1
fi

[ $fail -eq 0 ] && echo "PASS" || echo "CHECKS FAILED"
exit $fail
