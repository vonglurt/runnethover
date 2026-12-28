# The Western Rim: Two Ledges, Two Ores, and the Walk to the Foundry

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 34. AI record from route samples, stock checks and a Chrome capture. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a walker supply the foundry from the western rim?”; baseline 38a80a6.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-34-western-rim/form/seal.html)

**TL;DR.** Yes, for two of the three ores. Two new ledges let a walker carry copper and iron from the western mines to the foundry at the crater rim, and each lot was counted once. The quartz mine in the east still had no path.

**Question.** Can a walker supply the foundry from the western rim?

**Summary.** The mountain trail used to end at the Caldera rim, the edge of the volcano's lake basin. Two ledges now continue west, 31.18 units to the iron mine and 13.13 more to the copper mine, and they stay off the lake. The walking network grew to 16 stops, and all 34 directed walks passed. A walker packs one lot of ore at a time and unloads it at the rim. Two trips brought one copper lot and one iron lot to the foundry, leaving five of six copper and three of four iron in the ground. A second pickup and a second unloading were both refused. Crater Lake kept its 1,257 wet cells. In the browser the walker skipped from stop to stop, so travel time was not measured, and direct mining from a menu still works.

!html(god-mode-34-western-rim/form/films.html)

<!-- /form:front -->

<!-- form:update -->

**Update, 16 December 2026.** The missing eastern path was added later the same day, 15 December 2026. Ore from all three mines, carried on foot, then supplied one complete repair: see A Complete Repair, entry 35 of the laboratory notebook.

<!-- /form:update -->

**Abstract.** Two graded ledges extended the network to 16 stops. Both ores arrived at the foundry in separate trips, and all 34 directed walks passed. Crater Lake retained 1,257 wet cells. The eastern quartz vein still requires menu access.

<!-- form:b1 -->

!html(god-mode-34-western-rim/form/b1.html)

<!-- /form:b1 -->

**Index Terms.** mine access, terrain grading, ore inventory, walking

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** High on a volcano there are two mines. One has copper and one has iron. Down the path, at the edge of the crater, there is a foundry, a workshop that melts metal. Before, there was no path from the mines to the workshop. So we cut two ledges into the side of the mountain, like long shelves. Now a person can walk to a mine, put one load of rock in a pack, walk back, and put it down at the workshop. The pack holds only one load. When a load is taken from the mine, the mine has one less, and the workshop gets it only when the person puts it down. (Figs. P1 and P2.)

!html(god-mode-34-western-rim/form/pass1.html)

**For everyone.** In God Mode, ore repairs the gates that water the rice terraces, and the foundry that works it stands at the Caldera rim. The mines held copper and iron, but ore could only be taken from a menu. This work carried the walking trail on from the rim, west to the iron mine and around it to the copper mine. The ledges were cut after the lake's banks had been marked, so the water could not spill onto them. The walker's pack holds one lot. The mine's stock falls when the lot is packed, and the foundry's stock rises only when it is unloaded at the rim. Two trips showed both ores arriving and the mines left with exactly one lot less each. (Figs. P3 and P4.)

!html(god-mode-34-western-rim/form/pass2.html)

**For the engineer.** For each ore, let R be the lots left in the mine, C the lots in the pack and F the lots at the foundry. Packing needs an empty pack and R > 0, and turns (R, C, F) into (R − 1, 1, F). Unloading needs C = 1 and turns (R, 1, F) into (R, 0, F + 1). Neither step changes the sum, so R + C + F = N, where N is the starting stock: 5 + 0 + 1 = 6 for copper and 3 + 0 + 1 = 4 for iron. A second pickup fails because the pack is full, and a second unloading fails because it is empty. The copper mine is 31.18 + 13.13 = 44.31 units from the rim, so a round trip is 88.62 units, about 48 seconds at the normal walking speed of 1.85 units a second. (Figs. P5 and P6.)

!html(god-mode-34-western-rim/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-34-western-rim/form/map1.html)

<!-- /form:map1 -->

Reach both western portals on dry ground, debit each packed lot once and credit it only when unloaded at the rim.

