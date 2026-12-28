# A Racing Decision: A Finite Sprint, a Split, and 2.06 Seconds

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 18. Written by AI from game manuals, design guidance and local trials. Paul requested racing research, implementation and recurring updates. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “What information makes a racing decision possible?”; baseline 60254b5.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-18-racing-decision/form/seal.html)

**TL;DR.** A five-second sprint with a limited energy supply cut one simulated lake lap from 35.27 to 33.21 seconds, and a new display shows what it costs. Whether riders enjoy the choice has not been tested.

**Question.** What information makes a racing decision possible?

**Summary.** Until this change, the fastest way around God Mode's race courses was to press Canter and wait. Now Fern the horse has a Sprint that runs at 6.5 units a second instead of 4.6 and empties a supply of 100 energy points in five seconds. Sprint stays disabled until the supply is back to 40. The race display shows energy, remaining distance and the time gained or lost at each gate. One opening sprint cut the oval lap from 30.55 to 28.48 seconds and the lake lap from 35.27 to 33.21 in both directions. The trial shows that the sprint changes lap times. It had no rival and no human players, so enjoyment remains an open question.

!html(god-mode-18-racing-decision/form/films.html)

<!-- /form:front -->

**Abstract.** A finite sprint and race display reduced one simulated lake lap from 35.27 to 33.21 seconds. The design exposes energy, remaining distance and split comparisons. This establishes a performance effect. Player enjoyment remains an open question.

**Index Terms.** Racing, pacing, interface design, accessibility

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern is a horse who likes to race. Fern can run extra fast, but only for a little while. One bar shows how much extra running is left. Another bar shows how much track is left. You look at both and choose when to say go. When the energy bar is empty, Fern slows down, and the bar slowly fills again. At each gate the game tells you whether you are ahead of your best lap or behind it. Before, there was one fast button and nothing to think about. (Figs. P1 and P2.)

!html(god-mode-18-racing-decision/form/pass1.html)

**For everyone.** Three published sources shaped the design. A guide to the game Rival Stars treats a horse's speed and its sprint energy as separate things. The manual for Pocket Card Jockey shows progress and stamina together. An Xbox accessibility guideline asks that color never be the only signal. So in a race the farm counts disappear, and two labeled bars take their place: distance covered and energy left. The rider presses Sprint, Fern runs faster, and the energy falls to zero in five seconds. Fern then returns to a canter and recovers. Sprint comes back when energy reaches 40. At each gate the display compares the time with the rider's best lap on that course. (Figs. P3 and P4.)

!html(god-mode-18-racing-decision/form/pass2.html)

**For the engineer.** The canter is v = 4.6 units per second and the sprint is w = 6.5. A sprint drains 20 points a second, so a full supply E = 100 lasts S = E / 20 = 5 seconds and covers 6.5 × 5 = 32.5 units. At a canter the same ground takes 32.5 / 4.6 = 7.065 seconds, so the sprint saves D = S × (w − v) / v = 2.065 seconds. Table I gives a saving of 2.07 seconds on the oval and 2.06 on the lake: the same saving, taken from rounded lap times. A canter returns 4 points a second and a walk returns 10, so Sprint is available again after 40 / 4 = 10 seconds of canter or 4 seconds of walking. A lap stores four split times, and the display subtracts the best lap's split from the new one. (Figs. P5 and P6.)

!html(god-mode-18-racing-decision/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-18-racing-decision/form/map1.html)

<!-- /form:map1 -->

Give the rider a reason to decide when to increase pace and enough information to review that choice. The earlier fastest strategy was simply to select Canter.

<!-- form:s1 -->

