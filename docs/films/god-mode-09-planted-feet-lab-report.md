# Planted Feet: Two Residents, One Saddle, Zero Measured Drift

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 9. Written by AI from the source, test logs and Chrome captures. Paul requested continued work along the backlog. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can two residents plant their feet and fit a saddle?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-09-planted-feet/form/seal.html)

**TL;DR.** Two jointed residents now walk without sliding: across a simulated approach of 4.25 units, a boot on the ground did not move at all. Both also fit one practice saddle, but nobody has ridden a horse yet.

**Question.** Can two residents plant their feet and fit a saddle?

**Summary.** God Mode's village potter used to walk on two stiff boxes. This work gives residents hips, knees and ankles and solves each leg from the ground up: the planted boot is held still, and the knee is placed to fit. Two builds were sampled at 1,201 positions in each of three poses: walking, bending and sitting. Measured drift of a planted boot was 0 units over the 4.25-unit approach to the well, and leg lengths stayed within 1e-10 units. On a fixed practice stand, both builds put the boot sole at 0.45 units, level with the stirrup. The first version left the trailing foot 0.265625 units behind at the end of the walk, and an extra half beat at each end cured it. A moving horse was not tested.

!html(god-mode-09-planted-feet/form/films.html)

<!-- /form:front -->

**Abstract.** Two articulated adults completed a simulated 4.25-unit approach with zero measured planted-foot drift. A fixed saddle supported both builds at the same stirrup height. Live riding remains untested.

**Index Terms.** Inverse kinematics, gait, foot contact, saddle fit

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Stand up and take a step. The foot on the floor stays where it is, and your body moves over it. Then the other foot takes its turn. In this game, the potter's legs used to be two stiff boxes that slid along with the body, as if the floor were ice. Now two people learn to walk properly. One foot stands still. The other foot lifts, swings and lands. Then they bend down, and then they sit on a saddle on a wooden stand, with their boots resting on the stirrups. There is no horse yet. That comes later. (Figs. P1 and P2.)

!html(god-mode-09-planted-feet/form/pass1.html)

**For everyone.** Most people picture a leg from the hip down. This one is worked out from the boot up. First the program decides where each boot is: standing at a fixed spot on the ground, or swinging to the next one. Then it places the hips. Last, it puts the knee where two bones of equal length can meet. Because the standing boot is fixed first, it has no way to slide. One fault showed up at the end of the walk: the body had arrived, and the last boot was still behind it. The walk now has an extra half beat at the start and at the end, so both boots settle. The potter uses the new legs in the village. The second resident appears only in the practice view. (Figs. P3 and P4.)

!html(god-mode-09-planted-feet/form/pass2.html)

**For the engineer.** The approach is 4.25 units, taken in 8 steps of p = 4.25 / 8 = 0.53125. Boots land at multiples of p, and each stands for one beat and swings for the next. A leg has two segments of equal length L, 0.49 units for one build and 0.46 for the other. If D is the distance from hip to ankle, the knee lies beside the middle of that line at a height h = √(L² − D² / 4), so both segments keep their length exactly. The body runs half a step behind the beat. When the walk stopped with the last beat, the trailing boot was p / 2 = 0.265625 units behind the body. The walk now covers 4.25 + 0.53125 = 4.78125 units of beat in the same 150 ticks, with the body held still for the first and last half beat. (Figs. P5 and P6.)

!html(god-mode-09-planted-feet/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-09-planted-feet/form/map1.html)

<!-- /form:map1 -->

Replace the potter’s rigid legs. Preserve the approach to the well, maintain limb lengths and inspect walking, bending and seated poses on two builds [1].

<!-- form:s1 -->