<!-- form:s1 -->

!html(god-mode-34-western-rim/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-34-western-rim/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and inventory tests | 0.025-unit sample interval |
| Vite 7.3.8 and Chrome | Walking and delivery | 1280 × 800, empty pack |
| Western deposits | Shared stock | Six copper and four iron lots |

<!-- form:s2 -->

!html(god-mode-34-western-rim/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-34-western-rim/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root inspect command 1. The mountain path ended at the rim. Both western deposits already had level entrance pads.

<!-- form:s3 -->

!html(god-mode-34-western-rim/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-34-western-rim/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
git show 38a80a6:walks.js
```

### B. Change one condition

2. Extend the route west from the rim to iron and around the outside of the iron entrance to copper. Grade cubic paths after marking the crater banks, preserving the existing roads and pads [1].

<!-- form:s4 -->

!html(god-mode-34-western-rim/form/s4.html)

<!-- /form:s4 -->

3. Pack one lot and try a second pickup. Return to the rim and attempt two unloads. Verify stock, capacity and rejection of duplicate credit [2].

### C. Verify

4. Run `make test` and command 2. With Vite on port 4173 run command 3. The browser uses the signpost skip control for travel. The movement tests step through every route [2, 3].

<!-- form:s5 -->

!html(god-mode-34-western-rim/form/s5.html)

<!-- /form:s5 -->

<!-- form:g2 -->

!html(god-mode-34-western-rim/form/g2.html)

<!-- /form:g2 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/mine-walk.png node mine-walk.browser.mjs && node walks.browser.mjs && node geology.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-34-western-rim/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Western visits**

<!-- form:s6 -->

!html(god-mode-34-western-rim/form/s6.html)

<!-- /form:s6 -->

| Observation | Result | Evidence |
|---|---|---|
| Rim to iron, iron to copper | 31.18 and 13.13 world units | [1] |
| Route samples | Both directions passed. No wet sample within the tested half-unit offsets | [2] |
| Two trips | One copper and one iron credited. Five copper and three iron remained | [2, 3] |
| Regression checks | Stable entry, three sluices and reset passed | [3] |

![Walker carrying copper at the upper western mine with five lots remaining](../34-copper-trail.png)

*Fig. 1. Packing a copper lot changes the stock shown at the portal. The footer directs the walker back to the rim.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-34-western-rim/form/map5.html)

<!-- /form:map5 -->

The sampled checks cover terrain and portal centers. They cannot establish clearance against every rendered prop. The menu still provides direct mining. The production build passed with its existing bundle size warning.

<!-- form:s7 -->

!html(god-mode-34-western-rim/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-34-western-rim/form/map6.html)

<!-- /form:map6 -->

The western route supplies the foundry. Add an eastern quartz approach, then use carried electrum to trade for tin and verify a repair supplied entirely by walking trips.

<!-- form:g3 -->

!html(god-mode-34-western-rim/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The route test stepped along each ledge every 0.025 units in both directions and looked for wet ground within half a unit. The stock test packed each ore, tried a second pickup, unloaded, and tried to unload again. A browser then made one copper trip and one iron trip.

| Measurement | Result |
|---|---|
| Rim to iron mine | 31.18 units |
| Iron mine to copper mine | 13.13 units |
| Stops and directed walks | 16 and 34 |
| Copper lots left | 5 of 6 |
| Iron lots left | 3 of 4 |
| Lots credited at the foundry | 1 copper, 1 iron |
| Crater Lake | 1,257 wet cells kept |

!html(god-mode-34-western-rim/form/data.html)

The chart is a replay of the stock counts in Sections II and IV, from one browser journey in the game. The walker used the skip control between stops, so the chart says nothing about time.

<!-- /form:data -->

## References

[1] [Terrain and approach curves](../../terrain.js)

[2] [Walking and inventory checks](../../walks.test.mjs)

[3] [Browser ore delivery](../../mine-walk.browser.mjs), [trail regression](../../walks.browser.mjs) and [irrigation](../../geology.browser.mjs)
