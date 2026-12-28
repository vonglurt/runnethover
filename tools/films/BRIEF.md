# The Film Brief: Giving One God Mode Lab Report Its Form

You write the form (the explainer front, three passes, diagrams, data) that turns a God Mode lab report into a YouTube film. The film is made later by a queue; you never render video.

**Read first:** this file; `~/code/orrery/tools/report/form-brief.md` sections 3.1 to 3.6 (every field of form.json, the rules of size); the docstring of `~/code/orrery/tools/report/uml.py` (every diagram kind); and the finished example `docs/films/god-mode-01-shared-harvest/form.json` with its report `docs/films/god-mode-01-shared-harvest-lab-report.md`. Match the example's shape, depth and compactness.

**Where you work:** `/Users/user/code/god-mode-films` (a git worktree) and nothing else. Write only `docs/films/NAME/form.json` for your reports, and fix typos in `docs/films/NAME-lab-report.md`. Never write in `/Users/user/code/god-mode` (ChatGPT's Codex is working there live) or `/Users/user/code/orrery`. No commits, no servers, no browsers, no renders beyond `draft`.

## For each report, one at a time, in the order you were given

1. Read the whole report. Then read the source files and tests its References name (in this worktree; they are at the notebook's own commit or later) until you understand the mechanism. Where a later change altered the code, the report's numbers stand.
2. Write form.json, compact (one diagram a line):
   - `tldr`, `question` (the notebook's own question, from the Companions line), `summary` with the report's numbers. State a limit or a negative finding plainly; never make a preview, a proposal or a simulation sound like a finished or real-world result.
   - `passes`: three paragraphs of 70 to 130 words, two diagrams each: D1 `story`, D2 `story` or `usecase`; D3 `usecase`, D4 `activity` or `swimlane`; D5 `component`, `layers`, `class` or `deployment` (formulas go in its `formulas`), D6 `sequence`, `state` or `timing`. Pass 3 writes its formulas out and names every symbol. Introduce people and places in a clause (Fern is the horse, Billy the goat, Sol and Ira residents): a viewer may see only this film.
   - `data`: text, a table of 3 to 8 rows, one chart (`bars` or `line`) of the report's own numbers, and `simulation` saying plainly what the chart is.
   - `sections`: 6 to 8 diagrams over the body: at least one for each of I, III.A, III.B, III.C, IV, V. `heading` is the exact text ("A. Establish the baseline").
   - `paragraphs`: 3 to 5 small ones (at most 4 panels, very short labels) under prose paragraphs the sections' diagrams do not already follow.
   - `bridges`: 1 or 2.
   - `corrections`: only arithmetic that demonstrably does not add up, with the arithmetic shown. Usually none; leave the key out.
   - `series_title` (4 to 7 words), `one_line`, `prereqs` (names of earlier God Mode reports, e.g. `god-mode-48-eastern-route`), `keywords`, `category` "the-game", `name`.
3. `python3 tools/films/make.py draft NN`. It draws stills, puts the form in the report, and prints the contact sheets to open, the length, and the lines file.
4. **Open every contact sheet with Read and look.** Fix by changing words in form.json, then draft again. What went wrong in report 1: in a chain of 4 or 5 `state` or `component` nodes the arrow labels have room for about 9 characters ("day 3", "eats"); a lifeline nothing uses is clutter; captions over 25 words drag.
5. Read the lines file. Fix anything said wrong or unsayable. Pronouns: use "they" for a resident unless the report says otherwise; the horse is "Fern", the goat "Billy".
6. The estimate must be 12 to 17 minutes (Paul's limit is 20, and it is hard). Over: cut section diagrams or words. Never pad.
7. **Check your own facts once more against the report and the code**: in report 1 the first draft gave one character's trust change to the other, and gave the village's lanterns to the wrong maker. Reread each sentence of the passes, each panel and each chart value, and find its source.
8. `python3 tools/films/make.py ready NN`. The queue takes it from there; do not touch that report again.

**The words:** US English; plain, short, exact sentences; Paul's quoted words corrected in spelling and grammar only. No hype, no "imagine", no em dashes in the form. In Markdown reports do not restyle: typos only.

## Report back, under 200 words

Which reports are ready with their estimated minutes; every error or inconsistency you found in the notebook's own reports (quote the phrase, show the arithmetic or the source line); anything you are unsure of.
