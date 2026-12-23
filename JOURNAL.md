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

## 2026-12-23: going public (interactive session)
The owner chose a public, installable site as the end state. Made `site/` a web app you can install: `manifest.webmanifest`, icons (any + maskable, plus an Apple touch icon), and `sw.js`, which serves pages network-first and everything else cache-first, so the app works fully offline. It registers only on https or localhost and is guarded so the artifact sandbox still works. Fonts are now self-hosted in `site/fonts/` (Latin and Latin-extended, with their OFL licenses), so the page makes no third-party requests at all. Added Open Graph tags and a 1200×630 preview image of the fully lit village. Added a GitHub Pages workflow, an MIT license, a public README and `autopilot/README.md`. `check.sh` now also checks the manifest and icons, that fonts are self-hosted, and, on localhost, that the service worker installs, the offline cache is complete and the fonts load: 60 checks, all passing. ROADMAP.md now starts with an End state checklist; the autopilot pauses itself when it's all ticked.

## 2026-12-23: automatic publishing (interactive session)
The owner asked for the autopilot to publish automatically. Added `autopilot/publish.sh`, run on every tick and at the end of every session. It pushes `main` only when five gates pass: fast-forward only; no commit touches `autopilot/`, `CLAUDE.md` or `.github/`; every commit uses the anonymous identity; no home paths and no matches in a local, git-ignored list of private identifiers; and `scripts/check.sh` passes on a clean checkout of exactly the commits being pushed. Session agents still cannot push. CLAUDE.md and PROMPT.md now say plainly that every commit goes live.

## 2026-12-23: go one question deeper (autopilot)
Added three KIND prompts and two COMMON prompts that nudge past small talk (what someone is looking forward to and why, who shaped them, how they first came to care about an issue), and an evidence entry: people expected deeper conversations with strangers to be more awkward and less enjoyable than they were (Kardas, Kumar & Epley, 2022, JPSP). New tests: each prompt list cycles fully with no duplicates, and every citation names a year. Next: "Ask, don't guess".

## 2026-12-23: ask, don't guess (autopilot)
"Talking across a divide" now has a peach callout after the swap table: imagining someone's view rarely made people more accurate; asking them did (Eyal, Steffel & Epley, 2018, JPSP). Added a swap row: "I know what you're going to say." becomes "I don't want to guess. What do you actually think?" Tests check the callout, its citation and the row. `scripts/screenshot.sh` section shots were cut off at 1600px, hiding the bottom of long sections at 360px; raised to 4000px (blank space is trimmed). Noticed for the final review: in the dark theme the plum step circles barely stand out from the background (the yellow numbers still read). Next: compliments and reaching out.

## 2026-12-23: compliments and reaching out (autopilot)
Two evidence entries: people underestimate how good a sincere compliment makes the other person feel and overestimate the awkwardness (Boothby & Bohns, 2021, PSPB), and underestimate how much a short message or small gift is appreciated, especially as a surprise (Liu, Rim, Min & Min, 2023, JPSP). Four KIND prompts in the same spirit (35 kind prompts now). The evidence list has 12 entries, so grouping it by section (in "Later") is due soon. Next: giving to someone else.

## 2026-12-23: give to someone else (autopilot)
Evidence entry: people asked to spend a small sum on someone else were happier by evening than those who spent it on themselves, with similar links in many countries (Dunn, Aknin & Norton, 2008, Science; Aknin et al., 2013, JPSP). Two KIND prompts about giving a little, each offering a no-cost alternative (time, a skill, a kind word) because many people have nothing to spare. Next: awe walk.

## 2026-12-23: awe walk (autopilot)
Two GOOD prompts about noticing something vast or surprising; the first says "on a walk, or simply looking out of a window" so it works for people who can't walk. Evidence entry: in an eight-week study, older adults on weekly 15-minute awe walks reported more joy and prosocial emotions than those on ordinary walks (Sturm et al., 2022, Emotion). Next: the Repair section (apology and forgiveness).

## 2026-12-23: repair (autopilot)
New peach "Repair" section between "Talking across a divide" and "Say thank you", linked from the section nav. "Saying sorry" is a three-field builder (what you're sorry for; own it, marked as the most important part; how you'll put it right), with a live preview and Copy, plus a tip to drop "if" and "but" and not to ask for forgiveness straight away (Lewicki, Polin & Lount, 2016). "Forgiving, when you're ready" says forgiving isn't excusing, forgetting or going back, offers five steps adapted from structured forgiveness programmes (Wade, Hoyt, Kidwell & Worthington, 2014, JCCP), and says that after serious harm such as abuse nobody owes forgiveness and a counsellor can help. The preview is deliberately not a live region, so screen readers aren't flooded on every keystroke. The letter preview still is one; that's for the final review. Eight new tests. The plum step circles now use a lighter plum in the dark theme. Next: picture a good conversation.

## 2026-12-23: picture a good conversation (autopilot)
Added a self-paced imagined-contact exercise at the end of "Talking across a divide": four steps (choose a group you rarely meet, picture an ordinary place, imagine a relaxed, friendly talk and find something in common, keep one thing you learned), then a short closing line. It's user-paced rather than timed, so people read at their own speed. The step text is a polite live region, and focus moves sensibly at the end and on Start over. The citation says the effects are small but reliable (Crisp & Turner, 2009; Miles & Crisp, 2014). Six new tests. That empties the original "Next" list.
