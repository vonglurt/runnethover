# The Furrow: More Water in the Middle, Less for the Whole Bed

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 21. Written by AI from conservation checks and browser trials. Paul requested continued implementation and lab reports. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Does a furrow improve water delivery to the whole bed?”; baseline bae4e31.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-21-furrow/form/seal.html)

**TL;DR.** Digging a furrow nearly doubled the water at the crop it aimed for, from 4.45 to 8.37 units. The three-crop bed as a whole fell from 13.22 to 8.54, because the two side crops were left almost dry.

**Question.** Does a furrow improve water delivery to the whole bed?

**Summary.** A small sealed plot in the game sends 120 units of water down a slope toward three crops. Moving three stones out of the way raised the total at the three crops from 11.23 to 13.22 units after 40 steps. Tilling a furrow down the middle then raised the center crop from 4.45 to 8.37, but the soil dug out was banked on both sides and the total for the bed fell to 8.54. So the furrow helped its target and not the bed. Nothing leaked: every run kept all 120 units of water, 924 units of soil and three stones. The plot is a test apart from the island, and no crop growth was modeled.

!html(god-mode-21-furrow/form/films.html)

<!-- /form:front -->

**Abstract.** After moving three stones, tilling increased the center cell’s water from 4.45 to 8.37 units but reduced the total for the three-cell bed from 13.22 to 8.54. The closed plot retained all 120 water units, 924 soil units and three stones.

<!-- form:g1 -->

