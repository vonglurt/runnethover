# The Skipped Checkpoint: Five Bad Laps Refused, Two Good Ones Timed

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 13. Written by AI from the timing tests and Chrome run. Paul requested continued backlog work. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the grass oval reject a skipped checkpoint?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-13-skipped-checkpoint/form/seal.html)

**TL;DR.** The grass oval's gate checker refused all five invalid gate orders it was given, and two simulated laps matched their calculated times, including a two-second halt.

**Question.** Can the grass oval reject a skipped checkpoint?

**Summary.** The grass oval is the first timed race course in God Mode, ridden on Fern the horse. A lap starts its clock when Fern first moves, keeps counting if Fern halts, and needs three gates in order before the finish. Five bad orders were tried and all five were refused. A simulated walking lap with a two-second halt took 87.1703 seconds and a canter lap with the same halt took 32.5502, both equal to the calculated times. An uninterrupted canter in the browser finished at 30.55 seconds. Fern follows a fixed line and cannot miss a gate, so the bad orders were fed straight to the gate checker. Free steering and competitors were not part of the trial.

!html(god-mode-13-skipped-checkpoint/form/films.html)

<!-- /form:front -->

**Abstract.** Five invalid crossing sequences failed. Two valid simulated laps matched calculated times including a deliberate halt. A guided line controls the route, so the negative cases were injected into the gate logic.

**Index Terms.** Race timing, gate order, regression testing

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern is a horse, and Fern runs around a grass track. On the way there are three gates and then a finish line. A judge watches the gates. Fern must pass gate one, then gate two, then gate three, and then the finish. If one gate is missing, the judge says no, and the lap does not count. The judge also has a stopwatch. It starts when Fern starts to move. If Fern stops to rest in the middle, the stopwatch keeps going. (Figs. P1 and P2.)

!html(god-mode-13-skipped-checkpoint/form/pass1.html)

**For everyone.** The oval has two straight sides and two half circles, with a gate at each quarter of the way around. The rider chooses a pace and can halt. The game moves Fern along a fixed line and asks one question at every gate: is this the next one in order? If it is, the count goes up. If it is not, the lap ends with the words Missed gate. Because Fern cannot leave the line, a real rider cannot skip a gate yet. So the test gave the checker five wrong orders directly, such as starting with gate two or passing gate one twice. All five were refused. The test also waited five seconds before moving, and the clock stayed at zero. (Figs. P3 and P4.)

!html(god-mode-13-skipped-checkpoint/form/pass2.html)

**For the engineer.** The oval has two straights of 20 units and two half circles of radius 16, so the lap length is L = 40 + 32 × π = 140.53 units. Gate k stands at distance k × L / 4, and gate 4 is the finish. If g gates have been passed, a crossing of gate n is valid only when n = g + 1; anything else ends the lap. At a steady speed v with a halt of h seconds, the lap time is T = L / v + h. For a walk, v = 1.65 and h = 2, so T = 87.1703 seconds. For a canter, v = 4.6, so T = 32.5502. The simulation moves in steps of one sixtieth of a second, and the last step is cut short at the finish line, so the measured time matches the formula. (Figs. P5 and P6.)

!html(god-mode-13-skipped-checkpoint/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-13-skipped-checkpoint/form/map1.html)

<!-- /form:map1 -->

Start timing on movement, include stationary time after the start and require three ordered gates before the finish.

<!-- form:s1 -->

!html(god-mode-13-skipped-checkpoint/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-13-skipped-checkpoint/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Numeric trials | 60 Hz during travel |
| Playwright Core 1.56.1 | Chrome trial | 1280 × 800 |
| Oval [1] | Control distance | Two 20-unit straights and two radius-16 semicircles |

<!-- form:s2 -->

!html(god-mode-13-skipped-checkpoint/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-13-skipped-checkpoint/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. This run used existing packages and care.wasm. The previous trail stopped at its endpoints without timing.

<!-- form:g1 -->

!html(god-mode-13-skipped-checkpoint/form/g1.html)

<!-- /form:g1 -->

2. Run `node oval.test.mjs`. Wait five seconds before moving, travel for a quarter second, halt for two seconds and resume at the same speed. Compare with (40 + 32π) / speed + 2 [2].

<!-- form:s3 -->

!html(god-mode-13-skipped-checkpoint/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-13-skipped-checkpoint/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Feed the gate checker sequences 2; 1, 3; 1, 2, 4; 1, 1; and 4 on fresh laps. Gate 4 denotes the finish.

<!-- form:s4 -->

!html(god-mode-13-skipped-checkpoint/form/s4.html)

<!-- /form:s4 -->

4. Run command 1 and separately command 2 for the uninterrupted canter [3].

<!-- form:g2 -->

!html(god-mode-13-skipped-checkpoint/form/g2.html)

<!-- /form:g2 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/oval-final.png node oval.browser.mjs
```

### C. Verify

5. Check gate counts, lap time, restart at zero and return to ring. Run `make test` and command 3. Both passed. Vite retained its bundle size warning.

<!-- form:s5 -->

!html(god-mode-13-skipped-checkpoint/form/s5.html)

<!-- /form:s5 -->

<!-- form:b2 -->

!html(god-mode-13-skipped-checkpoint/form/b2.html)

<!-- /form:b2 -->

```sh
# command 3
node_modules/.bin/vite build
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-13-skipped-checkpoint/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Lap checks [2]**

<!-- form:s6 -->

!html(god-mode-13-skipped-checkpoint/form/s6.html)

<!-- /form:s6 -->

| Condition | Result |
|---|---:|
| Walk with halt | 87.1703 s |
| Canter with halt | 32.5502 s |
| Invalid sequences rejected | 5 of 5 |
| Maximum adjacent planted hoof target drift | Below 8e-14 units |

![Mounted finish on the grass oval](../14-oval-finish.png)

*Fig. 1. The finish display records 30.55 seconds for the uninterrupted canter after all three gates.*

<!-- form:g3 -->

!html(god-mode-13-skipped-checkpoint/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-13-skipped-checkpoint/form/map5.html)

<!-- /form:map5 -->

The timer uses simulation time. A slower browser can take longer in real time. Players choose speed along a fixed path. Free steering, competitors and physical gate collisions remain outside this trial.

<!-- form:s7 -->

!html(god-mode-13-skipped-checkpoint/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-13-skipped-checkpoint/form/map6.html)

<!-- /form:map6 -->

For P1 item 9, mark lake landmarks and run one complete lap each way before adding competitors.

<!-- form:g4 -->

!html(god-mode-13-skipped-checkpoint/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Two laps were simulated at 60 steps a second, one at a walk and one at a canter. Each waited five seconds, moved for a quarter of a second, halted for two seconds and then finished. Planted hooves moved less than a trillionth of a unit between steps. One uninterrupted canter was then ridden in Chrome. All times are simulation time: a slow browser can take longer to show a lap, and the recorded time stays the same.

| Trial | Speed, units a second | Lap time, seconds |
|---|---|---|
| Walk with a two-second halt | 1.65 | 87.1703 |
| Canter with a two-second halt | 4.6 | 32.5502 |
| Canter in the browser, no halt | 4.6 | 30.55 |

!html(god-mode-13-skipped-checkpoint/form/data.html)

The chart is computed from the lap formula: distance is speed times time, with no movement during the two-second halt. The slope of each line is Fern's speed. The end points are the simulated lap times in Table I.

<!-- /form:data -->

## References

[1] [Oval model](../../oval.js)

[2] [Timing checks](../../oval.test.mjs)

[3] [Browser trial](../../oval.browser.mjs)
