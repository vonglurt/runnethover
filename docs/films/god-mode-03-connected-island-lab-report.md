# One Connected Island: Three Pears, Two Routes, Three Meals

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 3. AI-written development record from Paul’s brief, Rust tests and browser observations. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can one harvest connect an island?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-03-connected-island/form/seal.html)

**TL;DR.** Five places now share one island and one set of stores. Three pears made three meals, one by sharing and two by way of the fish farm, so the fish route works but gives no more food than simply sharing the pear.

**Question.** Can one harvest connect an island?

**Summary.** Pearlight Isle puts an orchard, a spring, a goat's pasture, a village and a fish farm in one scene. In the browser trial the player picked three pears, shared one for a meal, fed two to the fish, harvested two fish for two more meals, and served one meal in the village. Two meals stayed in storage, two fish stayed in the pond, and the village gave one thanks. Billy the goat and the potter both reached water in the same world. Ten tests passed and the 48 records of the older orchard experiment still matched. Frame times at the 95th percentile were 17.3 to 17.6 milliseconds, a little over the proposed budget of 16.7. The fish route has no advantage yet: either way, one pear makes one meal.

!html(god-mode-03-connected-island/form/films.html)

<!-- /form:front -->

**Abstract.** We connected five destinations in one scene. Three pears produced three meals through two routes. Serving one meal left two in storage and earned one thanks. The fish farm works, but processing fruit through fish currently offers no yield advantage.

**Index Terms.** Resource accounting, simulation, navigation, frame timing.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is an island with some pear trees, a fish pond, a village, a goat and a stream. You pick three pears. You can share a pear, and then somebody has a meal. Or you can give a pear to the fish pond, and then there is one more fish. When there are enough fish, you can take two of them for two meals, but you must always leave two behind. So you share one pear and give two to the fish. Now you have three meals from three pears. You serve one in the village, and the village says thank you. One basket of pears has joined the whole island together. (Figs. P1 and P2.)

!html(god-mode-03-connected-island/form/pass1.html)

**For everyone.** Before this, each scene of the game stood alone. Now the camera travels between five places, and the stores travel with it: pears, fish, meals and thanks are shown everywhere. The test is whether a choice in one place changes what can be done in another. It does. A pear picked in the orchard can be shared, which adds a meal, or fed to the fish farm, which adds a fish. The farm will not give up its last two fish, so a harvest needs four. A meal served in the village earns one thanks and lights a lantern. The two water scenes are there as well, and moving a stone for Billy or for the potter costs no food. (Figs. P3 and P4.)

!html(god-mode-03-connected-island/form/pass2.html)

**For the engineer.** One small function in Rust keeps the whole ledger. Let p be the pears held, f the fish, m the stored meals and h the thanks. Picking adds 1 to p. Sharing takes 1 from p and adds 1 to m. Feeding takes 1 from p and adds 1 to f. A harvest is allowed only when f ≥ 4; it takes 2 from f and adds 2 to m, so at least 2 fish remain. Serving takes 1 from m and adds 1 to h. After the three pears are picked, every one of these moves keeps the same sum: p + (f − 2) + m + h = 3. At the end that is 0 + 0 + 2 + 1 = 3. The sum also shows why the farm pays nothing extra: feeding two pears and harvesting two fish gives 2 meals from 2 pears, the same rate as sharing. (Figs. P5 and P6.)

!html(god-mode-03-connected-island/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-03-connected-island/form/map1.html)

<!-- /form:map1 -->

Test whether a player can leave the orchard, raise and harvest fish, feed a villager and help both Billy and the potter without resetting the world. Require two fish to remain after harvest.

<!-- form:s1 -->

!html(god-mode-03-connected-island/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-03-connected-island/form/map2.html)

<!-- /form:map2 -->

| Equipment | Role |
|---|---|
| Apple silicon Mac, macOS 26.7.3 | Development host |
| Rust 1.100.1 native, 1.93.1 WebAssembly | Tests and browser rules |
| Node 26.15.0, Vite 7.3.8, Three.js 0.180.0 | Build and render the island |
| In-app browser, 1449 × 1098 capture | Pointer trials and frame interval readings |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-03-connected-island/form/map3.html)

<!-- /form:map3 -->

### A. Establish a common world

1. From the project root run `make test`. Run command 1 to verify the independent orchard experiment. The browser uses a separate resource model [1].

<!-- form:s2 -->

!html(god-mode-03-connected-island/form/s2.html)

<!-- /form:s2 -->

2. Build with `make play`. For this trial we rebuilt with `make web` and reloaded the running preview. Reset to six ripe trees, two fish and empty stores. The coast uses irregular concentric bands. Static repeated meshes share batches to reduce drawing work [2].

