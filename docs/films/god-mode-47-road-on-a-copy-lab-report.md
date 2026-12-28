# A Road Tried on a Copy: Two Rice Cells Saved, the Terrain Cleared

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 47. AI record from isolated terrain trials and Chrome gameplay. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the proposed cart deck fit without cutting rice terraces?”; baseline 475deab.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-47-road-on-a-copy/form/seal.html)

**TL;DR.** On a copy of the terrain, reshaping the ground under a proposed cart road cleared all 499 uphill and 484 downhill terrain warnings without cutting a rice bed. Overlap with the walking trail grew, so carts stay off the mountain.

**Question.** Can the proposed cart deck fit without cutting rice terraces?

**Summary.** The proposed mountain cart road first ran into the hillside and, at its upper exit, reached two protected rice cells. Moving one curve handle by one unit made the exit straighter and missed both. The trial then shaped a copy of the terrain to fit the road. Of 344 sampled cells, 169 were cut and 87 were filled, and every sampled contact between cart and ground was gone in both directions. Warnings on the walking corridor rose by 111 in each direction, to 1,988 uphill and 1,991 downhill. The road still crosses places where people walk, and the support points are geometry only. The live terrain did not change, and the live game still has no mountain freight.

!html(god-mode-47-road-on-a-copy/form/films.html)

<!-- /form:front -->

**Abstract.** The original rim apron reached two protected cells. A straighter exit avoided both. Grading a terrain copy cleared all sampled cart body contacts. Trail overlap increased, so live freight remains disabled.

**Index Terms.** earthworks, mountain road, clearance, irrigation

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** We want a road for carts up the mountain, but the hill is in the way in some places, and there are rice beds we must not dig up. So we made a copy of the hill to practice on. First we bent the end of the road a little, so it missed the rice. Then, on the copy, we dug away the bumps and filled in the dips under the road. The pretend cart could go up and down without touching the ground. But people walk there too, and the road still gets in their way. So the real hill stays as it is, and no carts go up. (Figs. P1 and P2.)

!html(god-mode-47-road-on-a-copy/form/pass1.html)

**For everyone.** An earlier survey had drawn a road with wider turns for farm carts, floating over the hillside as a plan. This trial asked what the ground would have to become to hold it. At the top, the first plan touched two cells of the rice terraces, the flooded beds on the mountainside. A straighter exit avoided them. The program then copied the terrain, lowered or raised each cell under the road, and checked a loaded cart both ways. The lake and its banks, the rice, the mine pads and the water lift were off limits. On the copy, all sampled contacts with the ground disappeared. The check for walkers got slightly worse, because the revised road overlaps more of the walking trail. That is why the plan stays a plan. (Figs. P3 and P4.)

!html(god-mode-47-road-on-a-copy/form/pass2.html)

**For the engineer.** Each cell is one unit square, and its height is stored in quarter units. The model finds m, the lowest point of the deck surface over the cell, and sets the new ground g to m − 0.08, rounded down to a quarter unit; 0.08 is the allowance for the deck's underside. The change in a cell is c = g − g₀, where g₀ is the old height. A negative c is a cut and a positive c is a fill. Summed over the cells, the cuts remove 82.75 cubic units and the fills add 32, so 82.75 − 32 = 50.75 cubic units are left over. The cells add up as 169 cut + 87 filled + 88 unchanged = 344. The support points come in 85 pairs under the wheels. The widest gap is 1.88 units, inside the limit of two. (Figs. P5 and P6.)

!html(god-mode-47-road-on-a-copy/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-47-road-on-a-copy/form/map1.html)

<!-- /form:map1 -->

Clear the loaded cart in both directions while preserving the live terrain, lake banks, rice beds and water lift.

<!-- form:s1 -->

