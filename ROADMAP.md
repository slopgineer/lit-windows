# Roadmap

Ordered roughly by value. Each item should be finishable in one session, verified by `scripts/check.sh`.

## Next
- [ ] **Week view**: a row of the last 7 days under the streak numbers, each day a small house whose windows show how many of the three practices were done.
- [ ] **Swap today's prompt**: a small "Show me another" link under each daily task, cycling within today's lists without losing the done state.
- [ ] **Export and import the notebook**: "Copy my notebook" (as plain text) and a paste box to restore it, so people can move to a new device. No downloads (the artifact sandbox blocks them). Include the reflections (`days[date].feel`).
- [ ] **Keyboard and screen-reader pass**: check focus order, announce done-state changes, give the breathing guide a text-only mode. (Notebook deletes already move focus to the "Your notebook" heading.)
- [ ] **Visual check of the reflection form** at 360px and in the dark theme. Screenshots were blocked in the 2026-12-22 session, so nobody has looked at it yet. It reuses the existing input, label and button styles.

## Later
- [ ] More prompts, so a full year passes before any repeats (keep them universal, concrete and kind).
- [ ] "Repair" practice: a short guide to apologising well and to forgiving (cite only research you are certain of).
- [ ] Gentle evening reminder text the person can copy into their own phone's reminders.
- [ ] Translations (Spanish first), with a language switch that respects `navigator.language`.
- [ ] Printable one-page version of "Talking across a divide" (as a section styled for print, since window.print is blocked in the sandbox).
- [ ] Maybe offer the reflection prompt after a session stopped near the end, too (today it appears only when a full session finishes).

## Done
- [x] First version: daily three with village, three good things notebook, loving-kindness breathing guide, talking-across-a-divide guide, thank-you letter builder, evidence section, crisis note. (2026-12-22)
- [x] Reflection after the meditation: an optional "How do you feel?" line when a full session ends. It is stored as `days[date].feel = {text, t}` and shown, with delete, in the notebook. Practised-day counts now look only at the three tasks. (2026-12-22)