<!-- form:b1 -->

!html(god-mode-03-connected-island/form/b1.html)

<!-- /form:b1 -->

A shared scene lets the camera move between encounters. The stronger test is whether a decision made at one destination changes what the player can do at another.

<!-- form:g1 -->

!html(god-mode-03-connected-island/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
make -s compare | cmp - docs/traces.jsonl
```

### B. Follow three pears

3. Choose Orchard, pick three pears and share one. Confirm two pears and one meal. Travel to Fish farm. Harvest should be unavailable with two fish.

<!-- form:s3 -->

!html(god-mode-03-connected-island/form/s3.html)

<!-- /form:s3 -->

4. Feed one pear twice. The school grows to four. Harvest one pair, travel to Village and serve one meal. Check the final balance in Table I. A tree ripens every 12 simulated seconds up to six, so tree stock depends on timing.

An early rapid sequence missed a harvest click. A nearby roof also hid the potter. We retained action buttons across refreshes, stabilized the text area and moved the house. Repeating the whole sequence produced the expected totals.

<!-- form:g2 -->

!html(god-mode-03-connected-island/form/g2.html)

<!-- /form:g2 -->

### C. Reuse the care gesture

5. Drag the stone away from the cistern path. Wait for the potter to drink and make a vessel. Visit Billy’s pasture and clear the gate. Check for thirst relief without spending a meal. Exercise orbit, zoom and ground drag. Reset to the overview.

<!-- form:s4 -->

!html(god-mode-03-connected-island/form/s4.html)

<!-- /form:s4 -->

6. Read the frame display after warmup. Each window covers 120 animation callbacks. The display divides 1,000 by mean interval in milliseconds for fps and reports the 114th sorted interval for p95.

<!-- form:g3 -->

!html(god-mode-03-connected-island/form/g3.html)

<!-- /form:g3 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-03-connected-island/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Browser inventory**

| Checkpoint | Pears held | Fish | Meals | Thanks |
|---|---:|---:|---:|---:|
| Reset | 0 | 2 | 0 | 0 |
| Share one of three | 2 | 2 | 1 | 0 |
| Feed twice | 0 | 4 | 1 | 0 |
| Harvest | 0 | 2 | 3 | 0 |
| Serve | 0 | 2 | 2 | 1 |

Ten tests passed and all 48 CLI records matched. Both water encounters completed. Warm browser samples showed about 60 fps with p95 intervals of 17.3–17.6 ms. This exceeds the proposed 16.7 ms frame budget. These samples describe one machine and scene, without a population stress test.

<!-- form:s5 -->

!html(god-mode-03-connected-island/form/s5.html)

<!-- /form:s5 -->

![Pearlight Isle with the orchard, spring, pasture, village and fish pond](../02-island.jpg)

*Fig. 1. The reset island. The pond occupies the southeast shore and the shared inventory remains visible across destinations.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-03-connected-island/form/map5.html)

<!-- /form:map5 -->

The fish route and direct sharing both yield one meal per pear. The farm adds an interaction without a material reason to wait. A later trial could give growth a delay and compare how players use the two routes. Fish currently appear immediately. Water is decorative, stones snap to positions and refresh clears progress.

<!-- form:s6 -->

!html(god-mode-03-connected-island/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-03-connected-island/form/map6.html)

<!-- /form:map6 -->

The island supports the full route. For the next care experiment, test whether a horse voluntarily approaches again after a player pauses grooming. The shepherd demonstration and independent transfer study remain open [3].

<!-- form:g4 -->

!html(god-mode-03-connected-island/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The inventory was read from the page at five checkpoints. The last column adds the pears held, the fish above the first two, the meals and the thanks; after the picking it stays at three. Tree stock is left out, because a tree ripens every 12 simulated seconds and its count depends on timing.

| Checkpoint | Pears held | Fish | Meals | Thanks | Sum |
|---|---|---|---|---|---|
| Reset | 0 | 2 | 0 | 0 | 0 |
| Share one of three | 2 | 2 | 1 | 0 | 3 |
| Feed twice | 0 | 4 | 1 | 0 | 3 |
| Harvest | 0 | 2 | 3 | 0 | 3 |
| Serve | 0 | 2 | 2 | 1 | 3 |

!html(god-mode-03-connected-island/form/data.html)

The chart is a replay of the counts read in the browser, the same numbers as in Table I. Only the sum in the last column of the table above was computed here.

<!-- /form:data -->

## References

[1] [Rust ledger](../../src/lib.rs)

[2] [Island scene](../../game.js)

[3] [Backlog](../../BACKLOG.md)
