#!/usr/bin/env bash
# Screenshots site/index.html in headless Chromium so you can look at it with an image viewer (or Claude's Read tool).
#
#   scripts/screenshot.sh <width> <light|dark> [section-id] [en|es] [clicks]
#
#   width       viewport width in px, e.g. 360, 720, 1280
#   theme       light or dark (sets data-theme on <html>, as the artifact viewer does)
#   section-id  optional: show only the band (<header>/<section>/<footer>) with this id, with its
#               hidden elements revealed, e.g. "breathe" to see the reflection form
#               (pass "" for the whole page when you also want a language)
#   language    optional: opens the page with ?lang=en or ?lang=es
#
#   clicks      optional: CSS selectors separated by "|", clicked in order after load, to show an
#               opened state, e.g.
#               scripts/screenshot.sh 360 dark today en 'button[data-t=common]|#week li:last-child button'
#
# Output: site/.shots/<width>-<theme>[-<section>].png (git-ignored). Prints the path.
set -eu
cd "$(dirname "$0")/.."
W="${1:?width}"; THEME="${2:?light or dark}"; SEC="${3:-}"; LNG="${4:-}"; export SHOT_CLICK="${5:-}"
case "$LNG" in ''|en|es) ;; *) echo "language: en or es" >&2; exit 2;; esac
case "$W" in ''|*[!0-9]*) echo "width must be a number" >&2; exit 2;; esac
case "$THEME" in light|dark) ;; *) echo "theme must be light or dark" >&2; exit 2;; esac
case "$SEC" in *[!a-zA-Z0-9_-]*) echo "section id: letters, digits, - and _ only" >&2; exit 2;; esac
export PATH="/snap/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
CHROME="$(command -v chromium || command -v chromium-browser || command -v google-chrome)"
mkdir -p site/.shots
OUT="site/.shots/${W}-${THEME}${SEC:+-$SEC}${LNG:+-$LNG}.png"
TMP="site/.shot-tmp.html"
INJECT=""
if [ -n "$SEC" ]; then
  INJECT="<script>addEventListener('load',()=>{const s=document.getElementById('$SEC');if(!s)return;const band=s.closest('body>*');[...document.body.children].forEach(c=>{if(c!==band&&c.tagName!=='SCRIPT')c.style.display='none'});band.querySelectorAll('[hidden]').forEach(h=>h.hidden=false)})</script>"
fi
python3 - "$THEME" "$INJECT" > "$TMP" <<'EOF'
import sys, os, json
theme, inject = sys.argv[1], sys.argv[2]
clicks = [s for s in os.environ.get('SHOT_CLICK', '').split('|') if s.strip()]
if clicks:
    inject = ("<script>addEventListener('load',()=>{%s.forEach(s=>{const e=document.querySelector(s);if(e)e.click()})})</script>"
              % json.dumps(clicks).replace('</', '<\\/')) + inject
p = open('site/index.html').read()
p = p.replace('<html lang="en">', '<html lang="en" data-theme="%s">' % theme, 1)
p = p.replace('</body>', inject + '</body>', 1)
print(p)
EOF
H=$([ -n "$SEC" ] && echo 4000 || echo 9000)
timeout 120 "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --virtual-time-budget=4000 \
  --window-size="$W,$H" --screenshot="$PWD/$OUT" "file://$PWD/$TMP${LNG:+?lang=$LNG}" >/dev/null 2>&1 || true
rm -f "$TMP"
python3 - "$OUT" <<'EOF'
# Trim the empty space below the page so the image isn't mostly blank.
import sys
try:
    from PIL import Image
    im = Image.open(sys.argv[1]).convert('RGB'); w, h = im.size
    bg = im.getpixel((w - 1, h - 1)); y = h - 1
    while y > 0 and all(im.getpixel((x, y)) == bg for x in range(0, w, max(1, w // 40))): y -= 1
    im.crop((0, 0, w, min(h, y + 8))).save(sys.argv[1])
except Exception:
    pass
EOF
[ -s "$OUT" ] && echo "$OUT" || { echo "screenshot failed" >&2; exit 1; }
