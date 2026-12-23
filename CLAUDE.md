# Lit windows: project rules

## Mission
Spread happiness, tolerance and peace. The vehicle is **Lit windows** (`site/index.html`): a free, private, offline page with small daily practices (kindness, gratitude, understanding people who differ from you) that anyone can open and share.

The owner gave this project full creative freedom toward that goal, and the autopilot (see README.md) continues the work unattended. Every change must make the page more useful, more welcoming, or more trustworthy for a real person who opens it.

## Non-negotiable rules
1. **Honesty over impact.** Every factual or research claim must be one you are confident is accurate, attributed in the page (authors, year, journal). Describe effects modestly ("small", "modest", "in one trial"). If you are not sure a study says what you remember, leave the claim out. Never invent statistics, quotes, testimonials or user numbers.
2. **For everyone.** Content must welcome people of any religion or none, any politics, culture, age, ability, gender or orientation. No partisan positions, no taking sides in live conflicts, no preaching. Model curiosity and respect, including toward people who disagree.
3. **Safety and care.** Nothing that could harm someone vulnerable. Keep the crisis note in "Why these practices". Don't present the page as therapy or medical advice.
4. **Private by design.** No accounts, analytics, tracking, remote fetches, or third-party scripts. User data stays in `localStorage` only, read inside try/catch, and the page must work fully without it. Never change or drop the storage key `litwindows.v1` or its existing fields (`days`, `journal`): convert old data if the shape must change.
5. **Accessible.** Semantic HTML, labels on every control, 44px targets, visible focus, colour contrast that reads in light and dark themes, motion off under `prefers-reduced-motion`, works from 360px wide to desktop with no sideways scroll.
6. **Self-contained.** One HTML file, plain readable JavaScript (no build step, no minifying), fonts from Google Fonts only. Escape any user text before it enters HTML.
7. **Verified.** `scripts/check.sh` must pass before every commit. When you add a feature, add an interaction test for it to `scripts/interaction-test.js`.
8. **Don't touch the machinery.** Never edit `autopilot/` or this file from an autopilot session. Never push, never use the network, never publish anything: sharing is the owner's decision.

## Design language (keep it consistent)
Dusk village: peach-to-rose sky, plum (`#3b1f3a`) bands, sunflower accent (`#ffbf2e`) for lit windows and primary buttons. Fraunces 600 for headings, Nunito Sans for body. Flat colour bands that run edge to edge; no emoji icons, no gradients beyond the sky and the orb.

## Files
- `site/index.html`: the whole app.
- `scripts/check.sh`: static + headless-Chromium checks; `scripts/interaction-test.js`: click-through tests it injects.
- `scripts/screenshot.sh <width> <light|dark> [section-id]`: renders the page (or one section, with hidden parts revealed) to `site/.shots/*.png` so you can look at it.
- `ROADMAP.md`: what to do next. `JOURNAL.md`: dated log of every session.
