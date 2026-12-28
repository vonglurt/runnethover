# The Larger Range: Four Times the High Ground and Rivers Running South

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 29. AI record from terrain sampling, simulations and browser captures. Paul proposed the range, windward weather, hillside city and flooded caldera. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a larger range retain water and drain mostly south?”; baseline ff7ece0.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-29-larger-range/form/seal.html)

**TL;DR.** The high ground in the north grew to four times its old size, and 92.4% of the water leaving its three lakes now runs south. The figure belongs to this one weather cycle and to river courses that were drawn by hand.

**Question.** Can a larger range retain water and drain mostly south?

**Summary.** The northern range had 5,211 cells at least 15 units above town. After the uplift it has 20,864, a ratio of 4.004. Moist air now climbs the slopes and drops rain into three mountain lakes, and each lake lets out a share of its water every moment. Over 120 simulated seconds, the two rivers that run south carried 92.4% of the outflow. The old volcanic crater was flooded into Crater Lake, 1,257 cells that touch no road or mine. East City was lifted onto a hillside with all 80 home centers on level pads. After the sky was cleared, the western river kept flowing at a lower rate. The channels were authored, so this is not a forecast of where rivers would form.

!html(god-mode-29-larger-range/form/films.html)

<!-- /form:front -->

**Abstract.** Northern land at least 15 units above town increased from 5,211 to 20,864 cells. In 120 simulated seconds the two southbound rivers carried 92.4% of outflow. Terrain constrains the weather and lake outlines. Channels are authored.

**Index Terms.** orographic rain, caldera, runoff, hillside

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** We made the mountains in the north much, much bigger. Wet air blows in from the sea and bumps into them. It has to climb, and when it climbs, it rains. The rain fills three lakes high up. Each lake is like a tub with a small hole: it keeps some water and lets some out all the time, even after the rain has stopped. Two of the rivers run south, toward the town side, and one little river runs north. Most of the water goes south. (Figs. P1 and P2.)

!html(god-mode-29-larger-range/form/pass1.html)

**For everyone.** Two things were asked of the new range: four times the high ground, and most of its water going south. The first was counted on the island's grid, with the same border and the same height limit before and after. The second was run as a small weather model. Air moves north from the sea. Where the ground rises under it, rain falls, harder on steeper rises. Each of three lakes stores its rain and releases a fraction at every step, so its river keeps flowing after the sky clears. The crater beside them became a lake with no river at all. A first try at 18 units of water ran over the rim, so the level was set at 16.5. (Figs. P3 and P4.)

!html(god-mode-29-larger-range/form/pass2.html)

**For the engineer.** Each lake's catchment has a mean rise r between 0 and 1, taken from how far the ground climbs over 8 cells of northward travel. With humidity u, also 0 to 1, rain falls at the rate R = u × (0.08 + 3 × r). In a step of Δt = 0.1 seconds the store S gains R × Δt, then loses the share 1 − exp(−Δt / 6), about 1.7%, so a lake left alone empties with a time constant of 6 seconds. The books must close: for every lake, water in = water out + water stored. If W, E and N are the total outflows of the west, east and north rivers, the southern share is (W + E) / (W + E + N), which came to 92.4% after 1,200 steps. (Figs. P5 and P6.)

!html(god-mode-29-larger-range/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-29-larger-range/form/map1.html)

<!-- /form:map1 -->

Measure the requested fourfold expansion by highland area. Preserve roads and homes while adding weather, lake storage and a dry caldera rim.

<!-- form:s1 -->

