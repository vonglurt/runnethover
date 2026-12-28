# Clustered Rain: Equal Water, Equal Deliveries, Eight Units Lost

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 37. AI record from fixed-step irrigation trials and a Chrome capture. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Does clustered rain reduce bean deliveries?”; baseline e7d9ca1.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-37-clustered-rain/form/seal.html)

**TL;DR.** The same 48 units of rain gave the same eight bean deliveries, whether the storms were evenly spaced or bunched in pairs. Bunching them lost eight more units to overflow and left the field without water at four of its refill times.

**Question.** Does clustered rain reduce bean deliveries?

**Summary.** Two simulated trials dropped 48 units of rain on the same slope in two minutes. In one, four storms came 30 seconds apart. In the other they came in pairs, 15 seconds apart, with 45 dry seconds between pairs. Both filled a tank that holds six units and waters a bean field. Even rain let the field use 22 units and lost 19. Clustered rain let it use 16 and lost 27. Deliveries did not fall: Sol, the resident who drives the bean cart, brought in eight crates both times, because three crates were ready at the start and the cart was never left waiting. The answer within two minutes is no, but the field was falling behind.

!html(god-mode-37-clustered-rain/form/films.html)

<!-- /form:front -->

**Abstract.** Equal total rainfall produced eight bean deliveries under either schedule in two minutes. Clustering storms increased overflow by eight units and left four production opportunities without water. A full cistern covers three successive draws.

<!-- form:g1 -->

