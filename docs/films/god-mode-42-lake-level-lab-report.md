# The Lake Level: How the Lowest Bank Sets High Water

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 42. AI record from terrain samples and Chrome gameplay. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “How far can Crater Lake rise inside its banks?”; baseline 0a6a298.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-42-lake-level/form/seal.html)

**TL;DR.** Crater Lake can rise to 16.50, the height of its lowest bank, and no higher. The game now moves the water between 15.50 and 16.50 as storm water is stored, and at the low end 56 shallow cells of lake bed come out dry.

**Question.** How far can Crater Lake rise inside its banks?

**Summary.** Crater Lake lies in the bowl of an old volcano in the game. An earlier experiment stored up to four units of storm water in it, but the picture never changed: the surface stayed at 16.50, full or empty. This experiment checked every edge of the lake and found that the lowest bank is also 16.50, so that is the highest the water can go without leaving the bowl. The surface now sits at 15.50 with no storm water and climbs 0.25 for each unit stored. In the browser, the depth at the center read 9.25 when full, 9.03 while falling and 8.25 when low, and the lake then refilled. A drop of one unit of height exposed 56 of 1,257 cells. The steady 0.25 per unit is a choice made for the game, not a measured property of the bowl.

!html(god-mode-42-lake-level/form/films.html)

<!-- /form:front -->

**Abstract.** The lowest bank constrained high water to 16.50. A one-unit drawdown exposed 56 shallow cells. Chrome verified the changing center depth, refill and reset. The terrace transfer still lacks a physical path.

<!-- form:g1 -->