!html(god-mode-29-larger-range/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-29-larger-range/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and water balances | 352 × 272 cells |
| Chrome and Vite 7.3.8 | Interaction | 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-29-larger-range/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root on ff7ece0 count quarter-height samples at least 60 in rows north of z = −26. The original range had 5,211 qualifying cells. Use the same bounds for both trials [1].

<!-- form:s2 -->

!html(god-mode-29-larger-range/form/s2.html)

<!-- /form:s2 -->

### B. Change one condition

2. Extend the northern uplift. Let moist air move north and measure rise across eight cells [2, 3]. Fill three lake stores and release a fraction each tick. A centerline check missed disconnected diagonal rows. Widen each tight bend to overlap its neighbor.

<!-- form:s3 -->

!html(god-mode-29-larger-range/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-29-larger-range/form/b1.html)

<!-- /form:b1 -->

3. Separately lift the city, level its building footprints and adjust streets and residents. Flood the connected crater from its center. An 18-unit trial escaped the rim. Select 16.5 and protect banks [4].

<!-- form:s4 -->

!html(god-mode-29-larger-range/form/s4.html)

<!-- /form:s4 -->

### C. Verify

4. Run `make test` and command 1. With Vite on port 4173 run command 2. Test 1,200 automatic steps of 0.1 seconds, then six dry seconds. Inspect the lake and city views separately [5].

<!-- form:s5 -->

!html(god-mode-29-larger-range/form/s5.html)

<!-- /form:s5 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
CAPTURE=/tmp/ node mountains.browser.mjs && node geology.browser.mjs && node walks.browser.mjs && node smoke.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-29-larger-range/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Geographic checks**

<!-- form:s6 -->

!html(god-mode-29-larger-range/form/s6.html)

<!-- /form:s6 -->

| Condition | Observation | Evidence |
|---|---|---|
| Northern footprint | 4.004 times baseline | [1] |
| Outflow | 92.4% south, all three channels connected, discharge declined after clearing | [1] |
| Caldera | 1,257 cells, no road or mine overlap | [1, 4] |
| City | 80 home centers matched pads. Courthouse 10 units, library 3.5 | [1] |

![Windward mist and rivers on the new northern range](../29-range.png)

*Fig. 1. The rain control exposes mist along rising terrain. The enclosed blue basin west of center is Crater Lake.*

<!-- form:g1 -->

!html(god-mode-29-larger-range/form/g1.html)

<!-- /form:g1 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-29-larger-range/form/map5.html)

<!-- /form:map5 -->

The percentage is specific to this weather cycle and the selected channels. Condensation and storage are simplified. Crater Lake has a fixed level and the irrigation spring remains independent. The build passed with the existing size warning.

<!-- form:s7 -->

!html(god-mode-29-larger-range/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-29-larger-range/form/map6.html)

<!-- /form:map6 -->

The expanded range preserves the tested walking and farm routes. Test the new perpendicular divide for continuous crossings and freight access.

<!-- form:g2 -->

!html(god-mode-29-larger-range/form/g2.html)

<!-- /form:g2 -->

<!-- form:data -->

## Test Data and Simulations

The terrain test counted high cells, traced the three rivers, checked the flooded crater and the 80 home pads, and ran the weather for 1,200 steps of 0.1 seconds. It then set the sky to clear for six seconds and confirmed that the western river was still flowing, but less than before. In Chrome, a second script worked the weather buttons and looked at the lake, the rivers and the city.

| Check | Result |
|---|---|
| High ground, before and after | 5,211 and 20,864 cells |
| Ratio | 4.004 |
| Outflow that ran south | 92.4% |
| Crater Lake | 1,257 cells, level 16.5 |
| City homes on level pads | 80 |
| Courthouse and library heights | 10 and 3.5 units |

!html(god-mode-29-larger-range/form/data.html)

The chart is a simulation: the report's own weather model, run again for this film at the report's commit in automatic weather, for 1,200 steps from empty lakes. It gives the same southern share, 92.4%. It shows the game's rules, not real weather.

<!-- /form:data -->

## References

[1] [Geographic checks](../../terrain.test.mjs)

[2] [Weather and channel model](../../highlands.js)

[3] [National Weather Service on orographic precipitation](https://www.weather.gov/media/owp/oh/hdsc/docs/TM7.pdf#page=66)

[4] [Crater Lake capture](../crater-lake.png)

[5] [Browser sequence](../../mountains.browser.mjs)
