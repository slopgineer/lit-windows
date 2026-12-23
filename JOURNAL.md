# Journal

Newest at the bottom. Every session appends one short entry.

## 2026-12-22: first version
Built `site/index.html` (Lit windows): today's three practices (kind act, good things, step toward understanding) that light windows in a dusk village; three-good-things notebook in localStorage; 2.5-minute loving-kindness guide; five moves and phrase swaps for talking across a divide; thank-you letter builder with Copy; eight cited research findings and a crisis note. Added `scripts/check.sh` (static checks, headless Chromium render, interaction tests) and the autopilot.

Research claims were checked for wording: kept them modest and removed a study count I wasn't certain of. Next session: start at the top of ROADMAP.md.

## 2026-12-22: reflection after the meditation
When a full loving-kindness session ends, an optional one-line "How do you feel?" form now appears under the controls, with Save and Not now. Start and Stop hide it, and it is prefilled if today already has a reflection. The line is saved with the day as `days[date].feel = {text, t}`, so the existing `days` and `journal` fields keep their shape. The notebook lists reflections next to good-things entries, newest first, with the same two-tap delete. Practised days and the run now count only the three task flags, so a reflection alone doesn't inflate them. Deleting a notebook item now moves focus to the "Your notebook" heading instead of dropping it. Added 10 interaction tests; the test speeds up `setTimeout` so the 150 s session finishes quickly.

The headless screenshot command needed approval and was denied, so nobody has looked at the form at 360px or in the dark theme. It reuses existing styles. Next: the week view, and the visual check listed in the roadmap.

## 2026-12-22: roadmap sprint (interactive session)
Finished every "Next" item. Week view (seven houses, one window per practice, screen-reader labels). "Show me another" for each daily prompt, remembered as `days[date].alt`. Keep a copy / move device: copy as text or as a backup code, and Restore, which merges and accepts only known fields, valid dates and the right types. Accessibility: section links under the title, focus kept on swap buttons, and an opt-in breath announcement for screen readers. On phones the orb now sits above the meditation text, and the circle list is a two-column grid. Looked at the reflection form at 360px in light and dark: fine.

Added `scripts/screenshot.sh` and allowed the autopilot to run it, so sessions can see their changes. The autopilot now keeps working through the roadmap until its usage runs out, committing after each item. Check suite: 54 checks, all passing. Expanded the roadmap with research-backed practices (deeper conversations, perspective-getting, compliments, prosocial spending, awe walks, repair, imagined contact, best possible self, self-compassion, savouring, shared identity), each with the studies to cite.
