# Roadmap

Ordered roughly by value. Each item should be finishable in one sitting, verified by `scripts/check.sh` and, for visual changes, `scripts/screenshot.sh`.

Research items list the studies to cite. Describe effects modestly, cite authors, year and journal, and keep any claim you aren't sure of out of the page (see CLAUDE.md).

## End state: a finished public, installable site
The project is done when every box below is ticked. An autopilot session that ticks the last one creates `autopilot/STOP` containing "End state reached" and stops; after that only the owner restarts work.
- [x] Public at https://slopgineer.github.io/lit-windows/, installable (manifest, icons) and fully usable offline (service worker), with self-hosted fonts and a link-preview image. (2026-12-23)
- [x] Every item in "Next" below is done. (The original research list, finished 2026-12-23. "Next" now holds only the work toward the remaining boxes below.)
- [x] At least 120 prompts for each daily practice, all universal, concrete and kind. (2026-12-23: kind 122, good 120, common 122; asserted by the tests.)
- [ ] A Spanish version, chosen automatically from `navigator.language`, with a language switch.
- [x] Contributor docs: `CONTRIBUTING.md` (how to run checks, the honesty and inclusion rules, how to suggest a correction) and a GitHub issue template for "a claim looks wrong". (Note: the publish gate refuses autopilot commits that touch `.github/`, so the autopilot drafts the template in `docs/` and the owner moves it to `.github/ISSUE_TEMPLATE/`.) (2026-12-23: both written. **Owner action:** `git mv docs/ISSUE_TEMPLATE .github/ISSUE_TEMPLATE` and push it by hand, then update the link in CONTRIBUTING.md.)
- [ ] A final review pass: every section checked at 360px and 1280px in light and dark, keyboard-only use end to end, nothing below 4.5:1 text contrast, and `scripts/check.sh` green.
- [ ] A "Citations to verify" list at the bottom of this file naming every study cited on the page, for the owner or a session with web access to check against the papers. (Autopilot sessions have no network, so they cannot verify citations themselves.)