!html(god-mode-37-clustered-rain/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** seasonal rainfall, cistern, beans, freight

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** A bean field needs a drink every little while. Rain fills a small tank, and the beans drink from the tank. The beans got the same amount of rain in two ways. One time the storms were spread out, with a rest after each one. The other time two storms came close together, and then there was a long dry wait. When two storms came close together, the tank still had water in it, so more of the second storm ran away. Then the tank went dry before the next rain. The beans drank less. But Sol, who drives the bean cart, brought in the same number of crates, because some crates were already saved up. (Figs. P1 and P2.)

!html(god-mode-37-clustered-rain/form/pass1.html)

**For everyone.** The bean farm lies west of a mountain ridge. Each storm in this test drops 12 units of water on the western slope, and what the ground does not keep runs into a tank that holds six. Every ten seconds the field can turn two units into one crate of beans, so a full tank lasts three refills, or 30 seconds. Evenly spaced storms refill the tank just as it runs out. In the clustered season, the second storm arrives while the tank still holds four units, so it has room for only two more. Then nothing falls for 45 seconds. The tank is empty after the third refill, and two refills in each dry spell find no water. The player can start, pause and resume the season with buttons. (Figs. P3 and P4.)

!html(god-mode-37-clustered-rain/form/pass2.html)

**For the engineer.** Let P be the rain on the western slope, K the water the ground keeps, U the water used, V the overflow, and R the water left in the tank. Then P = K + U + V + R. Even storms give 48 = 5 + 22 + 19 + 2, and clustered storms give 48 = 5 + 16 + 27 + 0. A storm that brings e units to a tank of capacity C = 6 holding w loses w + e − C, or nothing if that is negative. In the even run each later storm meets an empty tank, so V = 1 + 6 + 6 + 6 = 19. In the clustered run the second storm of a pair finds four units, so V = 1 + 10 + 6 + 10 = 27. A full tank lasts 10 × C / 2 = 30 seconds; the dry spell lasts 45. (Figs. P5 and P6.)

!html(god-mode-37-clustered-rain/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-37-clustered-rain/form/map1.html)

<!-- /form:map1 -->

Compare optional automatic storms with equally spaced manual pulses while holding cart movement, rainfall quantity and tank capacity constant.

<!-- form:s1 -->

!html(god-mode-37-clustered-rain/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-37-clustered-rain/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Water and delivery checks | 7,200 ticks at 60 Hz, Sol assigned |
| Vite 7.3.8 and Chrome | Controls | Fresh game at 1280 × 800 |
| Six-unit cistern | Storage | Initially empty, three crates ready |

<!-- form:g2 -->

!html(god-mode-37-clustered-rain/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-37-clustered-rain/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1. With irrigation enabled and no pulses, Sol delivered the three starting crates. The control uses the existing fleet controller and an accepting depot [1].

<!-- form:s2 -->

!html(god-mode-37-clustered-rain/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-37-clustered-rain/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node season.test.mjs
```

### B. Change one condition

2. Compare west pulses at 0, 30, 60 and 90 seconds against 0, 15, 60 and 75. Recreate soil, tank and freight state before each run. Check western spill against stored, used and overflow totals every tick [1, 2].

<!-- form:s3 -->

!html(god-mode-37-clustered-rain/form/s3.html)

<!-- /form:s3 -->

3. Separately start with six water units, no stock and no new rain. Check four ten-second opportunities. Pause the seasonal clock before the second storm and resume to check that it fires once.

### C. Verify

4. Run `make test` and command 2. With Vite on port 4173 run command 3. Check start, pause, resume, second storm, reset and the original manual controls [3].

<!-- form:s4 -->

!html(god-mode-37-clustered-rain/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/season.png node season.browser.mjs && node cistern.browser.mjs && node drainage.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-37-clustered-rain/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Two-minute results in abstract water units and crates**

<!-- form:s5 -->

!html(god-mode-37-clustered-rain/form/s5.html)

<!-- /form:s5 -->

| Schedule | West input | Used | Overflow | Stored | Deliveries |
|---|---:|---:|---:|---:|---:|
| Dry | 0 | 0 | 0 | 0 | 3 |
| Even | 48 | 22 | 19 | 2 | 8 |
| Clustered | 48 | 16 | 27 | 0 | 8 |

<!-- form:b2 -->

!html(god-mode-37-clustered-rain/form/b2.html)

<!-- /form:b2 -->

![Rain over the full bean cistern with the wet season countdown](../37-season.png)

*Fig. 1. The first storm filled the tank and spilled one unit. Sol is unassigned in this separate control check.*

<!-- form:g3 -->

!html(god-mode-37-clustered-rain/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-37-clustered-rain/form/map5.html)

<!-- /form:map5 -->

Soil and local storage retained five units in each wet run. Clustered rain missed draws at seconds 50, 60, 110 and 120. Initial stock and cart timing masked the effect on deliveries. Three draws provide 30 seconds of coverage when the tank fills just after a draw. These fixed weather events are independent of northern lake weather. The build passed with the existing chunk warning.

<!-- form:s6 -->

!html(god-mode-37-clustered-rain/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-37-clustered-rain/form/map6.html)

<!-- /form:map6 -->

The tank cannot sustain every draw through a 45-second dry spell. A second tank remains a follow-up. Next test a depot passing bay against the 21-delivery baseline with three drivers.

<!-- form:g4 -->

!html(god-mode-37-clustered-rain/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Each run lasted 7,200 ticks at 60 ticks a second, which is two simulated minutes, and started with an empty tank and three crates ready. Soil, tank and carts were created fresh each time. At every tick the script checked that the runoff equaled the water stored, used and lost. A dry run with no rain was the control: Sol delivered the three starting crates and no more.

| Measure | Dry | Even storms | Clustered storms |
|---|---|---|---|
| Rain on the western slope | 0 | 48 | 48 |
| Used by the beans | 0 | 22 | 16 |
| Overflow | 0 | 19 | 27 |
| Left in the tank | 0 | 2 | 0 |
| Deliveries | 3 | 8 | 8 |

!html(god-mode-37-clustered-rain/form/data.html)

The chart is a replay of the simulated results in Table I. The storms are fixed events in the game, not measured weather.

<!-- /form:data -->

## References

[1] [Matched trials](../../season.test.mjs)

[2] [Rain clock and storage](../../drainage.js)

[3] [Browser controls](../../season.browser.mjs)