!html(god-mode-09-planted-feet/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-09-planted-feet/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Numeric tests | Three.js 0.180.0 |
| Chrome, Playwright Core 1.56.1 | Visual checks | 1280 × 800 |
| Two adult rigs | Pose comparison | 0.49 or 0.46 units per leg segment |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-09-planted-feet/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. The earlier potter moved two rigid boxes with the body. In the project root, use `npm ci` and `make web` for a clean build. This run reused installed packages and care.wasm.

<!-- form:g1 -->

!html(god-mode-09-planted-feet/form/g1.html)

<!-- /form:g1 -->

2. Model the planted ankle in world coordinates and solve the knee from the two equal segment lengths. Sample 1,201 positions per build per pose with command 1 [2].

<!-- form:s2 -->

!html(god-mode-09-planted-feet/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-09-planted-feet/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node residents.test.mjs
```

### B. Change one condition

3. The first endpoint assertion found a trailing ankle 0.265625 units behind the body. Add a half beat at each end so both boots can settle within the existing 150 ticks.

<!-- form:s3 -->

!html(god-mode-09-planted-feet/form/s3.html)

<!-- /form:s3 -->

4. Run command 2. In another terminal run command 3, then command 4 and `node smoke.mjs`. Each opens a fresh page. Inspect the three PNGs [3].

<!-- form:s4 -->

!html(god-mode-09-planted-feet/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
CAPTURE=/tmp/resident- node residents.browser.mjs
# command 4
node bakehouse.test.mjs
```

### C. Verify

5. After the browser trial, match pelvis height at the approach endpoints to standing height. Rerun `make test` and command 5. Both passed with a bundle size warning during build. The final approach adjustment was checked numerically only.

<!-- form:s5 -->

!html(god-mode-09-planted-feet/form/s5.html)

<!-- /form:s5 -->

<!-- form:b2 -->

!html(god-mode-09-planted-feet/form/b2.html)

<!-- /form:b2 -->

```sh
# command 5
node_modules/.bin/vite build
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-09-planted-feet/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Measured outcomes for both builds**

<!-- form:s6 -->

!html(god-mode-09-planted-feet/form/s6.html)

<!-- /form:s6 -->

| Check | Result | Evidence |
|---|---|---|
| Maximum sampled stance drift | 0 world units | Motion checks [2] |
| Segment length error | Below 1e-10 units | Motion checks [2] |
| Boot sole and stirrup top | Both 0.45 units above ground | Motion checks [2] |
| Walk, bend, saddle, pause, turn, return | Browser sequence passed | Browser sequence [3] |

![Two residents seated on practice saddles with boots on stirrups](../10-residents-saddle.png)

*Fig. 1. The turned view exposes the bent knees and boot placement on the stationary stands.*

<!-- form:g2 -->

!html(god-mode-09-planted-feet/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-09-planted-feet/form/map5.html)

<!-- /form:map5 -->

The sampled poses showed no obvious clipping. The numeric checks cover leg lengths, lateral knee clearance and sole height. They do not detect every mesh intersection. The comparison view uses moving ground marks. Only the potter uses the new rig in the village.

<!-- form:s7 -->

!html(god-mode-09-planted-feet/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-09-planted-feet/form/map6.html)

<!-- /form:map6 -->

The fixed stand supports both builds. Start P0 item 5 by offering grooming, pausing input and recording whether a horse returns voluntarily and retains familiarity on a repeat visit.

<!-- form:g3 -->

!html(god-mode-09-planted-feet/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each build was sampled at 1,201 positions in each of three poses. At every sample the test checked both leg segments, that the boot stayed above the floor, and, in the walk, whether a standing boot had moved since the sample before. Walking, bending, sitting, pausing and turning were then tried in Chrome.

| Check, both builds | Result |
|---|---|
| Drift of a standing boot | 0 units |
| Error in leg length | Below 1e-10 units |
| Boot sole and stirrup top | Both 0.45 units |
| Browser sequence of poses | Passed |

!html(god-mode-09-planted-feet/form/data.html)

The chart is a simulation: the game's own walking rule was run for one approach of 4.25 units, and the place of each boot was read four times a beat.

<!-- /form:data -->

## References

[1] [Resident rig](../../residents.js) and [village integration](../../game.js)

[2] [Motion checks](../../residents.test.mjs)

[3] [Browser sequence](../../residents.browser.mjs)
