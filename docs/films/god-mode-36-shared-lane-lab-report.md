# The Shared Lane: Three Carts, One Depot, and the Price of Not Colliding

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 36. AI record from freight simulation and a Chrome queue trial. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can three carts share one depot approach?”; baseline 4447557.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-36-shared-lane/form/seal.html)

**TL;DR.** Letting one cart at a time use the shared road to the depot kept cart centers from ever coming closer than 3.91 units. It cost deliveries: 21 in two minutes instead of 27.

**Question.** Can three carts share one depot approach?

**Summary.** Three farm carts bring food to one depot, and the last stretch of road belongs to all of them. When each cart moved on its own, their centers came within 0.034 units of each other with the depot open, and met exactly when the depot was closed for 30 seconds. A new rule reserves that stretch for one round trip at a time. Under it, the closest pair of centers measured 3.91 units in both schedules, above the goal of three, and every driver delivered again after the depot reopened. With the depot open throughout, deliveries in 120 simulated seconds fell from 27 to 21.

!html(god-mode-36-shared-lane/form/films.html)

<!-- /form:front -->

**Abstract.** Reserving the shared lane for one round trip at a time raised the smallest observed center separation from zero to 3.91 world units under blockage. All drivers delivered after reopening. Open-depot throughput fell from 27 to 21 deliveries in 120 seconds.

**Index Terms.** depot, right of way, freight, throughput

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Three little carts carry food from the farms to one red barn. All three carts use the same last bit of road to the barn. Before, nobody took turns. The carts drove right through each other, as if they were ghosts. So we made a rule. One cart goes in, drops off its food, and comes all the way back out. The others wait at the edge, and the one who has waited longest goes next. Now the carts never touch. But waiting takes time, so less food reaches the barn. (Figs. P1 and P2.)

!html(god-mode-36-shared-lane/form/pass1.html)

**For everyone.** Ira drives the wheat cart, Sol the beans and Mae the squash. Ira and Mae reach the depot from the west, Sol from the east, and the last 17 units of road are shared. The old program moved each cart without looking at the others. The new one stops every loaded cart at a gate. When the lane is empty, the driver who has waited longest goes in, unloads, and keeps the lane until back outside the gate. If the depot is full, the cart inside holds its load and everyone else waits. We ran both rules for two simulated minutes, once with the depot open and once with it closed for the first 30 seconds. Spacing was fixed in both. Deliveries fell in both. (Figs. P3 and P4.)

!html(god-mode-36-shared-lane/form/pass2.html)

**For the engineer.** Each cart i has a center (xᵢ, zᵢ). The test computes the gap g = √((x₁ − x₂)² + (z₁ − z₂)²) for each of 3 pairs on each of 7,200 ticks, 60 to the second, and counts each gap under 3. The controller lets one cart past the gate, which stands a = 17 units of road before the depot. A cart moves at v = 6 units a second, so one turn in the lane lasts T = 2 × a / v = 34 / 6 ≈ 5.67 seconds when the depot accepts at once. In t = 120 seconds the lane has room for about t / T ≈ 21.2 turns, and the test counted 21 deliveries. The lane itself is now the limit. Independent carts had no such limit, and made 27. (Figs. P5 and P6.)

!html(god-mode-36-shared-lane/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-36-shared-lane/form/map1.html)

<!-- /form:map1 -->

Keep cart centers at least three units apart and resume every route after a full depot reopens.

<!-- form:s1 -->

!html(god-mode-36-shared-lane/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-36-shared-lane/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Matched trials | 7,200 ticks at 60 Hz, three drivers |
| Vite 7.3.8 and Chrome | Interface check | 1280 × 800, empty pantry |

<!-- form:s2 -->

!html(god-mode-36-shared-lane/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-36-shared-lane/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1. The control calls the original independent step for each cart. Count each pair below three units once per tick. Test continuous acceptance and rejection for the first 30 seconds [1].

<!-- form:s3 -->

!html(god-mode-36-shared-lane/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-36-shared-lane/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node traffic.test.mjs
```

### B. Change one condition

2. Replace independent movement with shared lane control. Drivers stop 17 path units before the depot. The longest waiting active driver enters first. A returning driver retains access until clear. Repeat both schedules [2].

<!-- form:s4 -->

!html(god-mode-36-shared-lane/form/s4.html)

<!-- /form:s4 -->

<!-- form:b1 -->

!html(god-mode-36-shared-lane/form/b1.html)

<!-- /form:b1 -->

3. Pause Ira inside the lane and let Sol and Mae queue. Separately pause a waiting driver, then resume both. Check position, deliveries and queue recovery [1].

<!-- form:g2 -->

!html(god-mode-36-shared-lane/form/g2.html)

<!-- /form:g2 -->

### C. Verify

4. Run `make test` and command 2. With Vite on port 4173 run command 3. Verify the displayed order and delivery counters [3].

<!-- form:s5 -->

!html(god-mode-36-shared-lane/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/depot.png node traffic.browser.mjs && node freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-36-shared-lane/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Matched 120-second trials**

<!-- form:s6 -->

!html(god-mode-36-shared-lane/form/s6.html)

<!-- /form:s6 -->

| Lane rule and closure | Closest centers | Pair samples below 3 | Deliveries by Ira, Sol, Mae |
|---|---:|---:|---|
| Independent, open | 0.034 | 256 | 14, 8, 5 |
| Queued, open | 3.908 | 0 | 10, 6, 5 |
| Independent, 30 seconds closed | 0 | 4,421 | 12, 6, 5 |
| Queued, 30 seconds closed | 3.908 | 0 | 8, 4, 4 |

![Paused Ira beside the depot approach with amber markers above Sol and Mae](../36-depot.png)

*Fig. 1. The panel lists Sol before Mae. Chrome verified both entrances after Ira resumed.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-36-shared-lane/form/map5.html)

<!-- /form:map5 -->

The exclusion rule trades six open-depot deliveries for clear spacing. Simulation acceptance is unlimited outside the closure. The actual pantry holds twelve meals. The tests cover fixed starts and selected pauses, not all schedules. A driver paused in the lane deliberately blocks traffic. The build passed with the existing chunk warning.

<!-- form:s7 -->

!html(god-mode-36-shared-lane/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-36-shared-lane/form/map6.html)

<!-- /form:map6 -->

The shared lane met the clearance and recovery criteria. Use its delivery counts as a baseline for a future passing bay. Next compare seasonal cistern recharge against manual pulses while keeping the queue rule fixed.

<!-- form:g3 -->

!html(god-mode-36-shared-lane/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each trial ran 7,200 steps at 60 steps a simulated second, from the same start, with all three drivers assigned. Two rules, independent and queued, met two schedules, a depot that always accepts and one that refuses every load for the first 30 seconds. The totals below add the three drivers' counts in Table I.

| Rule and schedule | Closest centers | Pair samples below 3 | Total deliveries |
|---|---|---|---|
| Independent, open | 0.034 | 256 | 27 |
| Queued, open | 3.908 | 0 | 21 |
| Independent, closed 30 s | 0 | 4,421 | 23 |
| Queued, closed 30 s | 3.908 | 0 | 16 |

!html(god-mode-36-shared-lane/form/data.html)

The chart is a replay of the simulated results in Table I, with each trial's three driver counts added together. Nothing here was measured on a real road.

<!-- /form:data -->

## References

[1] [Matched trials](../../traffic.test.mjs)

[2] [Lane controller](../../freight.js)

[3] [Queue interface](../../traffic.browser.mjs) and [delivery regression](../../freight.browser.mjs)
