# Three Ores: How Local Geology Decides What Repairs a Terrace

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 27. AI development record from source comparisons, USGS and FAO literature, automated checks and Chrome captures. Paul proposed the caldera, mineral constraints and curving farm roads. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can local geology determine what repairs a rice terrace?”; baseline 8186ca2.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-27-three-ores/form/seal.html)

**TL;DR.** Three small mines, each in the kind of rock that suits its ore, held just enough for three repairs to the rice terraces. The copper and the electrum then ran out, and one iron lot was left.

**Question.** Can local geology determine what repairs a rice terrace?

**Summary.** The western peak of the island was replaced by a caldera, the broad basin left when a volcano's roof falls in. Copper, iron and electrum, a natural alloy of gold and silver, were placed in three kinds of rock around it. Together they supplied three sluice repairs, using six lots of copper, three of iron and three of electrum, which is traded for tin. All 24 guided walks on the island still passed, and 59,676 columns outside the two changed districts kept their old heights. The geology is authored, not predicted. A repaired terrace turns green at once, with no water measured yet.

!html(god-mode-27-three-ores/form/films.html)

<!-- /form:front -->

<!-- form:update -->

**Update, 16 December 2026.** Later the same day the basin was flooded to make Crater Lake, and the three beds were given measured water instead of an instant color. See The Larger Range, report 29, and The Blocked Gate, report 28.

<!-- /form:update -->

**Abstract.** A volcanic basin replaced the western peak. Three finite deposits supplied three sluice repairs through a foundry and tin trade. All 24 guided walks still passed. The restored fields indicate repair state, with water transport left for a separate experiment.

**Index Terms.** caldera, skarn, porphyry, Bézier curves, rice irrigation

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** High on the hill are three rice beds, and each needs a new little water gate. A gate needs two metals. The copper hides in one kind of rock, the iron in another, and a shiny gold and silver stone in a third. You cannot find them just anywhere. The shiny stone is swapped for tin, which comes from far away. Copper and tin melt together into bronze. Bronze and iron make one gate. The rocks hold enough for three gates, and there are three beds. Then the copper is all gone. (Figs. P1 and P2.)

!html(god-mode-27-three-ores/form/pass1.html)

**For everyone.** The old mountain became a ring of high ground around a lower floor. Three mines sit around that ring, and the rock decides what each one gives: copper in an old body of cooled magma called porphyry, iron where that magma met limestone, and electrum in a quartz vein along a crack. Copper and iron go straight to the foundry. Electrum pays for tin, because the island has none. At the foundry two copper lots and one tin shipment make a bronze casting, and one iron lot is smelted for each gate. Every repair uses both. A new road climbs to the rim in seven curves, with the three rice beds between its bends. (Figs. P3 and P4.)

!html(god-mode-27-three-ores/form/pass2.html)

**For the engineer.** Let c = 6, f = 4 and e = 3 be the lots of copper, iron ore and electrum in the ground. A repair needs two copper lots, one iron lot and one electrum lot, so the number of repairs n is the least of c / 2, f and e. That is the least of 3, 4 and 3, so n = 3. Three repairs use all 6 copper and all 3 electrum, and leave 4 − 3 = 1 iron. The same file draws the rock. Each mine's cell is tested against its host: porphyry, skarn or vein. The road is seven cubic Bezier curves joined end to end. Each rises 3 units, so the rim endpoint, after seven, stands at 21. The beds lie level at 4.5, 10.5 and 16.5. (Figs. P5 and P6.)

!html(god-mode-27-three-ores/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-27-three-ores/form/map1.html)

<!-- /form:map1 -->

Test whether host-specific mines can sustain a visible island task while preserving village and riding access. Require three repairs from finite stocks, no free crafting and a traversable climb.

<!-- form:s1 -->

