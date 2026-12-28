# The Reversed Course: Same Pier, Same Time, Landmarks in Reverse

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 14. Written by AI from simulation and Chrome trials. Paul requested the two-way lake race and a local commit. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Does reversing the Willow Lake course reverse the landmark order?”; baseline c4487ab.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-14-reversed-course/form/seal.html)

**TL;DR.** Riding the Willow Lake course backward reverses its three landmarks and changes nothing else: both directions finish at the same pier in 35.27 seconds.

**Question.** Does reversing the Willow Lake course reverse the landmark order?

**Summary.** Willow Lake is an oval course of 162.259 units in God Mode, ridden on Fern the horse from South pier and back to it. Clockwise, Fern passes the Beacon tower, the Sail club and the Market stalls. Counterclockwise, the test found the same three places in the opposite order. Both simulated laps took 35.27 seconds at a steady canter, which had to be so, because the distance and the speed are the same. The stronger result is the order check: eight invalid crossing sequences, four in each direction, were all refused. They were fed straight to the gate rules, because Fern follows a guided path and cannot leave it. There were no competitors.

!html(god-mode-14-reversed-course/form/films.html)

<!-- /form:front -->

**Abstract.** Two simulated laps of the 162.259-unit lake course reached the same pier in 35.27 seconds at a constant canter. The landmarks reversed order and eight invalid crossing sequences failed. The trial used a guided path without competitors.

**Index Terms.** Arc length, checkpoint validation, route reversal

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern the horse runs all the way around a lake. On the way there is a tall red and white tower, a sail club with boats, and a market. If Fern goes one way, the tower comes first, then the boats, then the market. If Fern turns around and goes the other way, the market comes first, then the boats, then the tower. Both trips start and end at the same pier, and both are just as long. A judge knows which way you chose and checks that each place comes in its turn. (Figs. P1 and P2.)

!html(god-mode-14-reversed-course/form/pass1.html)

**For everyone.** The rider chooses a direction before starting. Three landmarks stand a quarter of the lap apart, and each one is a gate. The race keeps a count of the gates passed and works out which landmark should come next for the chosen direction. The display names it, so the rider always knows where to look. To check the order without trusting that rule, the test measured where Fern stood each time the count went up and compared that position with the three landmarks. Clockwise, they came as tower, sail club, market. Counterclockwise, they came as market, sail club, tower. The test then tried four kinds of cheating in each direction, and all eight attempts ended in Missed gate. (Figs. P3 and P4.)

!html(god-mode-14-reversed-course/form/pass2.html)

**For the engineer.** The course is an ellipse with half-widths a = 27.59 and b = 24 units. An ellipse has no simple formula for its length, so the program adds up 4,096 short pieces. Each piece is d = √((a cos t)² + (b sin t)²) × s, where t is the angle and s is the angle step, and their sum is L = 162.259 units. A table of running sums turns a distance along the course into a place, so Fern moves at an even speed. Gate k stands at distance k × L / 4. Riding backward changes the sign of the angle, so the landmark at gate k becomes p = 4 − k: gate 1 is landmark 3. At v = 4.6 units per second, the lap time is T = L / v = 35.27 seconds in either direction. (Figs. P5 and P6.)

!html(god-mode-14-reversed-course/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-14-reversed-course/form/map1.html)

<!-- /form:map1 -->

Keep the start at South pier, reverse the physical order of the gates and require all three before accepting a finish.

<!-- form:s1 -->

!html(god-mode-14-reversed-course/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-14-reversed-course/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Simulation | 60 steps per second |
| Three.js 0.180.0, Playwright Core 1.56.1 | Browser trial | Chrome at 1280 × 800 |
| Lake trail [1] | Distance model | Ellipse with 4,096 arc samples |

<!-- form:s2 -->

!html(god-mode-14-reversed-course/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-14-reversed-course/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` for a clean checkout. This run reused installed packages and care.wasm. The earlier oval supported one direction.

2. Keep the oval timer and vary route length and crossing order. Run `make test`. Compare each crossing position with the three fixed landmarks [2].

<!-- form:s3 -->

!html(god-mode-14-reversed-course/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-14-reversed-course/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Repeat at 4.6 units per second in reverse. In each direction try a skipped first gate, duplicate first gate, early finish after two gates and immediate finish.

<!-- form:s4 -->

!html(god-mode-14-reversed-course/form/s4.html)

<!-- /form:s4 -->

4. Start command 1. In another terminal run command 2 and command 3 [3].

<!-- form:g1 -->

!html(god-mode-14-reversed-course/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/willow- node lake.browser.mjs
# command 3
node oval.browser.mjs
```

### C. Verify

5. Check the HUD for each landmark and both finishes, restart and dismount. Reload for another trial. Run command 4. The build passed with a chunk size warning.

<!-- form:s5 -->

!html(god-mode-14-reversed-course/form/s5.html)

<!-- /form:s5 -->

<!-- form:b2 -->

!html(god-mode-14-reversed-course/form/b2.html)

<!-- /form:b2 -->

```sh
# command 4
node_modules/.bin/vite build
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-14-reversed-course/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Observed gate order and simulated elapsed time**

<!-- form:s6 -->

!html(god-mode-14-reversed-course/form/s6.html)

<!-- /form:s6 -->

| Direction | Gate order | Time |
|---|---|---:|
| Clockwise | Beacon tower, Sail club, Market stalls | 35.27 s |
| Counterclockwise | Market stalls, Sail club, Beacon tower | 35.27 s |

![Fern at the red and white beacon on Willow Lake](../15-willow-beacon.png)

*Fig. 1. The clockwise rider has passed gate 1 and the HUD names Sail club as the next stop.*

<!-- form:g2 -->

!html(god-mode-14-reversed-course/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-14-reversed-course/form/map5.html)

<!-- /form:map5 -->

Matching times follow from using the same distance and speed in both directions. The tests independently identify physical gates by position. Invalid orders are injected into the gate logic because guided steering keeps the rider on course.

<!-- form:s7 -->

!html(god-mode-14-reversed-course/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-14-reversed-course/form/map6.html)

<!-- /form:map6 -->

Chrome completed both directions at 35.27 s each. The oval control finished at 30.55 s. Next animate mounting and dismounting, measure gait changes and check rider clearance over a lap.

<!-- form:g3 -->

!html(god-mode-14-reversed-course/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each direction was simulated once at 60 steps a second and once in Chrome, at a steady canter of 4.6 units a second. A landmark was recognized when Fern stood within 0.08 units of it as the gate count rose. The oval course was ridden again as a control, to show that the shared timer still gave its earlier result.

| Course and direction | Order of the gates | Lap time, seconds |
|---|---|---|
| Lake, clockwise | Tower, Sail club, Market | 35.27 |
| Lake, counterclockwise | Market, Sail club, Tower | 35.27 |
| Grass oval, control | Three oval gates | 30.55 |

!html(god-mode-14-reversed-course/form/data.html)

The chart is computed from distance equals speed times time, at 4.6 units a second. The two end times are the ones the report measured: 35.27 and 30.55 seconds.

<!-- /form:data -->

## References

[1] [Lake geometry and scenery](../../lake.js)

[2] [Motion and gate checks](../../lake.test.mjs)

[3] [Browser trial](../../lake.browser.mjs)
