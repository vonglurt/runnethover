# Wider Turns: Seven Sections Pass and the Rice Beds Stay Clear

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 45. AI record from route comparisons and Chrome inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can wider turns clear the rice beds?”; baseline e262826.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-45-wider-turns/form/seal.html)

**TL;DR.** Yes, on paper. A proposed road 1.92 units wide passed the cart's wheel checks in all seven sections, both ways, and its overlap with rice beds fell from 17 cells to zero. It is a preview: no road was built and no cart uses it.

**Question.** Can wider turns clear the rice beds?

**Summary.** The mountain walking trail failed a farm cart in four of its seven sections. This trial drew a separate road with wider turns and surveyed it with the same cart and the same limits. All seven sections passed in both directions. The smallest turning radius rose from 1.56 to 3.67 units, the steepest grade fell from 33.3% to 23.0%, and the largest height gap across an axle fell from 4.00 units to 0.053. The first version touched 17 rice cells; a narrower road with a shifted return touched none. The proposal still shares 232 of its 338 cells with existing roads and would need cuts up to 6.44 units deep. It checks wheels only. The terrain and the routes in the game did not change.

!html(god-mode-45-wider-turns/form/films.html)

<!-- /form:front -->

**Abstract.** A proposed 1.92-unit deck passed the seven wheel surveys in both directions. Sampled overlap with paddy cells fell from 17 to zero during design. Existing roads share 232 cells with the proposal. The preview leaves terrain and active routes unchanged.

<!-- form:b1 -->

!html(god-mode-45-wider-turns/form/b1.html)

<!-- /form:b1 -->

**Index Terms.** Bézier curves, switchbacks, rice terraces, wheel clearance

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Farm carts could not go up the mountain, because the path turned too sharply. So we drew a new road with big, round turns. There was one more thing to look out for. Rice grows in beds beside the path, and a road must not run over the rice. Our first drawing did touch some beds. We made the road a little thinner and moved one part over, and then it touched none. A pretend cart rolled up and down the drawing, and all its wheels stayed on. But it is still a drawing. In some places the hill is in the way, and nobody has dug anything. (Figs. P1 and P2.)

!html(god-mode-45-wider-turns/form/pass1.html)

**For everyone.** An earlier survey showed that a farm cart cannot follow the mountain trail in God Mode: the hairpins are too tight and the last stretch is too uneven. This trial kept the two ends of the climb and drew a new road between them, as a smooth surface laid over the hill on the map. Long runs across the slope are joined by wide half-circle turns, and the climb is spread evenly along each section. The same cart was surveyed on it, up and down, and every section passed. The rice terraces and the lake were kept clear. What remains is the hillside. The drawing passes through hills in some places and floats above the ground in others, so it stays a preview. (Figs. P3 and P4.)

!html(god-mode-45-wider-turns/form/pass2.html)

**For the engineer.** Each half turn is two quarter circles, each drawn as a cubic Bézier curve. For a quarter circle of radius r, the two handles have length k = 0.5523 × r, which keeps the curve very close to a true circle. Within a section, the height is y = a + (b − a) × s / L, where a and b are the heights at its two ends, s is the distance traveled and L is the section's length. The grade is then (b − a) / L all along the section, so it has no steep spots. The surface is sampled at 2,521 stations, with 21 points across its 1.92 unit width. A cart passes where the radius is at least 3.4, the grade at most 25% and the axle gap at most 0.25. The proposal's worst values are 3.67, 23.0% and 0.053. (Figs. P5 and P6.)

!html(god-mode-45-wider-turns/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-45-wider-turns/form/map1.html)

<!-- /form:map1 -->

Keep the approach endpoints and meet experiment 44’s cart limits without crossing lake or paddy cells.

<!-- form:s1 -->

!html(god-mode-45-wider-turns/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-45-wider-turns/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Survey | 2,521 stations, four wheel contacts |
| Chrome and Vite 7.3.8 | Preview | 1280 × 800 |

<!-- form:s2 -->

!html(god-mode-45-wider-turns/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-45-wider-turns/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1. The original path fails sections 2, 4, 6 and 7.

<!-- form:s3 -->

!html(god-mode-45-wider-turns/form/s3.html)

<!-- /form:s3 -->

```sh
# command 1
node mountain-freight.test.mjs
```

### B. Change one condition

2. Replace the surveyed surface with a virtual deck [1]. Join contour runs with paired quarter-circle cubics and distribute elevation by distance within each section.

<!-- form:s4 -->

!html(god-mode-45-wider-turns/form/s4.html)

<!-- /form:s4 -->

3. The initial two-unit strip touched 17 paddy borders. Narrow it to 1.92 and bring the eastern return toward z = −26.6 before reaching the fields. Sample 21 offsets across the deck per station. Compare the same cart in both directions [2].

<!-- form:g1 -->

!html(god-mode-45-wider-turns/form/g1.html)

<!-- /form:g1 -->

### C. Verify

4. Run `make test` and command 2. Start command 3 and run command 4. Cycle through both sets of sections and return to walking.

<!-- form:s5 -->

!html(god-mode-45-wider-turns/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 4
CAPTURE=/tmp/deck2- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-45-wider-turns/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Extremes over the uphill route**

<!-- form:s6 -->

!html(god-mode-45-wider-turns/form/s6.html)

<!-- /form:s6 -->

| Measurement | Trail | Proposal |
|---|---:|---:|
| Passing sections | 3/7 | 7/7 |
| Minimum radius | 1.56 | 3.67 |
| Maximum grade | 33.3% | 23.0% |
| Largest axle height gap | 4.00 | 0.053 |
| Stations with wheels off route | 41 | 0 |

![Gold eastern turn and turquoise road preview below Crater Lake](../45-road.png)

*Fig. 1. Caldera → Cart survey → Preview road. Section four is highlighted through the terrain.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-45-wider-turns/form/map5.html)

<!-- /form:map5 -->

Tests, browser checks and build passed. Of 338 sampled cells, 232 already carry roads. No samples touched a paddy or lake cell. Maximum terrain differences indicate up to 6.44 units of cutting and 1.69 of fill. The overlay draws through hills and assumes short end aprons. Sampled wheels cannot establish body or pedestrian clearance.

<!-- form:s7 -->

!html(god-mode-45-wider-turns/form/s7.html)

<!-- /form:s7 -->

<!-- form:g2 -->

!html(god-mode-45-wider-turns/form/g2.html)

<!-- /form:g2 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-45-wider-turns/form/map6.html)

<!-- /form:map6 -->

Keep the proposal in survey mode. Sweep the loaded cart and driver against terrain and walking paths before placing supports or enabling deliveries.

<!-- form:g3 -->

!html(god-mode-45-wider-turns/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The trail and the proposal were surveyed with the same cart at 2,521 stations in each direction. The table gives the worst values going up. The proposal was measured on its own smooth surface, not on the ground beneath it.

| Measurement | Trail | Proposal |
|---|---|---|
| Passing sections | 3 of 7 | 7 of 7 |
| Minimum radius | 1.56 | 3.67 |
| Maximum grade | 33.3% | 23.0% |
| Largest axle height gap | 4.00 | 0.053 |
| Stations with wheels off route | 41 | 0 |

!html(god-mode-45-wider-turns/form/data.html)

The chart is a replay of the radii in Table I, with the target from the earlier survey. They are measurements of a drawn road. No cart was driven and no road was built.

<!-- /form:data -->

## References

[1] [Proposed deck](../../mountain-deck.js)

[2] [Comparison tests](../../mountain-freight.test.mjs)

[3] [Preview navigation](../../mountain-freight.browser.mjs)
