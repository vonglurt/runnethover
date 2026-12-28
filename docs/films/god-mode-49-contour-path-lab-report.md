# The Contour Path: Eight Curves and Supports Cut from 9.57 to 1.67

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 49. AI record from curve trials, terrain sampling and Chrome inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the eastern path follow the hillside?”; baseline 8946f93.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-49-contour-path/form/seal.html)

**TL;DR.** Bending the proposed eastern path along the hillside cut its tallest center support from 9.57 units to 1.67. One outer edge, on a stretch of road that already exists, still hangs five units above the ground, so the path stays a preview.

**Question.** Can the eastern path follow the hillside?

**Summary.** The direct eastern stairs climbed so steeply that parts stood 9.57 units above the ground. Eight curved traverses that follow the slope brought the peak support under the center of the path down to 1.67 units, with the same limit on steepness. The survey then measured both edges. The new approach needed up to 2.55 units of edge support, and the stretch of quartz mine road that it reuses had an edge five units above the ground. The path grew from 58.34 to 123.82 units long. Over 328 simulated departure pairs, the average wait fell from 0.14 to 0.09 seconds, but the walk itself takes longer. Both paths were previews when this report was written, and neither was open in the live game.

!html(god-mode-49-contour-path/form/films.html)

<!-- /form:front -->

**Abstract.** Eight curved traverses reduced peak center support from 9.57 to 1.67 units. An outer edge along the existing quartz path still spans five units. The route remains a preview.

**Index Terms.** contour trails, quartz mine, switchbacks, access scheduling

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** The first plan for a walking path went almost straight up the hill. It was so steep that some of its steps stood on very tall legs. So we tried a different shape. The new path swings left and right across the hill, like a ribbon laid on the slope. It is much longer, but it stays close to the ground, and its legs are short. Then we looked at the sides of the path as well as the middle. One side, on an old piece of road, still hangs out over a big drop. That has to be fixed first. So this path is still only a drawing in the game. (Figs. P1 and P2.)

!html(god-mode-49-contour-path/form/pass1.html)

**For everyone.** Walkers in God Mode climb from High pass to the Caldera rim, the edge of the volcano's lake. A proposed eastern path would keep them away from a proposed cart road. Its first version was short and needed supports as tall as 9.57 units. This version makes eight curved traverses across the slope and joins the quartz mine road closer to the mine. The tallest support under the center fell to 1.67 units. Looking at the edges changed the verdict. Where the path reuses the mine road, its outer edge stood five units above the ground. Waiting for carts was already rare and became slightly rarer, but the path is about twice as long. Neither version is open to walkers. (Figs. P3 and P4.)

!html(god-mode-49-contour-path/form/pass2.html)

**For the engineer.** The path is sampled at 991 points. Each point starts at the ground height h and is raised to a deck height y only where the slope would be too steep: for neighboring points a horizontal distance d apart, y₁ ≥ y₂ − 0.75 × d. The support is s = y − h. A path that climbs more slowly than 0.75 needs no raising, which is why a longer line across the slope lowers s. The edges are sampled 0.425 units to each side, half of the 0.85 width. Points more than two units apart along the path must stay more than 0.85 apart on the map, so the folds do not overlap. The price is length: the extra 123.82 − 58.34 = 65.48 units take about 35.4 seconds at the normal walking speed of 1.85 units a second, while the average wait falls by only 0.05 seconds. (Figs. P5 and P6.)

!html(god-mode-49-contour-path/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-49-contour-path/form/map1.html)

<!-- /form:map1 -->

Reduce support heights while preserving the 0.75 grade cap and access to the rim and quartz branch. Repeat the 328 paired departures from experiment 48.

<!-- form:s1 -->

!html(god-mode-49-contour-path/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-49-contour-path/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Curve sampling | 991 points, 0.85 path width |
| Chrome and Vite 7.3.8 | Route comparison | 1280 × 800 |

<!-- form:s2 -->

!html(god-mode-49-contour-path/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-49-contour-path/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. Run command 1 from the project root. Compare the direct approach joining quartz sample 150 with a longer traverse joining sample 270.

<!-- form:s3 -->

!html(god-mode-49-contour-path/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-49-contour-path/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node mountain-access.test.mjs
```

### B. Change one condition

2. Vary cubic handles to reduce raised spans. A lower centerline solution brought distant path segments within 0.32 units. Widen the bends and require more than 0.85 separation at stations over two path units apart.

<!-- form:s4 -->

!html(god-mode-49-contour-path/form/s4.html)

<!-- /form:s4 -->

3. Sample both edges at offsets of 0.425. Shift the western return away from the ledge after finding a 5.50 cut. Preserve timed terminal crossings and replay at 20 Hz.

### C. Verify

4. Run `make test` and command 2. Start command 3. Run command 4. Toggle Contour walk and Direct stairs under Compare access.

<!-- form:s5 -->

!html(god-mode-49-contour-path/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 4
CAPTURE=/tmp/east2- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-49-contour-path/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Paired route simulations**

| Route | Length | Peak center support | Peak edge support | Mean delay | Scheduled conflicts |
|---|---:|---:|---:|---:|---:|
| Direct | 58.34 | 9.57 | 9.57 | 0.14 s | 0 |
| Contour | 123.82 | 1.67 | 5.00 | 0.09 s | 0 |

The new approach alone needed up to 2.55 edge support. The full route required a maximum sampled cut of 1.95. Minimum simultaneous traveler separation was 4.32 units. Both endpoints and the quartz junction met ground level. Tests, build and browser checks passed.

<!-- form:s6 -->

!html(god-mode-49-contour-path/form/s6.html)

<!-- /form:s6 -->

<!-- form:g2 -->

!html(god-mode-49-contour-path/form/g2.html)

<!-- /form:g2 -->

<!-- form:b1 -->

!html(god-mode-49-contour-path/form/b1.html)

<!-- /form:b1 -->

![Gold contour walk east of the teal cart route with red support warnings](../49-contour.png)

*Fig. 1. The contour preview highlights raised spans above two units.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-49-contour-path/form/map5.html)

<!-- /form:map5 -->

The longer walk adds travel time even though scheduled waits fall. Three lateral samples cannot establish full-width clearance. The five-unit gap occurs on the reused quartz segment. Movement still assumes uninterrupted paired journeys.

<!-- form:s7 -->

!html(god-mode-49-contour-path/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-49-contour-path/form/map6.html)

<!-- /form:map6 -->

Retain both previews. Check the full width at the quartz ledge and reduce the unsupported edge before enabling walking.

<!-- form:g3 -->

!html(god-mode-49-contour-path/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Both versions of the eastern path were measured on the same terrain. Support is the height of the path above the ground, at the center and at sampled points on both edges. The delay comes from the same 328 paired departures as the previous experiment.

| Measurement | Direct | Contour |
|---|---|---|
| Length | 58.34 | 123.82 |
| Peak center support | 9.57 | 1.67 |
| Peak edge support | 9.57 | 5.00 |
| Mean delay | 0.14 s | 0.09 s |
| Scheduled conflicts | 0 | 0 |

!html(god-mode-49-contour-path/form/data.html)

The chart is a replay of the support heights in Table I. They are measurements of proposed lines against the game's terrain. No path was built.

<!-- /form:data -->

## References

[1] [Curves and edge survey](../../mountain-access.js)

[2] [Geometry and replay](../../mountain-access.test.mjs)

[3] [Browser comparison](../../mountain-freight.browser.mjs)
