# Roadmap

Ordered roughly by value. Each item should be finishable in one sitting, verified by `scripts/check.sh` and, for visual changes, `scripts/screenshot.sh`.

Research items list the studies to cite. Describe effects modestly, cite authors, year and journal, and keep any claim you aren't sure of out of the page (see CLAUDE.md).

## End state: a finished public, installable site
The project is done when every box below is ticked. An autopilot session that ticks the last one creates `autopilot/STOP` containing "End state reached" and stops; after that only the owner restarts work.
- [x] Public at https://slopgineer.github.io/lit-windows/, installable (manifest, icons) and fully usable offline (service worker), with self-hosted fonts and a link-preview image. (2026-12-23)
- [x] Every item in "Next" below is done. (The original research list, finished 2026-12-23. "Next" now holds only the work toward the remaining boxes below.)
- [x] At least 120 prompts for each daily practice, all universal, concrete and kind. (2026-12-23: kind 122, good 120, common 122; asserted by the tests.)
- [x] A Spanish version, chosen automatically from `navigator.language`, with a language switch. (2026-12-23)
- [x] Contributor docs: `CONTRIBUTING.md` (how to run checks, the honesty and inclusion rules, how to suggest a correction) and a GitHub issue template for "a claim looks wrong". (Note: the publish gate refuses autopilot commits that touch `.github/`, so the autopilot drafts the template in `docs/` and the owner moves it to `.github/ISSUE_TEMPLATE/`.) (2026-12-23: both written. **Owner action:** `git mv docs/ISSUE_TEMPLATE .github/ISSUE_TEMPLATE` and push it by hand, then update the link in CONTRIBUTING.md.)
- [x] A final review pass: every section checked at 360px and 1280px in light and dark, keyboard-only use end to end, nothing below 4.5:1 text contrast, and `scripts/check.sh` green. (2026-12-23: contrast, control names, tab order, focus ring and field borders are now asserted by the tests in both themes. Keyboard use was checked through the markup and tests, not by pressing keys in a real browser: worth one manual Tab-through by the owner.)
- [x] A "Citations to verify" list at the bottom of this file naming every study cited on the page, for the owner or a session with web access to check against the papers. (Autopilot sessions have no network, so they cannot verify citations themselves.)
- [ ] Every item below that was under "Later" on 2026-12-23 is done, in English and Spanish, with tests, and `scripts/check.sh` green. (Owner request, 2026-12-23.)

