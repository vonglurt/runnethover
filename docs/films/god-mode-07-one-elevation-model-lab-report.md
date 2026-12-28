# One Elevation Model: Terrain, Road Cuts and the Map from a Single Grid

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 7. AI-written development record from Paul’s terrain brief and browser and model tests. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can terrain, road cuts and the map share one elevation model?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-07-one-elevation-model/form/seal.html)

**TL;DR.** One grid of 95,744 stored heights now draws the island, its survey map and its data export, so they cannot disagree. Two edits followed by two undos gave back every height exactly.

**Question.** Can terrain, road cuts and the map share one elevation model?

**Summary.** The island of God Mode had mountains made of separate props. This experiment replaced them with one grid, 352 by 272 columns, that stores a single top height for each. The drawn land, the survey map and the exported file all read that grid. The highest column stands 57.75 units above town, and a mountain road cut into the western slope covers 933 cells. In a model test, two edits followed by two undos restored the whole grid. The road is drawn and protected, but nothing here shows that a loaded cart could drive it, so the carts stayed in the lowlands.

!html(god-mode-07-one-elevation-model/form/films.html)

<!-- /form:front -->

<!-- form:update -->

**Update, 16 December 2026.** The western summit described here was later replaced by a volcanic caldera, and the mountain road was redrawn. The grid, its quarter-unit steps and its undo remain. See Three Ores, God Mode report 27.

<!-- /form:update -->

**Abstract.** A 352 × 272 column grid drives the terrain mesh, survey map and CSV. The summit reaches 57.75 units. Two edits followed by two undos restored the complete height array in a model test.

**Index Terms.** Voxels, height fields, terrain editing, contour mapping.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** The island is made of tall stacks of blocks, standing side by side. One big list says how tall each stack is. When the computer draws the island, it reads the list. When it draws the map, it reads the same list. So if you push the ground up, the picture changes and the map changes too. They can never tell you two different things. You can also change your mind. Press Undo, and each stack goes back to just how tall it was before. (Figs. P1 and P2.)

!html(god-mode-07-one-elevation-model/form/pass1.html)

**For everyone.** Think of the island as a sheet of graph paper, 352 squares by 272. Each square holds one number, the height of the ground there. The game builds the visible land from those numbers, the survey map colors its squares from them, and the export writes them to a file. A player with the Sculpt tool changes the numbers, not the picture. The program remembers what each stroke changed, so Undo can put the old numbers back. Some squares are protected: the mountain road and the settled middle of the island, with its town and farms. One number a square also sets a limit. A cliff can be drawn, but a cave cannot. (Figs. P3 and P4.)

!html(god-mode-07-one-elevation-model/form/pass2.html)

**For the engineer.** The grid is W = 352 columns wide and H = 272 rows deep, so it stores W × H = 95,744 heights in one array h. The column in row r and place c sits at index i = r × W + c, and its elevation is y = h / 4, because heights are whole numbers of quarter units. The brush reaches R = 3 columns. A column whose center lies at distance d from the click, with d < R, moves by 6 × (1 − d / R) quarter units, rounded up, so at most 1.5 units. Each edit saves pairs of index and old height. Undo writes the last list back, so any run of edits undone in reverse order restores h exactly. The test compared all 95,744 entries. (Figs. P5 and P6.)

!html(god-mode-07-one-elevation-model/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-07-one-elevation-model/form/map1.html)

<!-- /form:map1 -->

Replace individual mountain props with connected slopes. Verify that a map selection reaches a known elevation and that sculpting preserves the mountain road.

<!-- form:s1 -->

!html(god-mode-07-one-elevation-model/form/s1.html)

<!-- /form:s1 -->

## II. Equipment

<!-- form:map2 -->

!html(god-mode-07-one-elevation-model/form/map2.html)

<!-- /form:map2 -->

Same Mac and browser as Report 06. Node executes deterministic terrain tests. Three.js displays 32 × 32 cell chunks. The grid stores heights in quarter-unit increments [1].

<!-- form:s2 -->

!html(god-mode-07-one-elevation-model/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-07-one-elevation-model/form/map3.html)

<!-- /form:map3 -->

