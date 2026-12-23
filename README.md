# Lit windows

**Three small things a day: one kind act, three good things, and one step toward understanding someone different.** Each one you finish lights a window in a little village at dusk.

**Open it:** https://slopgineer.github.io/lit-windows/

It's free and private, and it works offline, in English and Spanish (chosen from your browser's language, with a switch at the top; add `?lang=es` to a link to share the Spanish version). You can install it on your phone or computer from your browser's menu ("Add to Home Screen" or "Install").

![A village of small houses on a hill at dusk, every window lit](site/og.png)

## What's inside
- **Today's three**: a new kind act, good-things prompt and understanding prompt each day, with "Show me another" if one doesn't fit. A week view shows the last seven days as little houses; tap one to look back at that day's prompts and notebook entries.
- **Three good things notebook**: write down what went well and why.
- **Widen the circle**: a 2.5-minute guided loving-kindness meditation, with an optional reflection afterwards.
- **Talking across a divide**: five moves and phrase swaps for disagreements, a note on asking rather than guessing, and a two-minute "picture a good conversation" exercise.
- **Repair**: an apology builder that puts taking responsibility first, and gentle steps for forgiving, when you're ready.
- **For you**: a "best possible self" writing exercise with a gentle 10-minute timer (nothing you write there is saved), and a one-minute self-compassion break for a hard moment.
- **Say thank you**: builds a gratitude letter you can copy and send.
- **Why these practices**: the research behind each one, with sources and honest effect sizes.

## Privacy
No accounts, no analytics, no tracking, no cookies. The page makes no requests to other sites; even the fonts are hosted here. Your notebook is stored only in your own browser (`localStorage`). To move it to another device, use "Keep a copy, or move to another device" under the notebook.

## The research
Every practice comes from published studies, and they're cited on the page. The effects are modest, not magic. These exercises are not therapy. If you're struggling, please reach out to someone you trust or a professional. In a crisis, contact your local emergency number; in the US you can call or text 988.

If you spot a citation or claim that's wrong or overstated, please open an issue. Accuracy matters more to this project than anything else. [CONTRIBUTING.md](CONTRIBUTING.md) explains what to include, and how to help in other ways.

## Run it locally
It's plain HTML, CSS and JavaScript with no build step:

```
cd site && python3 -m http.server 8000     # then open http://localhost:8000
```

## Checks
```
scripts/check.sh                          # static checks, headless-Chromium render, click-through and offline tests
scripts/screenshot.sh 360 dark breathe    # screenshot one section (omit the id for the whole page)
```
`check.sh` needs Chromium and Python 3, and must pass before every commit. Screenshots go to `site/.shots/` (git-ignored).

## How it's made
Most of this project is written by Claude Code agents. A human owner sets the direction and the rules for what may be published. Sessions follow the rules in [CLAUDE.md](CLAUDE.md), take their work from [ROADMAP.md](ROADMAP.md) and log what they did in [JOURNAL.md](JOURNAL.md). The scripts that run unattended sessions are in [autopilot/](autopilot/README.md).

Finished, checked work is pushed automatically, and pushes to `main` that touch `site/` deploy to GitHub Pages ([workflow](.github/workflows/pages.yml)).

## License
Code and content: [MIT](LICENSE). Fonts: SIL Open Font License 1.1 (see `site/fonts/`).
