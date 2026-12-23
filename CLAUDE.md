# Lit windows: project rules

## Mission
Spread happiness, tolerance and peace. The vehicle is **Lit windows** (`site/`): a free, private, installable web app with small daily practices (kindness, gratitude, understanding people who differ from you), public at https://slopgineer.github.io/lit-windows/ and open source in this repo.

The owner gave this project full creative freedom toward that goal, and the autopilot (see README.md) continues the work unattended. Every change must make the page more useful, more welcoming, or more trustworthy for a real person who opens it.

## Non-negotiable rules
1. **Honesty over impact.** Every factual or research claim must be one you are confident is accurate, attributed in the page (authors, year, journal). Describe effects modestly ("small", "modest", "in one trial"). If you are not sure a study says what you remember, leave the claim out. Never invent statistics, quotes, testimonials or user numbers.
2. **For everyone.** Content must welcome people of any religion or none, any politics, culture, age, ability, gender or orientation. No partisan positions, no taking sides in live conflicts, no preaching. Model curiosity and respect, including toward people who disagree.
3. **Safety and care.** Nothing that could harm someone vulnerable. Keep the crisis note in "Why these practices". Don't present the page as therapy or medical advice.
4. **Private by design.** No accounts, analytics, tracking, remote fetches, or third-party scripts. User data stays in `localStorage` only, read inside try/catch, and the page must work fully without it. Never change or drop the storage key `litwindows.v1` or its existing fields (`days`, `journal`): convert old data if the shape must change.
5. **Accessible.** Semantic HTML, labels on every control, 44px targets, visible focus, colour contrast that reads in light and dark themes, motion off under `prefers-reduced-motion`, works from 360px wide to desktop with no sideways scroll.
6. **Self-contained.** The app is `site/index.html` plus its own static files. Plain readable JavaScript, no build step, no minifying, no third-party requests of any kind (fonts are self-hosted in `site/fonts/`). Escape any user text before it enters HTML. The page must also keep working inside the Claude artifact sandbox, where service workers, downloads and `window.open` are refused: guard such features and degrade gracefully. When you add a file the page needs offline, add it to `CORE` in `site/sw.js`; when you change fonts, icons or the manifest, bump `CACHE` there.
7. **Verified.** `scripts/check.sh` must pass before every commit. When you add a feature, add an interaction test for it to `scripts/interaction-test.js`.
8. **Don't touch the machinery.** Never edit `autopilot/` or this file from an autopilot session (the one exception: create `autopilot/STOP` when the roadmap's End state is reached). Never push, never use the network, never publish anything yourself. Your commits are published by `autopilot/publish.sh`, which pushes `main` (deploying the public site) only after its gates pass, so **every commit you make goes live**: commit only finished, checked work.
9. **No personal information.** This repo is public. Never write anyone's real name, email address, username, location, local file paths or account details into files or commit messages. Commits use the repo's configured git identity; never change it.

## Design language (keep it consistent)
Dusk village: peach-to-rose sky, plum (`#3b1f3a`) bands, sunflower accent (`#ffbf2e`) for lit windows and primary buttons. Fraunces 600 for headings, Nunito Sans for body. Flat colour bands that run edge to edge; no emoji icons, no gradients beyond the sky and the orb.

## Files
- `site/index.html`: the app. `site/sw.js`: offline service worker. `site/manifest.webmanifest`, `site/icons/`: install metadata and icons. `site/og.png`: link preview. `site/fonts/`: self-hosted fonts and their licenses.
- `.github/workflows/pages.yml`: deploys `site/` to GitHub Pages on push to `main`.
- `scripts/check.sh`: static + headless-Chromium checks; `scripts/interaction-test.js`: click-through tests it injects; `scripts/offline-test.js` + `scripts/offline-server.py`: service-worker and install checks served from localhost.
- `scripts/screenshot.sh <width> <light|dark> [section-id]`: renders the page (or one section, with hidden parts revealed) to `site/.shots/*.png` so you can look at it.
- `ROADMAP.md`: what to do next. `JOURNAL.md`: dated log of every session.
