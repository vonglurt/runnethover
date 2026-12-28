# Crater Lake's Overflow: Four Stored Units and Three Meals after the Rain

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 41. AI record from simulation traces and Chrome gameplay. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can Crater Lake overflow supply rice after a dry spell?”; baseline 82560ad.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-41-crater-overflow/form/seal.html)

**TL;DR.** Fifteen seconds of rain on Crater Lake left 12 units of overflow in a channel. The channel still held them after 45 dry seconds, enough to water three rice terraces and make three meals.

**Question.** Can Crater Lake overflow supply rice after a dry spell?

**Summary.** Crater Lake fills the bowl of an old volcano above three rice terraces. Until now the terraces were watered by a spring that gave four units at every press, rain or no rain. This experiment added a second source that depends on weather. In a simulated trial, 15 seconds of rain put four storm units in the lake and spilled 22.18 over its edge. A channel caught 12 of those, and 10.18 went past it. After 45 clear seconds the lake had lost its storm water, but the channel still held 12. Three releases filled all three beds and made three meals, with three units spilled past the beds. The channel's size and the instant transfer are choices of the game, and no downhill path for the water was shown.

!html(god-mode-41-crater-overflow/form/films.html)

<!-- /form:front -->

**Abstract.** A local catchment retained four storm units above the permanent lake and spilled 22.18 during 15 seconds of rain. The channel retained 12 through 45 clear seconds, enough for three meals. The surface elevation remains fixed.

<!-- form:g1 -->