!html(god-mode-27-three-ores/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-27-three-ores/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 and Vite 7.3.8 | Terrain and build | 352 × 272 columns |
| Chrome and Playwright | Interaction | 1280 × 800, fresh game |
| Geological references [1] | Select deposit associations | Fictional eroded arc with carbonate basement |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-27-three-ores/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the repository run command 1. The old trail converged on a central peak. Retain the historical CSV for comparison outside the volcanic district and cape.

<!-- form:s2 -->

!html(god-mode-27-three-ores/form/s2.html)

<!-- /form:s2 -->

```sh
# command 1
git show 8186ca2:terrain.js | grep -E 'summit|2400'
```

### B. Change one condition

2. Replace the peak with an uneven rim and lower floor. Carve seven cubic segments and separate their grades from the three level beds. Map a porphyry stock, carbonate contact and fracture [1, 2].

<!-- form:s3 -->

!html(god-mode-27-three-ores/form/s3.html)

<!-- /form:s3 -->

3. The walking check found a negative elevation. The terrain carver expected horizontal coordinates before elevation. Reorder the arguments explicitly. A first capture showed trees in a paddy, so exclude the approach from pine placement.

<!-- form:g1 -->

!html(god-mode-27-three-ores/form/g1.html)

<!-- /form:g1 -->

<!-- form:b1 -->

!html(god-mode-27-three-ores/form/b1.html)

<!-- /form:b1 -->

4. Start with empty stores. Exchange one electrum lot for one tin shipment per repair. Two copper lots supply each casting. Smelt an iron lot for each gate. These are abstract batches.

<!-- form:s4 -->

!html(god-mode-27-three-ores/form/s4.html)

<!-- /form:s4 -->

### C. Verify

5. Run `make test` and command 2. Serve with command 3. Run command 4. Repeat after the tree fix. Reset restores stocks and dry beds.

<!-- form:s5 -->

!html(god-mode-27-three-ores/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 4
CAPTURE=/tmp/caldera.png node geology.browser.mjs && node walks.browser.mjs && node smoke.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-27-three-ores/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Terrain and repair outcomes**

<!-- form:s6 -->

!html(god-mode-27-three-ores/form/s6.html)

<!-- /form:s6 -->

| Condition | Observation | Evidence |
|---|---|---|
| Rim endpoint and basin center | 21 and 7.25 world units | [2] |
| Paddy surfaces | 4.5, 10.5 and 16.5 world units | [3] |
| Baseline outside the two change regions | 59,676 matching columns | [3] |
| Three repairs | Six copper, three iron and three electrum lots used. Copper exhausted and reset passed | [3, 4] |
| Access | 24 directed walks, stable entry and village delivery passed | [5] |

![All three restored rice plots along the caldera switchbacks with the foundry panel open](../27-rice.png)

*Fig. 1. The three irrigated plots sit between successive bends. The older lowland fields remain below.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-27-three-ores/form/map5.html)

<!-- /form:map5 -->

The host checks confirm the authored geology. They do not predict real deposits. Tin arrives by trade. The visible crop change is immediate. The simulation omits water volume, harvest delay and hauling. Most changes are in the western district. The build retained its large chunk warning.

<!-- form:s7 -->

!html(god-mode-27-three-ores/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-27-three-ores/form/map6.html)

<!-- /form:map6 -->

The mines supply enough material to restore the three plots. Next, compare a blocked gate with the restored cascade and reconcile inflow, retained water and spill at each level.

<!-- form:g2 -->

!html(god-mode-27-three-ores/form/g2.html)

<!-- /form:g2 -->

<!-- form:data -->

## Test Data and Simulations

A test in Node checked the rocks, the bed levels, the road and the stocks. It confirmed that nothing can be made from empty stores, mined every deposit until it ran out, and made three repairs. A browser test then did the same three repairs through the game's own buttons and reset the island.

| Condition | Observation |
|---|---|
| Rim endpoint and basin center | 21 and 7.25 units |
| Rice bed surfaces | 4.5, 10.5 and 16.5 units |
| Columns unchanged outside the two districts | 59,676 |
| Copper used, of 6 lots | 6 |
| Iron used, of 4 lots | 3 |
| Electrum used, of 3 lots | 3 |
| Guided walks passed | 24 of 24 |

!html(god-mode-27-three-ores/form/data.html)

The chart is not a simulation of a volcano. It plots ground heights along one north to south line through the district, before from the saved elevation file and after from the terrain code at this report's commit, every fourth cell plus the old summit.

<!-- /form:data -->

## References

[1] [Geological sources and assumptions](../geology.md)

[2] [Geological model](../../geology.js) and [terrain](../../terrain.js)

[3] [Terrain and material checks](../../terrain.test.mjs)

[4] [Browser repair sequence](../../geology.browser.mjs)

[5] [Walking checks](../../walks.test.mjs), [stable entry](../../walks.browser.mjs) and [delivery](../../smoke.mjs)
