# The Passing Bay: Three More Deliveries from One Place to Wait

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 38. AI record from matched fleet runs and a browser traffic trial. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can an eastern passing bay improve depot throughput?”; baseline 2fa41cd.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-38-passing-bay/form/seal.html)

**TL;DR.** A marked waiting bay on the eastern road raised deliveries from 21 to 24 in two simulated minutes, with the carts never closer than before. With the depot closed for the first 30 seconds, they rose from 16 to 19.

**Question.** Can an eastern passing bay improve depot throughput?

**Summary.** Three farm carts take turns on the road to one depot, and taking turns keeps them apart but costs time. This experiment added one optional bay, eight units east of the depot, where Sol's bean cart can wait while a cart from the west drives away. In 120 simulated seconds the three drivers delivered 24 loads instead of 21. When the depot refused every load for the first 30 seconds, they delivered 19 instead of 16. The smallest distance between cart centers stayed at 3.91 units in both comparisons, above the limit of three. Mae, on the longest road, gained nothing. A separate run, with late starts, pauses and a bay that kept opening and closing, also kept its spacing.

!html(god-mode-38-passing-bay/form/films.html)

<!-- /form:front -->

**Abstract.** An optional bay raised open-depot deliveries from 21 to 24 in two minutes. With a 30-second blockage, deliveries rose from 16 to 19. The smallest measured separation stayed at 3.91 units in both comparisons.

**Index Terms.** freight, passing bay, clearance, throughput

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Three carts bring food to one barn. They already take turns, so they never bump. But taking turns is slow, because each cart must drive all the way out before the next one starts. So we painted a little parking spot close to the barn, on the side where Sol comes from. Now Sol can wait right there. As soon as the cart from the other side has backed off a little, Sol rolls in. Nobody bumps, and more food gets to the barn. (Figs. P1 and P2.)

!html(god-mode-38-passing-bay/form/pass1.html)

**For everyone.** Ira drives the wheat cart and Mae the squash; both come from the west and share one road. Sol brings beans from the east, alone. Before, every cart waited 17 units from the depot until the lane was empty. Now the player can open a bay eight units from the depot on Sol's side. Sol may enter once the cart from the west has unloaded and gone eight units back along its own road, because the two are then on different branches. Ira and Mae still wait at the old gate, since a cart waiting any closer would block the one coming out. Ira and Sol gained loads; Mae did not. In the earlier report, taking turns had cost six loads with the depot open, 27 down to 21. The bay won back three of them. (Figs. P3 and P4.)

!html(god-mode-38-passing-bay/form/pass2.html)

**For the engineer.** A turn in the lane lasts T = 2 × a / v, where a is the distance from the gate to the depot and v = 6 units a second is the speed of a cart. At the old gate a = 17, so T = 34 / 6 ≈ 5.67 seconds. From the bay, Sol's distance is b = 8, so Sol's turn lasts 16 / 6 ≈ 2.67 seconds, three seconds less. Sol's turn can also begin while a western cart covers its last a − b = 9 units, an overlap of up to 9 / 6 = 1.5 seconds. Every tick the test measures the gap g between each pair of centers and requires g ≥ 3; the smallest was 3.91. Closing the bay mid-approach never moves a cart backward. (Figs. P5 and P6.)

!html(god-mode-38-passing-bay/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-38-passing-bay/form/map1.html)

<!-- /form:map1 -->

Beat the single-lane result while maintaining three units of separation and preserving service for every driver after closure.

<!-- form:s1 -->