!html(god-mode-18-racing-decision/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-18-racing-decision/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Rival Stars Horse Racing guide [1] | Distinct horse attributes | Speed, sprint energy, acceleration and position preferences |
| Pocket Card Jockey manual [2] | Finish decisions | Progress, position and finite stamina shown together |
| Xbox Accessibility Guideline 103 [3] | Visual cues | Give color a second signifier |
| Node 26.15.0, Chrome and Playwright Core 1.56.1 | Local comparison | 60 simulation steps per second and 1280 × 800 capture |

<!-- form:s2 -->

!html(god-mode-18-racing-decision/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-18-racing-decision/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. Use the project root. For a fresh install run `npm ci` and `make web`. The local run reused dependencies and care.wasm. Run `node pace.test.mjs` for the canter control, opening sprint and slower repeat.

<!-- form:s3 -->

!html(god-mode-18-racing-decision/form/s3.html)

<!-- /form:s3 -->

2. Keep the route and gate order fixed. Separating reserve from speed [1] lets Fern accelerate briefly. Showing reserve beside distance [2] lets the player compare that cost with the remaining course.

<!-- form:b1 -->

!html(god-mode-18-racing-decision/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Start at 100 energy. Increase speed from 4.6 to 6.5 units per second for five seconds, then return to canter. Require 40 points to sprint again. These are prototype settings. Replace the farm counts during races with labeled progress bars and text [3].

<!-- form:s4 -->

!html(god-mode-18-racing-decision/form/s4.html)

<!-- /form:s4 -->

4. Start command 1. Separately run command 2 [4].

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/pace-hud.png node pace.browser.mjs
```

### C. Verify

5. Verify exhaustion, disabled sprint, three gates, best time, restart and dismount. Check that the two lake directions and oval keep separate records. Reload to clear them.

<!-- form:s5 -->

!html(god-mode-18-racing-decision/form/s5.html)

<!-- /form:s5 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-18-racing-decision/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Simulated seconds per lap [4]**

<!-- form:s6 -->

!html(god-mode-18-racing-decision/form/s6.html)

<!-- /form:s6 -->

| Route | Canter | One opening sprint |
|---|---:|---:|
| Grass oval | 30.55 | 28.48 |
| Lake clockwise | 35.27 | 33.21 |
| Lake counterclockwise | 35.27 | 33.21 |

![Fern passing the beacon with energy recovering and distance remaining](../19-race-pace.png)

*Fig. 1. Chrome shows 121 units left, 8% energy and the 40% recovery target. The clockwise browser finish was 33.21 seconds.*

<!-- form:g1 -->

!html(god-mode-18-racing-decision/form/g1.html)

<!-- /form:g1 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-18-racing-decision/form/map5.html)

<!-- /form:map5 -->

A good race should let a player anticipate a tradeoff, feel a consequence and see where a retry could improve. Energy and remaining distance support anticipation. Gate comparisons locate time gained or lost. This is a design hypothesis based on documentation, not player research. No rival position exists in these solo trials.

<!-- form:s7 -->

!html(god-mode-18-racing-decision/form/s7.html)

<!-- /form:s7 -->

<!-- form:b2 -->

!html(god-mode-18-racing-decision/form/b2.html)

<!-- /form:b2 -->

An isolated sprint of fixed duration saves the same time anywhere it fits. Early use also earns more recovery. That bias limits strategy. A useful next comparison is whether different corner and straight demands make saving energy worthwhile. Keep controls legible with one glance and leave the horse unobstructed.

<!-- form:g2 -->

!html(god-mode-18-racing-decision/form/g2.html)

<!-- /form:g2 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-18-racing-decision/form/map6.html)

<!-- /form:map6 -->

Ask first-time riders to predict when Sprint will return and identify the split they could improve. Compare an early burst with a saved finish before introducing a rival.

<!-- form:g3 -->

!html(god-mode-18-racing-decision/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each course was run in simulation at 60 steps a second: once at a steady canter, once with a sprint from the start, and once more at a canter, to confirm that a slower repeat is shown as behind. The browser's clockwise lake lap also finished at 33.21 seconds.

| Course | Steady canter, seconds | One opening sprint, seconds |
|---|---|---|
| Grass oval | 30.55 | 28.48 |
| Lake, clockwise | 35.27 | 33.21 |
| Lake, counterclockwise | 35.27 | 33.21 |

!html(god-mode-18-racing-decision/form/data.html)

The chart is computed, not recorded: distance is speed times time, with the sprint at 6.5 units a second for the first five seconds and the canter at 4.6.

<!-- /form:data -->

## References

[1] [PikPok, Rival Stars Horse Racing breeding guide](https://www.rivalstarshorseracing.com/breeding-guide)

[2] [Nintendo, Pocket Card Jockey manual, Homestretch](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF_MIN/manual-3DS-pocket-card-jockey-en?_a=DATAg1AAZAA0#page=47)

[3] [Microsoft, Xbox Accessibility Guideline 103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103)

[4] [Pacing rules](../../pace.js), [numeric comparisons](../../pace.test.mjs) and [browser test](../../pace.browser.mjs)