## Next (toward the End state)
- [ ] **Spanish, part 2: the daily prompts** (all three lists, same order and length as English so a day's prompt matches across languages). Add `KIND_ES`, `GOOD_ES`, `COMMON_ES` and pick by `lang` in `textOf`, falling back to English if a list's length doesn't match. Test that the lengths match.
- [ ] **Spanish, part 3: section content, then switch it on.** Translate CIRCLES, STEPS, SWAP, FSTEPS, IMAGINE and EVG (group titles, headings, findings; citations stay as published), re-rendered by `setLang`. Then set `ES_READY=true` (auto-detect from `navigator.language` plus the visible switch), update the test that expects the switch hidden, and tick the End state box.
- [ ] **Citations to verify**: a list at the bottom of this file naming every study cited on the page, with what the page claims it found.
- [ ] **Final review pass**: every section at 360px and 1280px in light and dark, keyboard-only end to end, text contrast at least 4.5:1 (check the soft greys on peach), the letter preview's noisy live region, `scripts/check.sh` green.

## Later
- [ ] **Best possible self**: an optional writing exercise (imagine life a few years ahead where things went as well as they realistically could), with a gentle 10-minute timer. King, 2001, Personality and Social Psychology Bulletin; Meevissen, Peters & Alberts, 2011, Journal of Behavior Therapy and Experimental Psychiatry.
- [ ] **A kinder voice for yourself**: a short self-compassion break (notice it's hard, remember others feel this too, offer yourself a kind sentence). Neff & Germer, 2013, Journal of Clinical Psychology. Keep the crisis note nearby.
- [ ] **Savour it**: a GOOD prompt family about lingering on a good moment (share it, slow down, notice the details). Cite Bryant & Veroff, 2007 (Savoring: A New Model of Positive Experience) only as a general source.
- [ ] **We're more alike than we think**: expand the misperception fact with a "guess, then see" card, but only with figures you are certain of. Otherwise describe findings qualitatively: Voelkel et al., 2024, Science (a megastudy that tested 25 short interventions; many reduced partisan animosity), Mernyk et al., 2022, PNAS (correcting exaggerated beliefs about the other side's support for political violence reduced people's own support).
- [ ] **Shared identity**: COMMON prompts that recall identities people share across divides (neighbours, parents, fans of the same team, people from the same town). Gaertner & Dovidio, 2000, Reducing Intergroup Bias: The Common Ingroup Identity Model.
- [ ] Tap a day in the week view to see that day's prompts and notebook entries.
- [ ] Gentle evening reminder text the person can copy into their own phone's reminders.
- [ ] Printable one-page version of "Talking across a divide" (as a section styled for print, since window.print is blocked in the sandbox).
- [ ] Maybe offer the reflection prompt after a session stopped near the end, too (today it appears only when a full session finishes).

## Done
- [x] First version: daily three with village, three good things notebook, loving-kindness breathing guide, talking-across-a-divide guide, thank-you letter builder, evidence section, crisis note. (2026-12-22)
- [x] Reflection after the meditation: an optional "How do you feel?" line when a full session ends. It is stored as `days[date].feel = {text, t}` and shown, with delete, in the notebook. Practised-day counts now look only at the three tasks. (2026-12-22)
- [x] Visual check of the reflection form at 360px in light and dark: looks right. (2026-12-22)
- [x] Week view: seven little houses under the streak numbers, one window per practice, with screen-reader labels and today marked `aria-current`. (2026-12-22)
- [x] Show me another: swaps a daily prompt, remembered for the day as `days[date].alt = {taskId: n}`, without touching the done state. (2026-12-22)
- [x] Keep a copy / move device: Copy as text, Copy backup code, and Restore, which merges and validates only known fields and dates. Includes reflections. (2026-12-22)
- [x] Keyboard and screen-reader pass: section links under the title, focus kept on the swap button, an opt-in breath announcement for screen readers. On phones the orb now sits above the meditation text so it's visible while you breathe, and the circle list aligns in two columns. (2026-12-22)
- [x] Tooling: `scripts/screenshot.sh <width> <light|dark> [section-id]` so sessions can look at their changes. (2026-12-22)
- [x] Go one question deeper: three KIND and two COMMON prompts that move past small talk, and an evidence entry for Kardas, Kumar & Epley, 2022. Tests now check every prompt list cycles with no duplicates and every citation names a year. (2026-12-23)
- [x] Ask, don't guess: a cited callout in "Talking across a divide" (Eyal, Steffel & Epley, 2018) and a sixth swap row. Section screenshots are now tall enough to show whole sections at 360px. (2026-12-23)
- [x] Compliments and reaching out: two evidence entries (Boothby & Bohns, 2021; Liu, Rim, Min & Min, 2023) and four KIND prompts. (2026-12-23)
- [x] Give to someone else: an evidence entry (Dunn, Aknin & Norton, 2008; Aknin et al., 2013) and two KIND prompts, each with a no-cost alternative. (2026-12-23)
- [x] Awe walk: two GOOD prompts (one works from a window, for people who can't walk) and an evidence entry (Sturm et al., 2022, Emotion). (2026-12-23)
- [x] Repair: a new section after "Talking across a divide" with an apology builder (taking responsibility marked as the most important part; Lewicki, Polin & Lount, 2016) and five forgiveness steps (Wade, Hoyt, Kidwell & Worthington, 2014), saying that forgiving isn't excusing or reconciling and is never owed. Step circles stand out more in the dark theme. (2026-12-23)
- [x] Picture a good conversation: a self-paced, four-step imagined-contact exercise at the end of "Talking across a divide" (Crisp & Turner, 2009; Miles & Crisp, 2014), with Next / Finish / Start over and managed focus. (2026-12-23)
- [x] Evidence grouped under four theme headings (Kindness and giving; Gratitude and noticing; Connection; Understanding across divides), with journal names for the three citations that lacked one. A test checks that every cited study names its journal. (2026-12-23)
- [x] Contributor docs: `CONTRIBUTING.md` (how to report a wrong claim, the rules, running checks, pull requests) and a "claim looks wrong" issue template in `docs/ISSUE_TEMPLATE/` for the owner to move. README lists Repair and the new conversation tools. (2026-12-23)
- [x] KIND prompts to 122, checked by hand against the existing ones for near-duplicates. Tests assert a minimum count per list (kind 120; raise good and common as they grow), no duplicates, and complete sentences under 200 characters. (2026-12-23)
- [x] Spanish, part 1: language machinery and all interface text. English stays in the HTML (tagged `data-i18n`, `data-i18n-ph`, `data-i18n-aria`) and in `EN` for script strings; `ES` holds Spanish, falling back to English per key. `setLang` re-renders in place and keeps typed text; the choice is saved as an optional `lang` field (not in backup codes). Dates use the chosen locale. Behind `ES_READY=false`: Spanish only via `?lang=es` until parts 2 and 3 land. `scripts/screenshot.sh` takes an optional `en|es` 4th argument. Tests check every tagged string has a Spanish version and that switching back restores English exactly. (2026-12-23)
- [x] GOOD prompts to 120, including savouring prompts (slow down, linger on details, share it, take a mental photograph). (2026-12-23)
- [x] COMMON prompts to 122: curiosity and fairness across faith, generation, culture, ability and politics, with no side taken, plus shared-identity prompts (neighbours, fans, the same town, the same bus). The Later item "Shared identity" is covered by these prompts; it stays in Later only for a possible cited evidence entry. (2026-12-23)