## Next (toward the End state)
The owner restarted work on 2026-12-23 and asked for everything that was under "Later". Every new piece of text needs its Spanish translation (through `ES` / `pick()`), and every feature needs interaction tests.
- [x] **Savour it** (done 2026-12-23: the GOOD prompts already covered savouring now, looking back and looking forward, so no prompts were added; a cited "Savour it" callout now sits under the good-things form): a GOOD prompt family about lingering on a good moment (share it, slow down, notice the details). Cite Bryant & Veroff, 2007 (Savoring: A New Model of Positive Experience) only as a general source. (Partly done: the 120-prompt GOOD batch already includes savouring prompts. Check what's missing, e.g. the general-source note, rather than adding near-duplicates.)
- [x] **We're more alike than we think** (done 2026-12-23: two "Guess, then see" cards after the `.fact` line, in words only, no figures, citing Mernyk et al. and Voelkel et al.): expand the misperception fact with a "guess, then see" card, but only with figures you are certain of. Otherwise describe findings qualitatively: Voelkel et al., 2024, Science (a megastudy that tested 25 short interventions; many reduced partisan animosity), Mernyk et al., 2022, PNAS (correcting exaggerated beliefs about the other side's support for political violence reduced people's own support). Don't build on the Lees & Cikara 2020 line until the owner has checked it (see "Citations to verify"); keep the new card's claims to Voelkel and Mernyk.
- [x] **Shared identity** (done 2026-12-23: the COMMON prompts already had shared-identity prompts, so a cited evidence entry, 'A bigger "we" helps', was added under "Understanding across divides"): COMMON prompts that recall identities people share across divides (neighbours, parents, fans of the same team, people from the same town). Gaertner & Dovidio, 2000, Reducing Intergroup Bias: The Common Ingroup Identity Model. (Partly done: the 122-prompt COMMON batch already includes shared-identity prompts. Check what's missing, e.g. the citation, rather than adding near-duplicates.)
- [x] Tap a day in the week view to see that day's prompts and notebook entries. (Done 2026-12-23: each day is a button opening a look-back panel; `scripts/screenshot.sh` takes a 5th argument of selectors to click, for screenshots of opened states.)
- [x] Gentle evening reminder text the person can copy into their own phone's reminders. (Done 2026-12-23: a closed "Set a gentle evening reminder" disclosure in Today, saying plainly that the page sends no notifications; read-only text with a link back, Spanish linking to `?lang=es`.)
- [x] Printable one-page version of "Talking across a divide" (as a section styled for print, since window.print is blocked in the sandbox). (Done 2026-12-23: "Keep it on paper" shows a paper-styled sheet; while it is open, a print stylesheet prints only the sheet; Print is guarded and a note offers the browser's own Print or a screenshot. The print layout itself was checked through the CSS rules and a test, not by printing.)
- [ ] Maybe offer the reflection prompt after a session stopped near the end, too (today it appears only when a full session finishes).

## Later
Nothing yet.

## Done
- [x] First version: daily three with village, three good things notebook, loving-kindness breathing guide, talking-across-a-divide guide, thank-you letter builder, evidence section, crisis note. (2026-12-22)
- [x] Reflection after the meditation: an optional "How do you feel?" line when a full session ends. It is stored as `days[date].feel = {text, t}` and shown, with delete, in the notebook. Practised-day counts now look only at the three tasks. (2026-12-22)
- [x] Visual check of the reflection form at 360px in light and dark: looks right. (2026-12-22)
- [x] Week view: seven little houses under the streak numbers, one window per practice, with screen-reader labels and today marked `aria-current`. (2026-12-22)
- [x] Show me another: swaps a daily prompt, remembered for the day as `days[date].alt = {taskId: n}`, without touching the done state. (2026-12-22)
- [x] Keep a copy / move device: Copy as text, Copy backup code, and Restore, which merges and validates only known fields and dates. Includes reflections. (2026-12-22)
- [x] Keyboard and screen-reader pass: section links under the title, focus kept on the swap button, an opt-in breath announcement for screen readers. On phones the orb now sits above the meditation text so it's visible while you breathe, and the circle list aligns in two columns. (2026-12-22)
- [x] Tooling: `scripts/screenshot.sh <width> <light|dark> [section-id]` so sessions can look at their changes. (2026-12-22)
- [x] Final review pass: removed the letter preview's live region (it re-read the whole letter on every keystroke), made the keyboard focus ring plum on light bands (the sunflower ring was about 1.6:1 on white), gave text fields a border with 3:1 contrast in both themes, and added tests for text contrast, control names, tab order, focus ring and field borders. (2026-12-23)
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
- [x] Citations to verify: all 22 cited studies plus the 988 number listed at the bottom of this file with the claim each supports. The Lees & Cikara attribution is flagged "check first". (2026-12-23)
- [x] Spanish, part 3, and switched on: meditation circles and phrases, conversation steps, phrase swaps, forgiveness steps, imagined-contact steps and the evidence (citations kept as published), all re-rendered by `setLang`. `ES_READY=true`: Spanish browsers get Spanish, and everyone sees an English / Español switch. (2026-12-23)
- [x] Spanish, part 2: all 364 daily prompts (`KIND_ES`, `GOOD_ES`, `COMMON_ES`) in the same order as English. `listOf` falls back to English if a list's length ever drifts. Tests check equal counts, no duplicates, and that every prompt is translated. (2026-12-23)
- [x] GOOD prompts to 120, including savouring prompts (slow down, linger on details, share it, take a mental photograph). (2026-12-23)
- [x] COMMON prompts to 122: curiosity and fairness across faith, generation, culture, ability and politics, with no side taken, plus shared-identity prompts (neighbours, fans, the same town, the same bus). The Later item "Shared identity" is covered by these prompts; it stays in Later only for a possible cited evidence entry. (2026-12-23)

- [x] Best possible self: a new "For you" section (after Repair, linked from the top) with a writing exercise, a 10-minute timer that counts by the clock (Pause, Resume, Reset, a gentle "time's up"), and Copy. Nothing written there is stored. Cited to King, 2001 and Meevissen, Peters & Alberts, 2011; English and Spanish; tests. (2026-12-23)
- [x] A kinder voice: a four-step, self-paced self-compassion break beside best possible self (name the hard moment, remember others feel it too, an optional comforting touch and a kind sentence), cited to Neff & Germer, 2013, with a link to the crisis note. The imagined-contact stepper is now a shared `stepper()` used by both. (2026-12-23)

## Citations to verify
Every study the page cites, with what the page says it found. Autopilot sessions have no network access, so none of these has been checked against the paper. Whoever does it (the owner, or a session with web access): tick each one when the citation (authors, year, journal) and the claim are confirmed, and fix or remove the claim if not. The Spanish text in `site/index.html` (`EVG_ES` and the `ES` table) says the same things and needs the same fix. Items marked **Check first** are the ones the autopilot is least sure of.

Kindness and giving (section "Why these practices")
- [ ] Curry et al., 2018, Journal of Experimental Social Psychology. Meta-analysis: doing acts of kindness has a small-to-medium positive effect on the doer's wellbeing.
- [ ] Dunn, Aknin & Norton, 2008, Science. People given a small sum to spend on someone else were happier by evening than those told to spend it on themselves; the amount didn't need to be large.
- [ ] Aknin et al., 2013, Journal of Personality and Social Psychology. Similar links between prosocial spending and wellbeing in many countries, rich and poor.
- [ ] Boothby & Bohns, 2021, Personality and Social Psychology Bulletin. Compliment-givers underestimated how good the compliment made the recipient feel and overestimated the awkwardness.
- [ ] Liu, Rim, Min & Min, 2023, Journal of Personality and Social Psychology. People who reached out with a short message or small gift underestimated how much it was appreciated, especially when it was a surprise.

Gratitude and noticing
- [ ] Seligman et al., 2005, American Psychologist. In one trial, writing three good things and why each night for a week raised happiness and lowered depressive symptoms "for months". (Check the follow-up length the paper reports.)
- [ ] Emmons & McCullough, 2003, Journal of Personality and Social Psychology. Related gratitude studies show similar, smaller gains.
- [ ] Kumar & Epley, 2018, Psychological Science. Gratitude-letter writers underestimated how surprised and pleased recipients would be, and overestimated the awkwardness. (Also the basis of the "Say thank you" intro: "consistently underestimate how much it means".)
- [ ] Sturm et al., 2022, Emotion. Eight weeks of weekly 15-minute awe walks in older adults: more joy and prosocial positive emotions (compassion, gratitude) than ordinary walks.

Connection
- [ ] Fredrickson et al., 2008, Journal of Personality and Social Psychology. Loving-kindness practice increased daily positive emotions over several weeks.
- [ ] Hutcherson, Seppala & Gross, 2008, Emotion. A few minutes of loving-kindness raised feelings of connection toward strangers.
- [ ] Epley & Schroeder, 2014, Journal of Experimental Psychology: General. Commuters asked to talk to a stranger had more pleasant journeys than those who sat alone, contrary to their predictions. (Also behind the KIND prompt "People usually enjoy it far more than they expect to.")
- [ ] Kardas, Kumar & Epley, 2022, Journal of Personality and Social Psychology. People expected deep conversations with strangers to be more awkward and less enjoyable than they were, and underestimated the partner's interest.

Understanding across divides
- [ ] Broockman & Kalla, 2016, Science; Kalla & Broockman, 2020, American Political Science Review. Short conversations built on non-judgmental listening and exchanging stories reduced prejudice, with effects measurable months later; arguments alone did not.
- [ ] **Check first.** Lees & Cikara, 2020, Nature Human Behaviour. Cited for: "Partisans overestimate how much the other side dislikes them. Correcting that mistaken belief reduced negative assumptions about the other side's motives." The autopilot's recollection is that this paper is about exaggerated beliefs about how the other side sees *your* side's motives, and that the "overestimate how much they dislike us" finding may belong to Moore-Berg, Ankori-Karlinsky, Hameiri & Bruneau, 2020, PNAS. Check both and fix the wording or the citation. The uncited `.fact` line in "Talking across a divide" ("tend to overestimate how much the other side dislikes them") rests on the same finding.
- [ ] Mernyk, Pink, Druckman & Willer, 2022, Proceedings of the National Academy of Sciences ("Guess, then see"). In US studies, people's guesses of the other party's support for political violence were far too high, and showing them the real answers lowered their own support for violence. (Check the author list and that "by a wide margin" is fair.)
- [ ] Voelkel et al., 2024, Science ("Guess, then see"). A megastudy of 25 short interventions with supporters of the two main US parties: many of them reduced partisan animosity, at least in the short term.
- [ ] Gaertner & Dovidio, 2000, Reducing Intergroup Bias: The Common Ingroup Identity Model (book). When people come to see another group's members as part of a larger shared group (same town, school, team), bias toward them tends to shrink.
- [ ] Pettigrew & Tropp, 2006, Journal of Personality and Social Psychology. Meta-analysis of more than 500 studies: intergroup contact typically reduces prejudice.

In the sections themselves
- [ ] Eyal, Steffel & Epley, 2018, Journal of Personality and Social Psychology ("Ask, don't guess"). Across many experiments, trying to imagine another's perspective rarely improved accuracy; asking them did.
- [ ] Crisp & Turner, 2009, American Psychologist; Miles & Crisp, 2014, Group Processes & Intergroup Relations ("Picture a good conversation"). Imagining a positive meeting with an outgroup member made attitudes a little warmer; meta-analysis found small but reliable effects.
- [ ] Lewicki, Polin & Lount, 2016, Negotiation and Conflict Management Research ("Repair"). Acknowledging responsibility mattered most in apologies, offering repair second, requesting forgiveness least.
- [ ] Wade, Hoyt, Kidwell & Worthington, 2014, Journal of Consulting and Clinical Psychology ("Repair"). Meta-analysis: structured forgiveness programmes helped people forgive more than no treatment.
- [ ] King, 2001, Personality and Social Psychology Bulletin ("For you", best possible self). People who wrote about their best possible future self for 20 minutes on four days in a row were in a better mood afterwards than people who wrote about a neutral topic. (Check the session length and count, and what the control group wrote about.)
- [ ] Meevissen, Peters & Alberts, 2011, Journal of Behavior Therapy and Experimental Psychiatry ("For you"). Imagining a best possible self for a few minutes a day over two weeks made people a little more optimistic.
- [ ] Neff & Germer, 2013, Journal of Clinical Psychology ("For you", a kinder voice). In a small randomised trial, the eight-week Mindful Self-Compassion programme raised self-compassion and wellbeing and lowered depression, anxiety and stress compared with a waiting list; the self-compassion break is one of its practices.
- [ ] Bryant & Veroff, 2007, Savoring: A New Model of Positive Experience (book; "Savour it" in the notebook section). Cited only as a general source: psychologists call lingering on good moments "savouring" and have described many ways people do it (slowing down, noticing details, sharing it, building a memory).
- [ ] Crisis note: 988 is the US Suicide & Crisis Lifeline number (call or text). Confirm it is still current.