!html(god-mode-21-furrow/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** Runoff, conservation, fixed-point simulation

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Three little plants grow at the bottom of a small hill. Water is poured out at the top. Three stones are in the way. When the stones are moved, more water reaches all three plants. Then a ditch is dug straight down the middle, to bring water to the middle plant. The middle plant gets a lot of water, almost twice as much as before. But the dirt from the ditch is piled up on both sides, so the two plants next to it get almost nothing. Add up all three plants, and they have less water than they had before the ditch. Helping one plant was not the same as helping them all. (Figs. P1 and P2.)

!html(god-mode-21-furrow/form/pass1.html)

**For everyone.** This plot is a small model inside the game, 11 cells wide and 7 deep, sloping down to the front. Every run pours the same 120 units of water on three cells at the back and lets it run downhill for 40 steps. Then the water in three front cells, the crop bed, is read. With the stones in place the bed held 11.23 units. With the stones stacked in a back corner it held 13.22. Tilling lowers a row of six center cells and piles that soil on the cells beside them. The center crop went from 4.45 to 8.37, and the bed as a whole dropped to 8.54. A player who read only the center crop would call the furrow a success. (Figs. P3 and P4.)

!html(god-mode-21-furrow/form/pass2.html)

**For the engineer.** Let h be the surface height of a cell: its soil, plus 9 for each stone, plus its water w. For each neighbor with a lower surface g, the cell sends (h − g) × k, where k is the smaller of one eighth and w / D, and D is the sum of the drops to all lower neighbors. The second limit means a cell never sends more than it has, and equal drops get equal shares. Amounts are whole numbers of 256ths of a unit, so nothing is lost to rounding. Tilling takes 6 units from each of 6 cells and adds 3 to each of 12, and both come to 36, so soil stays at 924. After 40 steps the bed is B = M + N, the center crop plus its two neighbors: 13.22 = 4.45 + 8.77 before tilling, and 8.54 = 8.37 + 0.17 after. (Figs. P5 and P6.)

!html(god-mode-21-furrow/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-21-furrow/form/map1.html)

<!-- /form:map1 -->

Test whether the same water supply can be redirected by moving solid material. Compare the intended target with its two neighbors.

<!-- form:s1 -->

!html(god-mode-21-furrow/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-21-furrow/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Numeric trial | 11 × 7 sealed grid, 256 subdivisions per water unit |
| Chrome and Playwright Core 1.56.1 | UI trial | 1280 × 800 |

<!-- form:g2 -->

!html(god-mode-21-furrow/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-21-furrow/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` for a fresh checkout. This run reused installed packages and care.wasm. Run `make test` [1].

<!-- form:s2 -->

!html(god-mode-21-furrow/form/s2.html)

<!-- /form:s2 -->

2. Supply the three rear cells with 40 units each. Compute downhill transfers from the previous surface and cap combined outflow at the available water. An early whole-unit trial gave unequal edge readings on a symmetric slope. Use proportional fixed-point transfers so equally low neighbors receive equal shares.

### B. Change one condition

3. Repeat 40 steps after moving each stone to the upper corner. Then lower six center cells by six units each and put three units on each neighboring bank. Reset water between runs and check totals at every step [2].

<!-- form:s3 -->

!html(god-mode-21-furrow/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-21-furrow/form/b1.html)

<!-- /form:b1 -->

4. Start command 1. Separately run command 2 followed by `node smoke.mjs`.

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/water-plot.png node runoff.browser.mjs
```

### C. Verify

5. Compare the displayed front bed after each run. New plot restores the original configuration. Run command 3 for the production check.

<!-- form:s4 -->

!html(god-mode-21-furrow/form/s4.html)

<!-- /form:s4 -->

```sh
# command 3
node_modules/.bin/vite build
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-21-furrow/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Water after 40 transfers, in plot units [2]**

<!-- form:s5 -->

!html(god-mode-21-furrow/form/s5.html)

<!-- /form:s5 -->

| Condition | Center | Three-cell bed including center |
|---|---:|---:|
| Original | 3.71 | 11.23 |
| Stones stacked | 4.45 | 13.22 |
| Stacked and tilled | 8.37 | 8.54 |

<!-- form:b2 -->

!html(god-mode-21-furrow/form/b2.html)

<!-- /form:b2 -->

![Tilled plot with the stones stacked and three front crop markers](../22-runoff.png)

*Fig. 1. The white center marker identifies the crop aligned with the furrow. A single water color initially obscured depth differences, so the final view darkens deeper water.*

<!-- form:g3 -->

!html(god-mode-21-furrow/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-21-furrow/form/map5.html)

<!-- /form:map5 -->

Chrome matched all three displayed bed totals. The harvest regression and test suite passed. Vite reported a bundle size warning. The raised banks concentrate water in one cell at the expense of the adjacent crops. The result describes a fixed time in a separate sealed plot. No roots, infiltration, evaporation or crop yield are modeled. Island terrain remains unchanged.

<!-- form:s6 -->

!html(god-mode-21-furrow/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-21-furrow/form/map6.html)

<!-- /form:map6 -->

Use both target and neighboring readings when judging drainage. Next return to the orchard and trace a delivered meal to a specific source before varying worker proficiency.

<!-- form:g4 -->

!html(god-mode-21-furrow/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Each shape of the plot was run for 40 steps from the same 120 units of water. The test counted water, soil and stones after every step, and checked that the original plot stayed the same on its left and right sides. Chrome then ran the plot in the game and showed the same three bed totals.

| Shape of the plot | Center crop | Two side crops | Whole bed |
|---|---|---|---|
| Original, stones in the way | 3.71 | 7.52 | 11.23 |
| Stones stacked | 4.45 | 8.77 | 13.22 |
| Stacked and tilled | 8.37 | 0.17 | 8.54 |

!html(god-mode-21-furrow/form/data.html)

The chart is a replay of the simulated results in Table I, with numbers above ten drawn to one decimal place. The side-crop column is the bed total minus the center crop. The flow rule is a simple game model, not a measurement of real soil.

<!-- /form:data -->

## References

[1] [Flow rules](../../runoff.js) and [plot rendering](../../field-view.js)

[2] [Conservation checks](../../runoff.test.mjs) and [browser trial](../../runoff.browser.mjs)
