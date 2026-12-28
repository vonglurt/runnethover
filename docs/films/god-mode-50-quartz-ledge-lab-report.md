# The Quartz Ledge: Surveying the Whole Tread, Not Just Its Edges

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 50. AI record from terrain intersections and Chrome gameplay. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the quartz ledge support the full stair width?”; baseline f22e168.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-50-quartz-ledge/form/seal.html)

**TL;DR.** Widening the quartz mine shelf by five cells closed a drop of five units under its outer edge. The largest gap under the full width is now 0.277 units. The eastern stairs that would join it are still a proposal and need up to 2.58 units of support.

**Question.** Can the quartz ledge support the full stair width?

**Summary.** An earlier survey sampled the quartz mine road at its center and edges and found a five-unit drop under one edge. Denser sampling found another gap, of 5.5 units. Raising the grading radius of the road from 1.05 to 1.14 units added five road cells, from 470 to 475, and closed both. The survey itself also changed. Instead of sampling points, it cuts each step against every terrain cell it touches and measures the height gap at each corner that results. By that method the largest gap on the quartz road is 0.277 units, over 83 cells, in both directions. The complete eastern proposal still shows a gap of 2.581 units. The wider shelf is part of the live game. The eastern stairs are not.

!html(god-mode-50-quartz-ledge/form/films.html)

<!-- /form:front -->

**Abstract.** A wider quartz shelf reduced the largest measured gap on the mine approach to 0.277 units. The survey now clips the entire sloping tread against each terrain cell. The separate eastern proposal still requires support of up to 2.58 units.

**Index Terms.** voxel terrain, polygon clipping, mine roads, trail width

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a narrow shelf on the side of the mountain, and a path runs along it to the quartz mine. We had checked the middle of the path and its two sides, at some spots. One side hung out over a big drop. So we made the shelf a little wider, and the drop went away. We also changed how we check. If you only poke the ground here and there, you can miss a hole between the pokes. So now we look at every bit of ground under every step. This shelf is fixed in the real game. The new stairs that might lead to it are still only a plan. (Figs. P1 and P2.)

!html(god-mode-50-quartz-ledge/form/pass1.html)

**For everyone.** In God Mode, walkers carry ore from the quartz mine, on the mountain's eastern side, to the foundry at the volcano's rim. Part of that road runs along a ledge, and a proposed new stair would join it. An earlier check found that the ledge was too narrow: the path's outer edge hung five units above the ground. Five more cells of road fixed it. The second change was to the measurement. Samples say what is true at the points you pick. The new survey divides each step along the lines of the terrain grid and checks the corners of each piece, so nothing is skipped. Walkers still delivered their ore after the change. The stair beyond the ledge remains a proposal, with gaps of its own. (Figs. P3 and P4.)

!html(god-mode-50-quartz-ledge/form/pass2.html)

**For the engineer.** A cell becomes road when its center lies within a radius r of the path's center line. A step reaches w / 2 to each side, where w = 0.85 is its width, and the center of the cell below its edge can be a further half diagonal away, √2 / 2 ≈ 0.707. So full cover needs a radius of at least 0.425 + 0.707 = 1.132, and the old radius of 1.05 fell short. The new radius is 1.14. For the survey, each step is a flat, sloping rectangle. It is clipped to each unit square it touches, which leaves a polygon. Inside one square the ground is level and the step is a plane, so the gap y − g, where y is the step's height and g the ground's, is largest and smallest at the polygon's corners. Checking the corners therefore checks every point of the step. (Figs. P5 and P6.)

!html(god-mode-50-quartz-ledge/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-50-quartz-ledge/form/map1.html)

<!-- /form:map1 -->

Resolve the ledge drop without moving the mine junction or changing lake banks. Confirm that ore still reaches the foundry.

<!-- form:s1 -->