1. Generate an irregular coastline, a ridge from sixty overlapping peak influences, a western summit and lower rolling ground. Carve alternating arcs into the western slope to reach an elevation of 53 units. Protect the road mask.

<!-- form:s3 -->

!html(god-mode-07-one-elevation-model/form/s3.html)

<!-- /form:s3 -->

2. Run command 1. Verify that all 80 added home centers rest at zero and every trail sample falls within the road mask. Record the peak and number of road cells.

<!-- form:g1 -->

!html(god-mode-07-one-elevation-model/form/g1.html)

<!-- /form:g1 -->

The mask confirms where the road was drawn. It cannot establish whether a loaded cart can negotiate each turn. We therefore kept the existing delivery routes in the lowlands.

<!-- form:g2 -->

!html(god-mode-07-one-elevation-model/form/g2.html)

<!-- /form:g2 -->

<!-- form:b1 -->

!html(god-mode-07-one-elevation-model/form/b1.html)

<!-- /form:b1 -->

3. Open Map. The first preview overlapped two labels and had dim controls. Remove the duplicate label and increase button contrast. Hover near the summit and select land. The survey camera reported 57.50 at the selected point. Compare a neighboring cell with the maximum before interpreting a difference as an error.

<!-- form:s4 -->

!html(god-mode-07-one-elevation-model/form/s4.html)

<!-- /form:s4 -->

4. Select Sculpt. Click a slope, switch to Lower, click again and choose Undo twice. Compare the complete initial and restored arrays in the test. The browser rebuilds affected chunks and refreshes map and export data after each operation [2].

<!-- form:s5 -->

!html(god-mode-07-one-elevation-model/form/s5.html)

<!-- /form:s5 -->

```sh
# command 1
node terrain.test.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-07-one-elevation-model/form/map4.html)

<!-- /form:map4 -->

| Measurement | Result |
|---|---:|
| Stored cells | 95,744 |
| Maximum elevation | 57.75 |
| Mountain road cells | 933 |
| Columns changed on each browser test click | 24 |
| Undo operations to restore baseline | 2 |

<!-- form:s6 -->

!html(god-mode-07-one-elevation-model/form/s6.html)

<!-- /form:s6 -->

![North-up island contour map](../06-map.jpg)

*Fig. 1. Five-unit contour intervals and the highlighted switchbacks.*

![Editing the summit](../08-sculpt.jpg)

*Fig. 2. The brush modifies exposed columns around the summit.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-07-one-elevation-model/form/map5.html)

<!-- /form:map5 -->

One top height per column permits stepped cuts and fills. Caves and overhangs require additional volume data. The brush covers the northern and southern undeveloped bands. The model protects the settled middle and mountain road. The waterfall and paddy water remain decorative. Reopening the game resets terrain. The CSV captures ground heights only.

<!-- form:s7 -->

!html(god-mode-07-one-elevation-model/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-07-one-elevation-model/form/map6.html)

<!-- /form:map6 -->

The geometry and export share one editable array. Next measure maximum grade between adjacent road cells and minimum turning radius before allowing carts onto the climb.

<!-- form:g3 -->

!html(god-mode-07-one-elevation-model/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The terrain test ran in Node on the same code that draws the island. It checked that every trail sample lies in the road mask and that all 80 added home centers rest at zero, then compared the complete starting and restored arrays. The brush count comes from clicks in the browser.

| Measurement | Result |
|---|---|
| Grid | 352 × 272 columns |
| Stored cells | 95,744 |
| Maximum elevation | 57.75 units |
| Survey reading beside it | 57.50 units |
| Mountain road cells | 933 |
| Columns changed by each click | 24 |
| Undos to restore the start | 2 |

!html(god-mode-07-one-elevation-model/form/data.html)

The chart is not a simulation. It plots heights from the baseline elevation file the report saved, along one row of the grid, every eighth column plus the summit itself.

<!-- /form:data -->

## References

[1] [Elevation model](../../terrain.js) and [baseline CSV](../caldera-keep-heights.csv)

[2] [Terrain renderer and contour map](../../atlas.js) and [tests](../../terrain.test.mjs)
