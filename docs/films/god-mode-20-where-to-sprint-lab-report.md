# Where Fern Should Sprint: The Long Straight, the Tight Bend, the Finish

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 20. Written by AI from pacing simulations and browser checks. Paul requested continued implementation and racing interface research. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Where should Fern sprint?”; baseline 7a2c259.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-20-where-to-sprint/form/seal.html)

**TL;DR.** When tight turns cost double, one sprint on the oval's long straight finishes the lap 0.64 seconds sooner than one sprint into a tight turn. Saving the sprint for the finish gains nothing over using it at the start.

**Question.** Where should Fern sprint?

**Summary.** Fern is the horse in God Mode, and one sprint spends one full supply of energy. Before this change a sprint saved the same time wherever it began: four starting points on the oval all gave 28.485 seconds. The new rule charges 40 energy points a second in tight turns and 20 elsewhere. With it, one sprint on the oval's opposite straight gave a lap of 28.88 seconds, and one into the first tight turn gave 29.52. On Willow Lake the best and worst were 33.21 and 34.24 seconds in both directions. A saved finish tied the opening sprint on every course. These are simulated laps with one sprint each; repeated sprints and human preferences were not tested.

!html(god-mode-20-where-to-sprint/form/films.html)

<!-- /form:front -->

**Abstract.** A single sprint on the oval’s long straight beat a sprint into a tight bend by 0.64 seconds. On Willow Lake the difference was 1.03 seconds in both directions. Saving a burst for the finish tied the opening burst on these symmetric courses.

**Index Terms.** Energy cost, timing, course geometry, racing interface

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern is a horse who races around a track. Fern can run extra fast for a little while, and then Fern is tired and slows down. On the straight part, running extra fast is easy, so it lasts a long time. In a tight turn it is hard, so it is over soon. If you say go at the start of a turn, all the extra energy is gone before the turn ends. If you wait for the long straight, Fern stays fast for longer and gets home sooner. (Figs. P1 and P2.)

!html(god-mode-20-where-to-sprint/form/pass1.html)

**For everyone.** Each test lap has one rider, one horse and one full supply of energy. Fern canters at a steady speed, and Sprint makes Fern faster until the energy runs out. Before this change a sprint cost the same everywhere, so four starting points on the oval gave the same lap. The new rule charges double in tight turns. The display names the section Fern is in, the distance to its end and the cost of a sprint there. Now the place matters. One sprint from the start of the opposite straight gave 28.88 seconds. One into the first tight turn gave 29.52. The opening and finishing sprints tied at 29.20. (Figs. P3 and P4.)

!html(god-mode-20-where-to-sprint/form/pass2.html)

**For the engineer.** The canter is v = 4.6 units per second, the sprint is w = 6.5, and L is the lap length. A full supply is 100 points. A sprint lasts p seconds on easy ground at 20 points a second and q seconds in a tight turn at 40, so 20p + 40q = 100. Each second of sprinting saves (w − v) / v = 0.413 seconds, so the lap time is T = L / v − 0.413 × (p + q). On the oval, L / v = 30.55. The opposite straight is 20 units long, so p = 20 / 6.5 = 3.08, q = 0.96 and T = 28.88. Inside the turn p = 0, q = 2.5 and T = 29.52. The program splits a time step at each section boundary, so the cost does not depend on the frame rate. (Figs. P5 and P6.)

!html(god-mode-20-where-to-sprint/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-20-where-to-sprint/form/map1.html)

<!-- /form:map1 -->

Test whether sprint placement changes a lap time without changing speed or total starting energy. Tell riders where the next cost change occurs.

<!-- form:s1 -->

