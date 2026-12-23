# Roadmap

Ordered roughly by value. Each item should be finishable in one sitting, verified by `scripts/check.sh` and, for visual changes, `scripts/screenshot.sh`.

Research items list the studies to cite. Describe effects modestly, cite authors, year and journal, and keep any claim you aren't sure of out of the page (see CLAUDE.md).

## End state: a finished public, installable site
The project is done when every box below is ticked. An autopilot session that ticks the last one creates `autopilot/STOP` containing "End state reached" and stops; after that only the owner restarts work.
- [x] Public at https://slopgineer.github.io/lit-windows/, installable (manifest, icons) and fully usable offline (service worker), with self-hosted fonts and a link-preview image. (2026-12-23)
- [ ] Every item in "Next" below is done.
- [ ] At least 120 prompts for each daily practice, all universal, concrete and kind.
- [ ] A Spanish version, chosen automatically from `navigator.language`, with a language switch.
- [ ] Contributor docs: `CONTRIBUTING.md` (how to run checks, the honesty and inclusion rules, how to suggest a correction) and a GitHub issue template for "a claim looks wrong".
- [ ] A final review pass: every section checked at 360px and 1280px in light and dark, keyboard-only use end to end, nothing below 4.5:1 text contrast, and `scripts/check.sh` green.
- [ ] A "Citations to verify" list at the bottom of this file naming every study cited on the page, for the owner or a session with web access to check against the papers. (Autopilot sessions have no network, so they cannot verify citations themselves.)

## Next
- [ ] **Go one question deeper**: add prompts that nudge past small talk ("Ask someone what they're looking forward to, and why") to KIND and COMMON, and an evidence entry: people underestimate how much others enjoy deeper conversations and how connected they'll feel. Kardas, Kumar & Epley, 2022, Journal of Personality and Social Psychology.
- [ ] **Ask, don't guess**: a short callout in "Talking across a divide": imagining someone's perspective rarely made people more accurate about what the other person thought; asking them did. Eyal, Steffel & Epley, 2018, Journal of Personality and Social Psychology. Add one swap row in the same spirit.
- [ ] **Compliments and reaching out land better than we expect**: two evidence entries plus matching KIND prompts. Boothby & Bohns, 2021, Personality and Social Psychology Bulletin (people underestimate how good their compliments make others feel). Liu, Rim, Min & Min, 2023, Journal of Personality and Social Psychology (people underestimate how much others appreciate being reached out to).
- [ ] **Give to someone else**: KIND prompts about spending a small amount on someone else, and an evidence entry. Dunn, Aknin & Norton, 2008, Science; Aknin et al., 2013, Journal of Personality and Social Psychology (similar results across many countries). Keep amounts tiny and optional; some people have no money to spare, so always offer a no-cost alternative.
- [ ] **Awe walk**: a GOOD prompt ("On a walk, look for one thing that's vast or surprising") and an evidence entry: weekly 15-minute awe walks raised prosocial positive emotions in older adults over eight weeks. Sturm et al., 2022, Emotion.
- [ ] **Repair: apologising and forgiving**: a new section after "Talking across a divide". Apology: a short builder whose most important part is taking responsibility (Lewicki, Polin & Lount, 2016, Negotiation and Conflict Management Research). Forgiveness: a few steps adapted from structured forgiveness programmes, with the note that forgiving doesn't mean excusing or reconciling. Wade, Hoyt, Kidwell & Worthington, 2014, Journal of Consulting and Clinical Psychology (meta-analysis: these programmes help people forgive more than no treatment does). Add interaction tests.
- [ ] **Picture a good conversation**: a 2-minute guided imagined-contact exercise (imagine a relaxed, positive conversation with a stranger from a group you rarely meet). Crisp & Turner, 2009, American Psychologist; Miles & Crisp, 2014, Group Processes & Intergroup Relations (meta-analysis, small reliable effects on attitudes).

## Later
- [ ] **Best possible self**: an optional writing exercise (imagine life a few years ahead where things went as well as they realistically could), with a gentle 10-minute timer. King, 2001, Personality and Social Psychology Bulletin; Meevissen, Peters & Alberts, 2011, Journal of Behavior Therapy and Experimental Psychiatry.
- [ ] **A kinder voice for yourself**: a short self-compassion break (notice it's hard, remember others feel this too, offer yourself a kind sentence). Neff & Germer, 2013, Journal of Clinical Psychology. Keep the crisis note nearby.
- [ ] **Savour it**: a GOOD prompt family about lingering on a good moment (share it, slow down, notice the details). Cite Bryant & Veroff, 2007 (Savoring: A New Model of Positive Experience) only as a general source.
- [ ] **We're more alike than we think**: expand the misperception fact with a "guess, then see" card, but only with figures you are certain of. Otherwise describe findings qualitatively: Voelkel et al., 2024, Science (a megastudy that tested 25 short interventions; many reduced partisan animosity), Mernyk et al., 2022, PNAS (correcting exaggerated beliefs about the other side's support for political violence reduced people's own support).
- [ ] **Shared identity**: COMMON prompts that recall identities people share across divides (neighbours, parents, fans of the same team, people from the same town). Gaertner & Dovidio, 2000, Reducing Intergroup Bias: The Common Ingroup Identity Model.
- [ ] Tap a day in the week view to see that day's prompts and notebook entries.
- [ ] More prompts, so a full year passes before any repeats (keep them universal, concrete and kind).
- [ ] Gentle evening reminder text the person can copy into their own phone's reminders.
- [ ] Translations (Spanish first), with a language switch that respects `navigator.language`.
- [ ] Printable one-page version of "Talking across a divide" (as a section styled for print, since window.print is blocked in the sandbox).
- [ ] Maybe offer the reflection prompt after a session stopped near the end, too (today it appears only when a full session finishes).
- [ ] Group the evidence list by section (Kindness, Gratitude, Connection, Understanding) once it passes about 12 entries.

## Done
- [x] First version: daily three with village, three good things notebook, loving-kindness breathing guide, talking-across-a-divide guide, thank-you letter builder, evidence section, crisis note. (2026-12-22)
- [x] Reflection after the meditation: an optional "How do you feel?" line when a full session ends. It is stored as `days[date].feel = {text, t}` and shown, with delete, in the notebook. Practised-day counts now look only at the three tasks. (2026-12-22)
- [x] Visual check of the reflection form at 360px in light and dark: looks right. (2026-12-22)
- [x] Week view: seven little houses under the streak numbers, one window per practice, with screen-reader labels and today marked `aria-current`. (2026-12-22)
- [x] Show me another: swaps a daily prompt, remembered for the day as `days[date].alt = {taskId: n}`, without touching the done state. (2026-12-22)
- [x] Keep a copy / move device: Copy as text, Copy backup code, and Restore, which merges and validates only known fields and dates. Includes reflections. (2026-12-22)
- [x] Keyboard and screen-reader pass: section links under the title, focus kept on the swap button, an opt-in breath announcement for screen readers. On phones the orb now sits above the meditation text so it's visible while you breathe, and the circle list aligns in two columns. (2026-12-22)
- [x] Tooling: `scripts/screenshot.sh <width> <light|dark> [section-id]` so sessions can look at their changes. (2026-12-22)