!html(god-mode-38-passing-bay/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-38-passing-bay/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Matched schedules | 7,200 ticks at 60 Hz |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, three assigned carts |
| Existing depot | Control | Single lane, 17-unit approach |

<!-- form:s2 -->

!html(god-mode-38-passing-bay/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-38-passing-bay/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1. With the bay closed, compare immediate acceptance with a depot that rejects every delivery for 30 seconds [1].

<!-- form:s3 -->

!html(god-mode-38-passing-bay/form/s3.html)

<!-- /form:s3 -->

```sh
# command 1
node traffic.test.mjs
```

### B. Change one condition

2. Enable an eight-unit staging point on the eastern road. Leave the western gate at 17 units because two drivers share that branch. Admit a waiting driver when the opposite cart has returned eight units from the depot [2].

<!-- form:s4 -->

!html(god-mode-38-passing-bay/form/s4.html)

<!-- /form:s4 -->

<!-- form:b1 -->

!html(god-mode-38-passing-bay/form/b1.html)

<!-- /form:b1 -->

3. Repeat each schedule. Separately stagger assignments, pause drivers and switch modes in transit. Check that no vehicle jumps backward and measure pairwise spacing on every tick.

<!-- form:g1 -->

!html(god-mode-38-passing-bay/form/g1.html)

<!-- /form:g1 -->

### C. Verify

4. Run `make test` and command 2. With Vite on port 4173 run command 3. Pause Ira, inspect the queue, resume and close the bay while Sol enters. Check all three delivery counters [3].

<!-- form:s5 -->

!html(god-mode-38-passing-bay/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/bay.png node bay.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-38-passing-bay/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Deliveries over 120 seconds**

<!-- form:s6 -->

!html(god-mode-38-passing-bay/form/s6.html)

<!-- /form:s6 -->

| Schedule | Ira | Sol | Mae | Total |
|---|---:|---:|---:|---:|
| Single lane | 10 | 6 | 5 | 21 |
| Bay | 12 | 7 | 5 | 24 |
| Single lane, blocked | 8 | 4 | 4 | 16 |
| Bay, blocked | 9 | 6 | 4 | 19 |

![Sol waiting between marked posts east of the depot while Ira is paused and Mae waits west](../38-bay.png)

*Fig. 1. Amber markers identify the waiting carts. Sol is first in the displayed queue.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-38-passing-bay/form/map5.html)

<!-- /form:map5 -->

The bay improves traffic by allowing two carts to occupy separate branches at once. The staggered run delivered 8, 4 and 3 crates with no spacing violation. These are selected schedules with an accepting depot after reopening. The village pantry still has a twelve-meal limit. The build passed with its existing chunk warning.

<!-- form:s7 -->

!html(god-mode-38-passing-bay/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-38-passing-bay/form/map6.html)

<!-- /form:map6 -->

The optional bay met the throughput and clearance targets. Keep single-lane operation as the control. Next compare one and two cisterns against the same clustered rain schedule.

<!-- form:g2 -->

!html(god-mode-38-passing-bay/form/g2.html)

<!-- /form:g2 -->

<!-- form:data -->

## Test Data and Simulations

Each run lasted 7,200 steps, at 60 steps a simulated second, with all three drivers assigned from the same start. The bay was closed, then open, and the depot either accepted every load or refused them all for the first 30 seconds. Spacing was measured for every pair on every step.

| Schedule | Ira | Sol | Mae | Total |
|---|---|---|---|---|
| Single lane | 10 | 6 | 5 | 21 |
| Bay | 12 | 7 | 5 | 24 |
| Single lane, blocked | 8 | 4 | 4 | 16 |
| Bay, blocked | 9 | 6 | 4 | 19 |

!html(god-mode-38-passing-bay/form/data.html)

The chart is a replay of the totals in Table I, which come from a simulation of the freight model. The schedules were chosen in advance, so they do not show what the bay would do in every game.

<!-- /form:data -->

## References

[1] [Traffic trials](../../traffic.test.mjs)

[2] [Approach controller](../../freight.js)

[3] [Browser trial](../../bay.browser.mjs)

### Follow-up · Default controls

The original command 4 check passed on the development server and on a local production preview at port 4191. Both runs verified the queue, restart and all deliveries with the bay closed.

<!-- form:g3 -->

!html(god-mode-38-passing-bay/form/g3.html)

<!-- /form:g3 -->

```sh
# command 4
node traffic.browser.mjs
```