!html(god-mode-47-road-on-a-copy/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-47-road-on-a-copy/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry trials | Quarter-unit voxels, 2,521 stations per direction |
| Chrome and Vite 7.3.8 | Survey preview | 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-47-road-on-a-copy/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the repository root run command 1. Experiment 46 found 499 uphill and 484 downhill terrain warnings. Extend both ends by 1.6 units for stopped carts. The original exit reached a paddy lip and growing bed.

<!-- form:s2 -->

!html(god-mode-47-road-on-a-copy/form/s2.html)

<!-- /form:s2 -->

<!-- form:g1 -->

!html(god-mode-47-road-on-a-copy/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node mountain-freight.test.mjs
```

### B. Change one condition

2. Move the final Bézier handle from (−54, −34) to (−54, −33). Repeat the apron check. Grade a fresh height copy to the lowest sampled deck underside in each cell. Exclude the lake, adjacent banks, reserved cells, rice and conduit [1].

<!-- form:s3 -->

!html(god-mode-47-road-on-a-copy/form/s3.html)

<!-- /form:s3 -->

3. Fit paired support points at the wheel offsets. A 1.9 centerline spacing produced an outside gap of 2.30. Reduce the spacing threshold to 1.55 and check each track against a two-unit game limit.

### C. Verify

4. Run `make test` and command 2. Start command 3. Run command 4 and inspect Caldera → Cart survey → Preview road → Trial earthworks.

<!-- form:s4 -->

!html(god-mode-47-road-on-a-copy/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 4
CAPTURE=/tmp/cuts- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-47-road-on-a-copy/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Proposed route on existing ground versus revised route on graded copy**

| Sample warnings | Existing uphill | Trial uphill | Existing downhill | Trial downhill |
|---|---:|---:|---:|---:|
| Terrain | 499 | 0 | 484 | 0 |
| Walking corridor | 1,877 | 1,988 | 1,880 | 1,991 |

Of 344 sampled cells, 169 required cuts and 87 required fill. Removal totaled 82.75 cubic units and fill totaled 32. The 85 support pairs had a maximum gap of 1.88 and maximum rise of 0.51 rounded up. The original height array stayed identical.

<!-- form:s5 -->

!html(god-mode-47-road-on-a-copy/form/s5.html)

<!-- /form:s5 -->

<!-- form:g2 -->

!html(god-mode-47-road-on-a-copy/form/g2.html)

<!-- /form:g2 -->

<!-- form:b1 -->

!html(god-mode-47-road-on-a-copy/form/b1.html)

<!-- /form:b1 -->

![Trial road through the caldera with orange cuts and blue fill around the rice terraces](../47-earthworks.png)

*Fig. 1. The revised rim exit ends above the upper paddy. Cream cells need no height change.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-47-road-on-a-copy/form/map5.html)

<!-- /form:map5 -->

Tests, build and Chrome navigation passed. The trial combines grading with an exit adjustment. Support points describe geometry only. Walker checks use existing profiles and cannot establish access on rebuilt terrain. The live game retains its original trails.

<!-- form:s6 -->

!html(god-mode-47-road-on-a-copy/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-47-road-on-a-copy/form/map6.html)

<!-- /form:map6 -->

Keep the straight exit for comparison. Test timed access against a separated walking path before integrating the deck.

<!-- form:g3 -->

!html(god-mode-47-road-on-a-copy/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The loaded cart was swept over 2,521 stations in each direction, first along the proposed road on the existing ground, then along the revised road on the graded copy. A station gives a warning when a sampled part of the cart could meet the ground, or the space that a walker on the trail could occupy.

| Sample warnings | Existing ground | Graded copy |
|---|---|---|
| Terrain, uphill | 499 | 0 |
| Terrain, downhill | 484 | 0 |
| Walking corridor, uphill | 1,877 | 1,988 |
| Walking corridor, downhill | 1,880 | 1,991 |

!html(god-mode-47-road-on-a-copy/form/data.html)

The chart draws the counts in Section IV again; the 88 unchanged cells are 344 − 169 − 87. They come from a geometry trial on a copy of the terrain. No road was dug in the live game.

<!-- /form:data -->

## References

[1] [Trial grading and supports](../../mountain-works.js)

[2] [Protection and clearance tests](../../mountain-freight.test.mjs)

[3] [Browser survey](../../mountain-freight.browser.mjs)