!html(god-mode-42-lake-level/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** caldera, storm storage, shoreline, bathymetry

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** A lake is like a bowl of soup. You can pour in more and more, until the soup reaches the lowest part of the edge. Then it runs out. It does not matter how tall the other sides are. The lowest part decides. So the computer went all the way around the lake and looked for the lowest bit of edge. That is as high as the water may go. Before, the lake always looked full, even in dry weather. Now it goes down when the sun shines and up when it rains. When it goes down, you can see brown ground at the edge that was under the water before. The lake never goes empty. (Figs. P1 and P2.)

!html(god-mode-42-lake-level/form/pass1.html)

**For everyone.** The lake is made of 1,257 square cells, each with its own depth of bed. All of them connect, so they share one surface. The program looks at the four neighbors of every lake cell, and any neighbor that is not lake is bank. The lowest bank stands at 16.50. The lake bed itself is never moved, only the water. With no storm water, the surface rests at 15.50. Each unit of storm water raises it by a quarter, and the fourth brings it level with the lowest bank. Shallow cells near the edge turn brown as the water leaves them. The map reads the same waterline, so the depth it reports agrees with the lake on the screen. (Figs. P3 and P4.)

!html(god-mode-42-lake-level/form/pass2.html)

**For the engineer.** Let S be the storm water stored, from 0 to 4 units, and H the height of the surface. Then H = 15.50 + 0.25 × S. At S = 4 this gives H = 15.50 + 1.00 = 16.50, the lowest bank. Depth at a cell is D = H − B, where B is the height of the bed. At the center B = 7.25, so the full lake gives D = 16.50 − 7.25 = 9.25 and the low lake gives D = 15.50 − 7.25 = 8.25. The reading taken while the water fell was 9.03, so H = 7.25 + 9.03 = 16.28 and S = 0.78 / 0.25, about 3.1 units. A cell is bare when B is at or above H. At H = 15.50 that is true for 56 of 1,257 cells, or 4.5 percent. The test compares surface and bed in every cell at S = 0, 1, 2, 3 and 4. (Figs. P5 and P6.)

!html(god-mode-42-lake-level/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-42-lake-level/form/map1.html)

<!-- /form:map1 -->

Make the storage measured in experiment 41 visible without flooding rim trails. Keep survey depths consistent with the rendered lake.

<!-- form:s1 -->

!html(god-mode-42-lake-level/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-42-lake-level/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain check | 1,257 connected cells |
| Three 0.180.0 and Chrome | Rendering | 1280 × 800, local Vite 7.3.8 |

<!-- form:g2 -->

!html(god-mode-42-lake-level/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-42-lake-level/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the repository root inspect [1]. The previous surface stayed at 16.50. Sample the four neighbors of every lake cell outside the flooded set. The lowest bank also measured 16.50.

<!-- form:s2 -->

!html(god-mode-42-lake-level/form/s2.html)

<!-- /form:s2 -->

### B. Change one condition

2. Retain the original bed and move the water surface by 0.25 per stored unit from 15.50 to 16.50. Sample the higher of bed and water at each cell. Update the map readout and highlights from that same waterline [2].

<!-- form:s3 -->

!html(god-mode-42-lake-level/form/s3.html)

<!-- /form:s3 -->

3. Run Rain, Clear and Rain again. Read the map at (−50, −57) above the 7.25 bed and reset after refill.

<!-- form:b1 -->

!html(god-mode-42-lake-level/form/b1.html)

<!-- /form:b1 -->

### C. Verify

4. Run `make test` and command 1. Start command 2. Run command 3 and command 4 [3].

<!-- form:s4 -->

!html(god-mode-42-lake-level/form/s4.html)

<!-- /form:s4 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
CAPTURE=/tmp/low-water.png node waterline.browser.mjs
# command 4
node mountains.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-42-lake-level/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Lake elevations and measured center depths**

<!-- form:s5 -->

!html(god-mode-42-lake-level/form/s5.html)

<!-- /form:s5 -->

| State | Elevation | Map depth |
|---|---:|---:|
| Full | 16.50 | 9.25 |
| Falling sample | 16.28 | 9.03 |
| Low | 15.50 | 8.25 |

<!-- form:b2 -->

!html(god-mode-42-lake-level/form/b2.html)

<!-- /form:b2 -->

![Exposed brown shoreline around the low lake between the mines](../42-low-water.png)

*Fig. 1. Clear weather drained storm storage while the permanent lake remained visible.*

<!-- form:g3 -->

!html(god-mode-42-lake-level/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-42-lake-level/form/map5.html)

<!-- /form:map5 -->

All tests and the build passed. The intermediate reading depends on pointer timing. The map background shows the full footprint and the pointer reports current depth. The linear storage scale is a gameplay choice. The upper bed at 16.50 has no gravity head at full lake level. The rim rises above 20 on the central crossing.

<!-- form:s6 -->

!html(god-mode-42-lake-level/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-42-lake-level/form/map6.html)

<!-- /form:map6 -->

Keep the high-water limit. Test a covered crossing and a mechanical lift to reach the upper rice bed without cutting through the walking trail.

<!-- form:g4 -->

!html(god-mode-42-lake-level/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Two checks were made. A script set the storm store to 0, 1, 2, 3 and 4 units and back down, and compared the surface with the bed in all 1,257 cells each time. It also confirmed that no lake cell lies on a trail and that every bank is at least 16.50 high. Then a script in the Chrome browser played the game. It made rain until the lake was full, cleared the sky, read the depth at the center of the map as the water fell, waited for the low level, and made rain again. Each depth in the table is its elevation minus the bed at 7.25.

| State | Surface height | Bed at the center | Depth on the map |
|---|---|---|---|
| Full | 16.50 | 7.25 | 9.25 |
| Falling | 16.28 | 7.25 | 9.03 |
| Low | 15.50 | 7.25 | 8.25 |

!html(god-mode-42-lake-level/form/data.html)

The chart is a replay of the simulated results in Table I. The falling value depends on the instant the pointer reached the map, so another run would show a slightly different number between 8.25 and 9.25.

<!-- /form:data -->

## References

[1] [Terrain and waterline](../../terrain.js)

[2] [Lake rendering](../../mountain-view.js)

[3] [Browser checks](../../waterline.browser.mjs)