!html(god-mode-41-crater-overflow/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** caldera, irrigation, runoff, rice terraces

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a lake at the top of an old volcano. Rice grows on big steps down the side. When it rains, the lake fills up, and the extra water spills over the edge. Before, that extra water did nothing for the rice. Now a long ditch catches some of it and keeps it. Then the sun comes out, and no rain falls for a while. The lake loses its extra water. But the ditch still has some. So when the rice is thirsty, the water in the ditch is let go, it runs down the steps, and every step gets a drink. There is enough for three meals of rice. (Figs. P1 and P2.)

!html(god-mode-41-crater-overflow/form/pass1.html)

**For everyone.** The terraces are three beds cut into the side of Crater Lake's rim. Each bed needs three units of water to grow one meal of rice, and water runs from the upper bed to the middle to the lower. In the trial it rains for 15 seconds and then stays clear for 45. The lake keeps the first four units of storm water above its normal level. Anything more spills. The channel takes the next 12 units, and the rest passes by. During the clear spell the lake slowly loses its four units, but the channel does not leak. The player then sends four units at a time to the beds, three times. Nine units stay in the beds and three run off the end. (Figs. P3 and P4.)

!html(god-mode-41-crater-overflow/form/pass2.html)

**For the engineer.** Let I be the storm water that enters, S the storm water in the lake, L the water lost from the lake, and E the spill. Then I = S + L + E at every step. The lake loses up to 0.18 units a second, so after 15 seconds of rain L = 0.18 × 15 = 2.70 and I = 4 + 2.70 + 22.18 = 28.88. The spill divides again: E = C + X, where C is the channel and X the water that passes it, so 22.18 = 12 + 10.18. In clear weather I and E stop. The lake's four units last 4 / 0.18, about 22 seconds, so at 60 seconds S = 0 while C is still 12. The 12 units sent to the beds leave 9 in three beds of 3 and 3 units of spill. Both sums closed to within one hundred-millionth of a unit, at 10 and at 60 steps a second. (Figs. P5 and P6.)

!html(god-mode-41-crater-overflow/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-41-crater-overflow/form/map1.html)

<!-- /form:map1 -->

Supply all three repaired terraces from stored overflow alone and preserve the existing spring controls.

<!-- form:s1 -->

!html(god-mode-41-crater-overflow/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-41-crater-overflow/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Water balance | 10 and 60 steps per second |
| Chrome and Vite 7.3.8 | Game controls | 1280 × 800, three repaired sluices |

<!-- form:g2 -->

!html(god-mode-41-crater-overflow/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-41-crater-overflow/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. At the repository root inspect the spring in [3]. Each press supplied four units independently of rainfall. Northern lake outflow followed separate river channels.

<!-- form:s2 -->

!html(god-mode-41-crater-overflow/form/s2.html)

<!-- /form:s2 -->

### B. Change one condition

2. Add an optional second source. Sample windward lift within 22 units of the caldera center. Apply mountain humidity and drain up to 0.18 storm units per second. Store the first four units in the lake and the next 12 in a channel [1].

<!-- form:s3 -->

!html(god-mode-41-crater-overflow/form/s3.html)

<!-- /form:s3 -->

3. Start empty at both test frequencies. Force Rain for 15 seconds and Clear for 45. Divert four units at a time with all gates open [2].

### C. Verify

4. Run `make test` and command 1. Start command 2. Run command 3 and command 4.

<!-- form:s4 -->

!html(god-mode-41-crater-overflow/form/s4.html)

<!-- /form:s4 -->

<!-- form:b1 -->

!html(god-mode-41-crater-overflow/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
LAKE_CAPTURE=/tmp/terrace.png node geology.browser.mjs
# command 4
node mountains.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-41-crater-overflow/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Cumulative water balance in game units, identical to two decimals at both rates**

<!-- form:s5 -->

!html(god-mode-41-crater-overflow/form/s5.html)

<!-- /form:s5 -->

| Seconds | Lake storm storage | Spill | Channel | Bypass |
|---|---:|---:|---:|---:|
| 15 | 4 | 22.18 | 12 | 10.18 |
| 60 | 0 | 22.18 | 12 | 10.18 |

<!-- form:b2 -->

!html(god-mode-41-crater-overflow/form/b2.html)

<!-- /form:b2 -->

Both balances closed within 0.00000001 units per check. Nine diverted units yielded three meals and three spilled past the beds. Tests, build and browser checks passed.

<!-- form:s6 -->

!html(god-mode-41-crater-overflow/form/s6.html)

<!-- /form:s6 -->

![Three flooded rice terraces below Crater Lake and the disabled diversion button](../41-spill.png)

*Fig. 1. In the separate browser check, lake water refilled all three beds after a spring harvest. The panel records 12 lake units out of 24 total.*

<!-- form:g3 -->

!html(god-mode-41-crater-overflow/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-41-crater-overflow/form/map5.html)

<!-- /form:map5 -->

The catchment is a radial terrain sample. Channel capacity and loss are design choices. Water transfers instantly and the channel retains water without evaporation. The test measures storm storage above the permanent lake. It does not establish a downhill channel path.

<!-- form:s7 -->

!html(god-mode-41-crater-overflow/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-41-crater-overflow/form/map6.html)

<!-- /form:map6 -->

The new source can fund one full harvest after the tested dry interval. Next show the storage change on the water surface and check the shoreline.

<!-- form:g4 -->

!html(god-mode-41-crater-overflow/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The trial started empty, forced the weather to Rain for 15 seconds and then to Clear for 45, and ran at 10 and at 60 steps a second. Both rates gave the same numbers to two decimals. After every step the script checked two sums: water in against lake store, loss and spill, and spill against channel, water used and water that passed by. Then it diverted four units at a time until the channel was empty.

| Where the storm water was | After 15 s of rain | After 45 s more, clear |
|---|---|---|
| Lake store | 4 | 0 |
| Total spill | 22.18 | 22.18 |
| Held in the channel | 12 | 12 |
| Passed by the channel | 10.18 | 10.18 |

!html(god-mode-41-crater-overflow/form/data.html)

The chart is a replay of the simulated results in Table I. The loss of 2.70 units is computed from the rule of 0.18 units a second for 15 seconds; it is not a row of the table. The chart draws 10.18 as 10.2.

<!-- /form:data -->

## References

[1] [Crater storage](../../crater.js)

[2] [Matched weather trials](../../crater.test.mjs)

[3] [Terrace controls](../../mines.js)
