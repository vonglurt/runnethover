# Three Districts: One Ridge, Thirty Walks, and a Farm Moved West

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 30. AI record from the terrain model, route tests and Chrome. Paul proposed a T-shaped chain separating town, city and farm. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a transverse range separate three districts and preserve travel?”; baseline 1fe9e3c.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-30-three-districts/form/seal.html)

**TL;DR.** A new ridge now divides the island into a town, a city and a farm belt, and every road across it still works. All 30 walks passed, and Mae delivered from a farm that moved west.

**Question.** Can a transverse range separate three districts and preserve travel?

**Summary.** A ridge was added that runs south from the northern mountains, with a shorter spur between the town and the farms. East City moved 34 units east to stand behind it, and the squash fields and the depot moved west, clear of its path. Two low openings, Wind Pass and Mill Gap, carry the footpaths. All 30 directed walks between 14 stops passed, the three freight routes stayed on flat ground, and all three delivered. The ridge was drawn by hand, not grown by any simulated geology, and nothing here tests where rain falling on it would go.

!html(god-mode-30-three-districts/form/films.html)

<!-- /form:front -->

**Abstract.** An axial ridge now extends south from the northern range. East City moved 34 units east and the depot and squash fields moved west. Thirty directed walks completed and Mae delivered from the new farm. The relief is authored. Catchment behavior on the new divide remains untested.

**Index Terms.** transverse ridge, mountain pass, farm freight, terrain camera

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** The island had a town, a city and some farms, all sitting close together. We wanted each to feel like its own place. So we put a long wall of mountains between them. But people still need to visit each other, and food still has to reach the barn. So we left two low doors in the wall. One goes from the town to the city. One goes down to the farms. Then we sent walkers through both doors, both ways, and they all arrived. (Figs. P1 and P2.)

!html(god-mode-30-three-districts/form/pass1.html)

**For everyone.** The ridge runs south from the northern range, between Old Town on its west side and East City on its east. A shorter spur stands between the town and the farms to its south. The city's five neighborhoods moved together, 34 units east, and their roads were joined up again. The squash field and the depot would have been buried, so both moved west. Walkers cross from town to city over Wind Pass, and reach the farms through Mill Gap. The first try put a step one unit high in the path, and a peak hid the walker from the camera. Both were fixed. Mae, who drives the squash cart, then delivered from the new field. (Figs. P3 and P4.)

!html(god-mode-30-three-districts/form/pass2.html)

**For the engineer.** Three checks turn "still usable" into numbers. For walking, the path height y is sampled every δ = 0.05 units along the trail, and a forward and a backward sweep enforce y(d + δ) ≥ y(d) − δ in each direction, so no step climbs more than one unit for each unit walked. For freight, a one-way trip measures L = 16 + |x − X|, where x is the field's position from west to east and X is the depot's. With X = −32, wheat at −42, beans at 0 and squash at −84 give 26, 48 and 68 units, and every sampled height on them is 0. For the mountains, 21,101 cells now count as high ground, 4.05 times the first range's 5,211. (Figs. P5 and P6.)

!html(god-mode-30-three-districts/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-30-three-districts/form/map1.html)

<!-- /form:map1 -->

Give each district a distinct setting and keep the two crossings, three freight routes and riding loops usable.

<!-- form:s1 -->

!html(god-mode-30-three-districts/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-30-three-districts/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Elevation and transport | Quarter-height voxels |
| Chrome and Vite 7.3.8 | Player check | 1280 × 800 fresh session |
| Existing terrain | Control | Northern range and cape retained |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-30-three-districts/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root run command 1. The eastern squash fields and depot would overlap the proposed spine.

<!-- form:s2 -->

!html(god-mode-30-three-districts/form/s2.html)

<!-- /form:s2 -->

```sh
# command 1
git show 1fe9e3c:freight.js
```

### B. Change one condition

2. Add the perpendicular ridge and a shorter spur. Move the five neighborhoods together and reconnect their roads. Move squash to x = −84 and the depot to x = −32. Leave Willow Lake and the racing oval in place [1].

<!-- form:s3 -->

!html(god-mode-30-three-districts/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-30-three-districts/form/b1.html)

<!-- /form:b1 -->

3. Reroute pedestrians over Wind Pass and through Mill Gap. Initial sampling found a one-unit step. Apply the climbing route’s grade limits. The first camera view hid the walker behind a peak. Sample foreground elevations and shorten the horizontal camera offset. Round the southern headland.

<!-- form:s4 -->

!html(god-mode-30-three-districts/form/s4.html)

<!-- /form:s4 -->

4. The first freight browser assertion looked for the delivery count after the label. Correct the test to match the rendered order and repeat.

<!-- form:g1 -->

!html(god-mode-30-three-districts/form/g1.html)

<!-- /form:g1 -->

### C. Verify

5. Run `make test` and command 2. With Vite running on port 4173, run command 3. Compare the overview, walker and farm captures. Check the cargo counter after assigning Mae [2].

<!-- form:s5 -->

!html(god-mode-30-three-districts/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/final- node divide.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-30-three-districts/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Post-relocation checks**

<!-- form:s6 -->

!html(god-mode-30-three-districts/form/s6.html)

<!-- /form:s6 -->

| Condition | Observation | Evidence |
|---|---|---|
| Walking graph | 14 stops and 30 directed traversals | [3] |
| Freight | Every sampled cart position at grade zero. All three routes delivered and repeated | [4] |
| Browser | Both passes visited. Squash delivery registered | [2] |
| Northern highland | 21,101 qualifying cells including the junction | [4] |

![Whole island showing the northern peaks, southward ridge, eastern neighborhoods, lowland farms and riding cape](../30-divide.png)

*Fig. 1. The Divide overview looks north. A low saddle connects town and city above the smaller spur enclosing the farms.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-30-three-districts/form/map5.html)

<!-- /form:map5 -->

The footprint rose to 4.05 times the original northern count as the spine joined the range. This is a rearrangement within the existing grid. The three northern rivers still use their original catchments. Freight travel stops at the depot and pantry delivery is immediate. The production build retained the bundle size warning.

<!-- form:s7 -->

!html(god-mode-30-three-districts/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-30-three-districts/form/map6.html)

<!-- /form:map6 -->

The new relief preserves walking and delivery access. Release equal rain pulses on opposite sides of the divide and compare outlet volumes before linking river spill to the rice gates.

<!-- form:g2 -->

!html(god-mode-30-three-districts/form/g2.html)

<!-- /form:g2 -->

<!-- form:data -->

## Test Data and Simulations

In Node, every trail was walked in both directions in small steps, and every freight route was sampled each quarter unit. In Chrome, a script opened the overview, visited both openings, moved the walker stop by stop to the East Library and to the farms, and assigned Mae to the new squash field until one delivery was counted.

| Check | Result |
|---|---|
| Stops reached on foot | 14 |
| Directed walks passed | 30 |
| Grade on all sampled freight positions | 0 |
| Freight routes that delivered and repeated | 3 of 3 |
| East City moved | 34 units east |
| Northern high ground | 21,101 cells |

!html(god-mode-30-three-districts/form/data.html)

The chart is not a simulation. It plots the height of the ground along the ridge's crest line, every sixth cell from north to south, read from the terrain code at this report's commit.

<!-- /form:data -->

## References

[1] [Divide model](../../divide.js) and [freight routes](../../freight.js)

[2] [Chrome crossing and delivery test](../../divide.browser.mjs)

[3] [Walking checks](../../walks.test.mjs)

[4] [Terrain checks](../../terrain.test.mjs) and [freight checks](../../freight.test.mjs)
