# Contributing to Lit windows

Thank you for wanting to help. Lit windows is a small, free web app with daily practices for kindness, gratitude and understanding between people. It's meant to be useful, welcoming and trustworthy for anyone who opens it. Every contribution is judged on whether it moves the page toward those three things.

## The quickest way to help: tell us something is wrong
If a claim on the page looks wrong, overstated or badly cited, please open an issue. Use the "A claim looks wrong" template if it's offered, or copy the questions from [docs/ISSUE_TEMPLATE/claim-looks-wrong.md](docs/ISSUE_TEMPLATE/claim-looks-wrong.md). Useful details:

- the exact sentence on the page, and which section it's in;
- what you think is wrong with it (the effect is smaller, the study found something else, the year or journal is off);
- a link to, or the full reference for, the paper.

You don't need to be a researcher. "I read this paper and it doesn't seem to say that" is a perfectly good report. Accuracy matters more to this project than anything else, and corrections are welcome.

Issues are also welcome for prompts that don't fit everyone, accessibility problems, and things that are confusing or broken.

## The rules every change follows
These come from [CLAUDE.md](CLAUDE.md), which is the full and binding version.

**Honesty over impact.** Every research claim names its authors, year and journal, and describes effects modestly ("small", "in one trial"). If you aren't sure a study says what you remember, leave the claim out. No invented statistics, quotes, testimonials or user numbers.

**For everyone.** Content must welcome people of any religion or none, any politics, culture, age, ability, gender or orientation. No partisan positions, no taking sides in live conflicts, no preaching. Daily prompts should be universal, concrete and kind: don't assume the reader has money to spare, a job, a family, a faith, a particular body, or lives in a particular place. If a prompt costs money, offer a free alternative.

**Safety and care.** Nothing that could harm someone vulnerable. The page is not therapy or medical advice, and the crisis note in "Why these practices" stays.

**Private by design.** No accounts, analytics, tracking, cookies, remote requests or third-party scripts. User data lives only in `localStorage` under the key `litwindows.v1`. Never rename that key or change the shape of its existing fields (`days`, `journal`); convert old data if you must.

**Accessible.** Semantic HTML, a label on every control, touch targets at least 44px, visible focus, readable contrast in light and dark themes, no motion under `prefers-reduced-motion`, and no sideways scrolling from 360px wide up.

**Self-contained.** Plain, readable HTML, CSS and JavaScript in `site/`, with no build step and no minifying. Escape any user text before it goes into HTML. If you add a file the page needs offline, add it to `CORE` in `site/sw.js`.

## Running it and checking your change
You need Python 3 and Chromium.

```
cd site && python3 -m http.server 8000      # open http://localhost:8000
scripts/check.sh                            # must print PASS before every commit
scripts/screenshot.sh 360 light repair      # look at one section; output goes to site/.shots/
scripts/screenshot.sh 1280 dark             # or the whole page
```

`check.sh` runs static checks, renders the page in headless Chromium, clicks through it with the tests in `scripts/interaction-test.js`, and checks that the offline service worker installs. When you add behaviour, add a test for it there. For visual changes, look at the page at 360px and 1280px in both themes.

## Pull requests
Keep each pull request to one idea, and say what you changed and why. For new research content, include the full reference for every study you cite and the sentence from the paper (or its abstract) that supports the claim. Please don't include personal information about anyone in files or commit messages; this repository is public.

## How the project is run
Much of the work is done by Claude Code sessions that follow CLAUDE.md, take tasks from [ROADMAP.md](ROADMAP.md) and log them in [JOURNAL.md](JOURNAL.md). A human owner sets the direction and reviews anything that touches the publishing machinery. Human contributions get the same checks and the same care.