!html(god-mode-50-quartz-ledge/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-50-quartz-ledge/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain tests | 0.85 tread width, 0.03 overlap per end |
| Chrome and Vite 7.3.8 | Navigation and capture | 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-50-quartz-ledge/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root inspect the quartz route from experiment 49. The earlier edge test found a five-unit drop. A denser diagnostic sampling each segment at ten intervals across 35 lateral offsets found an additional 5.5-unit gap at (−33, −41).

<!-- form:s2 -->

!html(god-mode-50-quartz-ledge/form/s2.html)

<!-- /form:s2 -->

<!-- form:g1 -->

!html(god-mode-50-quartz-ledge/form/g1.html)

<!-- /form:g1 -->

### B. Change one condition

2. Increase the quartz grading radius from 1.05 to 1.14, covering half a tread plus a voxel half diagonal. Retain the curve and existing exclusions. The road count rose from 470 to 475 cells.

<!-- form:s3 -->

!html(god-mode-50-quartz-ledge/form/s3.html)

<!-- /form:s3 -->

<!-- form:g2 -->

!html(god-mode-50-quartz-ledge/form/g2.html)

<!-- /form:g2 -->

3. Clip each projected tread against every overlapping unit square and evaluate elevation gaps at the resulting vertices [1]. Check the complete quartz path in both directions and the proposed eastern route separately.

### C. Verify

4. Run `make test` and command 1. Start command 2. Run command 3 and command 4.

<!-- form:s4 -->

!html(god-mode-50-quartz-ledge/form/s4.html)

<!-- /form:s4 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
CAPTURE=/tmp/width- node mountain-freight.browser.mjs
# command 4
node mine-walk.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-50-quartz-ledge/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Full tread after widening**

| Segment | Cells touched | Maximum gap | Maximum cut |
|---|---:|---:|---:|
| Entire quartz path | 83 | 0.277 | 0.277 |
| Reused quartz segment in contour trial | 75 | 0.268 | 0.266 |
| Complete contour proposal | 262 | 2.581 | 2.005 |

All quartz cells were road or reserved ground. Neither route crossed rice or lake cells. Four ore trips supplied one sluice repair. Tests, browser checks and build passed.

<!-- form:s5 -->

!html(god-mode-50-quartz-ledge/form/s5.html)

<!-- /form:s5 -->

<!-- form:b1 -->

!html(god-mode-50-quartz-ledge/form/b1.html)

<!-- /form:b1 -->

![Contour trial with full-width support figures and red warnings east of the lake](../50-width.png)

*Fig. 1. The reused quartz ledge clears the two-unit warning threshold. Red marks remaining elevation differences on the proposed approach.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-50-quartz-ledge/form/map5.html)

<!-- /form:map5 -->

The initial diagnostic was a sampled estimate. The new method covers planar tread surfaces and excludes side rails, headroom and moving limbs. Only the existing quartz shelf changed in the live terrain.

<!-- form:s6 -->

!html(god-mode-50-quartz-ledge/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-50-quartz-ledge/form/map6.html)

<!-- /form:map6 -->

Keep the widened shelf. Simulate foundations for the eastern stairs before introducing the route to walkers.

<!-- form:g3 -->

!html(god-mode-50-quartz-ledge/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

After the shelf was widened, the full-width survey ran on the quartz road in both directions and on the proposed eastern route. A gap is space under a step. A cut is ground that stands higher than the step.

| Segment | Cells touched | Maximum gap | Maximum cut |
|---|---|---|---|
| Entire quartz path | 83 | 0.277 | 0.277 |
| Reused quartz segment | 75 | 0.268 | 0.266 |
| Complete contour proposal | 262 | 2.581 | 2.005 |

!html(god-mode-50-quartz-ledge/form/data.html)

The chart is a replay of measurements in Sections III and IV, made on the game's terrain. The first two bars are sampled estimates and the third is the full-width method, so they differ in method as well as in terrain.

<!-- /form:data -->

## References

[1] [Tread clipping](../../stair-width.js)

[2] [Route tests](../../mountain-access.test.mjs)

[3] [Ore delivery check](../../mine-walk.browser.mjs)
