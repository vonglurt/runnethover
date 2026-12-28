# South Cape: 4,769 New Cells and Every Northern Height Unchanged

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 11. Written by AI from terrain comparisons and browser trials. Paul requested continued implementation. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the island grow without moving the settlements?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-11-south-cape/form/seal.html)

**TL;DR.** The island gained a southern cape with a lake and a grass oval. A cell-by-cell check against a saved copy found all 67,232 heights north of the work unchanged.

**Question.** Can the island grow without moving the settlements?

**Summary.** The cape turned 4,769 cells of ocean into something else: land, beach or lake. It fits inside the island's existing grid of 352 by 272 cells, and everything north of the line Z = 55, towns, farms and mountains included, kept its exact height. The first attempt drowned 11 cells of the old coast; after a correction, none were lost. Two level loops, one around Willow Lake and one around a grass oval, are ready as riding paths. Fern, the game's horse, does not go there yet. Riding still happens in a separate small ring, and the checks do not cover hooves, obstacles or tight turns.

!html(god-mode-11-south-cape/form/films.html)

<!-- /form:front -->

**Abstract.** South Cape added 4,769 non-ocean cells within the existing grid. All 67,232 elevations north of the change matched the saved terrain. The lake and oval have level corridors. Riding still takes place in the separate ring.

**Index Terms.** Terrain generation, coastline, regression testing, camera travel

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Our island needed more room for horses to run. So we added a new piece at the bottom, like gluing more sand onto a sand castle. It has a lake with a path around it, and a big grassy field with a path around that. But when you add to a sand castle, you can bump the part you already built. So we kept a picture of the old island, and afterward we checked every little square. The old town, the farms and the mountain were all exactly where they were. On the first try, we got a bit of old beach wet, and we fixed it. (Figs. P1 and P2.)

!html(god-mode-11-south-cape/form/pass1.html)

**For everyone.** The island is a grid of square cells, and each holds one height. Before the work, all 95,744 heights were saved in a file, and the file matched the game with no differences. The rule was simple: change nothing north of the line Z = 55, which lies just south of the farms. South of it, a flat area was laid out with Willow Lake, a grass oval and a lane joining them. Around it, the new coast blends into the old one. The first blend lowered 11 old cells below the sea. The repair was to compare old and new heights in that band and keep whichever was higher. (Figs. P3 and P4.)

!html(god-mode-11-south-cape/form/pass2.html)

**For the engineer.** Let x and z be a cell's position, and let e be its distance from the spine of the cape, a segment 84 units long at z = 88. Then e = √(u² + (z − 88)²), where u is how far x lies beyond the ends of the segment, at 42 on each side. For e under 31 the ground is level. From 31 to 41 it rolls and slopes to the sea, and each cell off the central lane takes the larger of its old height and its new one. Past 41 nothing changes. The sea is at −1.25 and the lake at −0.5. The test then compares N = 352 × (136 + 55) = 67,232 northern cells exactly, and samples each loop at 3 radii and 720 angles. (Figs. P5 and P6.)

!html(god-mode-11-south-cape/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-11-south-cape/form/map1.html)

<!-- /form:map1 -->

Reserve space for mounted travel while preserving settled terrain, the graded mountain road and existing navigation [1].

<!-- form:s1 -->

!html(god-mode-11-south-cape/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-11-south-cape/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Terrain checks | 352 × 272 cells, quarter-unit heights |
| Chrome, Playwright Core 1.56.1 | Travel trial | Fresh 1280 × 800 page |
| Original elevation CSV [1] | Control | 95,744 samples |

<!-- form:s2 -->

!html(god-mode-11-south-cape/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-11-south-cape/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root use `npm ci` and `make web` for a clean build. This run reused dependencies and care.wasm. Before editing, compare the saved CSV with the generated heights divided by four. There were zero mismatches.

<!-- form:s3 -->

!html(god-mode-11-south-cape/form/s3.html)

<!-- /form:s3 -->

2. Keep the grid and all terrain north of Z = 55 fixed. Extend the southern coast around two level loops [2].

### B. Change one condition

3. Run `make test`. The first blend submerged 11 existing coastal cells. Keep the higher elevation in the outer transition band and repeat. Sample three radii at 720 angles for each loop. Attempt sculpting in the lake, infield and central lane [3].

<!-- form:s4 -->

!html(god-mode-11-south-cape/form/s4.html)

<!-- /form:s4 -->

<!-- form:b1 -->

!html(god-mode-11-south-cape/form/b1.html)

<!-- /form:b1 -->

4. Start command 1. Run `node smoke.mjs` and command 2. Reload for a fresh world.

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/cape-view.png node cape.browser.mjs
```

### C. Verify

5. Widen the overview after the first capture cropped the oval. Repeat the cape browser trial, checking the four stops, stable, village and old town [4].

<!-- form:s5 -->

!html(god-mode-11-south-cape/form/s5.html)

<!-- /form:s5 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-11-south-cape/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Terrain comparison [3]**

<!-- form:s6 -->

!html(god-mode-11-south-cape/form/s6.html)

<!-- /form:s6 -->

| Measure | Cells |
|---|---:|
| Unchanged north of expansion | 67,232 |
| Ocean converted to non-ocean | 4,769 |
| Non-ocean lost after correction | 0 |
| Lake surface | 1,045 |

![South Cape with Willow Lake, the central lane, stable and grass oval](../12-south-cape.png)

*Fig. 1. The overview shows the reserved paths and striped infield south of the farms.*

<!-- form:g1 -->

!html(god-mode-11-south-cape/form/g1.html)

<!-- /form:g1 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-11-south-cape/form/map5.html)

<!-- /form:map5 -->

The lake is a colored surface in the elevation grid. The sampled lanes were level, but the checks omit hoof placement, obstacles and rider turning clearance. The travel trial covers selected destinations. The baseline CSV remains unchanged for future comparisons.

<!-- form:s7 -->

!html(god-mode-11-south-cape/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-11-south-cape/form/map6.html)

<!-- /form:map6 -->

For P1 item 7, place Fern on the cape and walk from the stable to a lookout and shore. Check the path for terrain gaps and collisions before increasing speed.

<!-- form:g2 -->

!html(god-mode-11-south-cape/form/g2.html)

<!-- /form:g2 -->

<!-- form:data -->

## Test Data and Simulations

The terrain test ran in Node. It compared every height with the saved file, counted cells that had stopped or started being ocean, sampled both loops and the central lane for level ground, and tried the sculpting tool on the lake, the oval and the lane, where it must do nothing. Chrome then visited the four new stops and three older places. The last table row counts samples: 3 radii times 720 angles for each loop.

| Measure | Result |
|---|---|
| Northern heights compared | 67,232, all unchanged |
| Ocean cells changed to non-ocean | 4,769 |
| Old cells lost, first try | 11 |
| Old cells lost, after the fix | 0 |
| Lake surface | 1,045 cells |
| Level samples on each loop | 2,160 |

!html(god-mode-11-south-cape/form/data.html)

The chart is a count made for this film, not a simulation of play: non-ocean cells in every fourth row, from the saved file and from the game's terrain at this report's commit. At row 100, for example, the island was 64 cells wide before and 162 with the cape. Counted over all rows, the two lines differ by 4,769 cells. A second count shows that 210 of the lake's 1,045 cells had been ocean; the rest replaced old ground.

<!-- /form:data -->

## References

[1] [Baseline CSV](../caldera-keep-heights.csv)

[2] [Cape layout](../../cape.js) and [terrain](../../terrain.js)

[3] [Terrain tests](../../terrain.test.mjs)

[4] [Travel test](../../cape.browser.mjs)