!html(god-mode-20-where-to-sprint/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-20-where-to-sprint/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Simulation | 30, 60 and 120 steps/s |
| Chrome and Playwright Core 1.56.1 | Browser checks | 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-20-where-to-sprint/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. Use the project root. On a fresh checkout run `npm ci` and `make web`. This trial reused installed dependencies and care.wasm.

2. At baseline, canter at 4.6 units/s and switch to Sprint once at distances 0, 12, 60.27 or 108. Each oval time was 28.485 seconds at 60 steps/s.

<!-- form:s2 -->

!html(god-mode-20-where-to-sprint/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-20-where-to-sprint/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Increase energy use from 20 to 40 points/s on the oval semicircles and the two tighter lake quarters. Split the time step at boundaries. The HUD names the section and distance to its end [1].

<!-- form:s3 -->

!html(god-mode-20-where-to-sprint/form/s3.html)

<!-- /form:s3 -->

4. Run `node pace.test.mjs`. Sprint once at the start, first tight turn, opposite straight or gentle arc, or a point calculated to exhaust energy at the finish. Repeat at three step rates [2].

<!-- form:g1 -->

!html(god-mode-20-where-to-sprint/form/g1.html)

<!-- /form:g1 -->

### C. Verify

5. Run `make test` and command 1. Start command 2 and separately run command 3. Reload to clear records.

<!-- form:s4 -->

!html(god-mode-20-where-to-sprint/form/s4.html)

<!-- /form:s4 -->

<!-- form:b2 -->

!html(god-mode-20-where-to-sprint/form/b2.html)

<!-- /form:b2 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
CAPTURE=/tmp/pace-turn.png node pace.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-20-where-to-sprint/form/map4.html)

<!-- /form:map4 -->

**TABLE I. One-sprint lap times in simulation seconds**

<!-- form:s5 -->

!html(god-mode-20-where-to-sprint/form/s5.html)

<!-- /form:s5 -->

| Course | Opening | Tight turn | Opposite straight or gentle arc | Finish |
|---|---:|---:|---:|---:|
| Oval | 29.20 | 29.52 | 28.88 | 29.20 |
| Lake clockwise | 33.60 | 34.24 | 33.21 | 33.60 |
| Lake counterclockwise | 33.60 | 34.24 | 33.21 | 33.60 |

![Fern leaving the beacon gate with the course and recovery indicators](../21-turn-cost.png)

*Fig. 1. The display separates remaining lap distance from distance until the bend ends.*

<!-- form:g2 -->

!html(god-mode-20-where-to-sprint/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-20-where-to-sprint/form/map5.html)

<!-- /form:map5 -->

Chrome verified the double-cost cue, automatic recovery, 33.60-second lake finish and restart. The build passed with a bundle size warning. Times matched within 10⁻⁸ seconds across the tested rates. A longer low-cost section makes a burst last longer. Timing at the finish alone gave no advantage. The rule is a game design choice, and the trial did not test repeated bursts or human preferences.

<!-- form:s6 -->

!html(god-mode-20-where-to-sprint/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-20-where-to-sprint/form/map6.html)

<!-- /form:map6 -->

Keep the rider comprehension test open. Next implement a terrain fixture with conserved stones and water and compare runoff before and after tilling.

<!-- form:g3 -->

!html(god-mode-20-where-to-sprint/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each course was run with one sprint from each of four starting points, at 30, 60 and 120 simulation steps a second. Lap times matched across the three rates within 10⁻⁸ seconds. Both lake directions gave the same times.

| Where the sprint began | Oval lap, seconds | Lake lap, seconds |
|---|---|---|
| At the start | 29.20 | 33.60 |
| Into the first tight turn | 29.52 | 34.24 |
| Opposite straight or gentle arc | 28.88 | 33.21 |
| Saved for the finish | 29.20 | 33.60 |

!html(god-mode-20-where-to-sprint/form/data.html)

The chart replays the simulated lake times in Table I. Each bar is that lap time less 33.21 seconds, the best of the four. The opening and the finish tie because each crosses the same length of easy ground and spends the rest of its energy in a tight turn.

<!-- /form:data -->

## References

[1] [Pacing rules](../../pace.js)

[2] [Timing fixtures](../../pace.test.mjs) and [browser trial](../../pace.browser.mjs)
