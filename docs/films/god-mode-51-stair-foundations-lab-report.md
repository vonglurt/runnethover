# Stair Foundations: 226 Posts, a Copied Hillside, and Room for the Walker

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 51. AI record from copied terrain, simulated clearance and Chrome inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the eastern stair foundations clear a walker at the turns?”; baseline 332da36.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-51-stair-foundations/form/seal.html)

**TL;DR.** On a copy of the hillside, a stair on 226 posts cleared a simulated standing walker at all 3,383 sampled positions in each direction. It is a trial: when this report was written the live game had no such stair, and animated walking on it was untested.

**Question.** Can the eastern stair foundations clear a walker at the turns?

**Summary.** The trial covers the folded eastern path from High pass, at the foot of the climb, up to the existing quartz mine road. A level landing and a local limit on slope across neighboring bends made room at the tight turns. An earlier adjustment that worked on the whole path at once had lifted High pass by 4.67 units. On the copied terrain, 88 columns were cut, 82 were filled, and 226 posts were seated, the tallest 1.69 units. The check found no contact with terrain, posts or the path overhead in either direction. It models a standing walker only, without moving arms and legs, an ore pack, live scenery or signposts. The live terrain did not change.

!html(god-mode-51-stair-foundations/form/films.html)

<!-- /form:front -->

**Abstract.** Local adjustments across tight turns cleared 3,383 sampled positions in each direction. The isolated stair trial uses 226 posts and leaves all live heights unchanged. Animated travel remains untested.

**Index Terms.** stair foundations, switchbacks, walker clearance, quartz junction

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a steep hill in the game, and we want stairs that fold back and forth up its side. If the folds sit too close together, a post under one step could bump the person walking on the next one. So we did not touch the real hill. We made a copy of it and tried the stairs there. We put short posts under the steps, then checked a pretend person standing at many, many spots, going up and coming down. The pretend person never bumped into anything. The real hill is just as it was, and nobody in the game walks on these stairs yet. (Figs. P1 and P2.)

!html(god-mode-51-stair-foundations/form/pass1.html)

**For everyone.** Walkers in God Mode follow marked paths. This trial looks at a proposed path on the eastern side of the mountain, from a stop called High pass to the road that already serves the quartz mine. The path folds back on itself, so one stretch runs close above another. A first rule limited the slope along the whole path at once, and it raised the start by 4.67 units, which would leave High pass in the air. The fix was local: only steps close to each other had to agree in height. The program then shaped a copy of the ground, set posts under the steps and tested a standing walker in both directions. It found no contacts. That makes the design worth a walking test. It does not make it a finished path. (Figs. P3 and P4.)

!html(god-mode-51-stair-foundations/form/pass2.html)

**For the engineer.** The path is 721 stations, each with a height y. For any two stations, let y₁ and y₂ be their heights and d the horizontal distance between them. Whenever d < 1.1, the rule is y₁ ≥ y₂ − 0.55 × d, and the model raises y₁ until no pair fails. The pairs include stations on neighboring folds, so an inside post cannot crowd the returning walker. In each terrain column that may be graded, the new ground height g is m − 0.25, rounded down to a quarter unit, where m is the lowest tread contact in that column. The walker is a circle of radius r = 0.4, sampled at most 0.04 apart. Terrain is in contact when it stands above foot level within r. (Figs. P5 and P6.)

!html(god-mode-51-stair-foundations/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-51-stair-foundations/form/map1.html)

<!-- /form:map1 -->

Test the approach from High pass to the existing quartz path. Preserve roads, water, beds and endpoints while clearing the tread and standing walker.

<!-- form:s1 -->

!html(god-mode-51-stair-foundations/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-51-stair-foundations/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Clearance | 721 stations, 0.85 tread width |
| Chrome and Three 0.180.0 | Isolated model | 1280 × 800, three viewpoints |

<!-- form:s2 -->

!html(god-mode-51-stair-foundations/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-51-stair-foundations/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the repository root inspect the contour approach from experiment 50. Stop at quartz path sample 270. The ungraded approach intersected terrain. A short landing left part of the walker footprint inside the shelf.

<!-- form:s3 -->

!html(god-mode-51-stair-foundations/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-51-stair-foundations/form/g1.html)

<!-- /form:g1 -->

### B. Change one condition

2. Extend the level landing to 16 stations. A global slope adjustment lifted High pass by 4.67 units. Restrict the slope constraint to pairs within 1.1 horizontal units and propagate changes until stable. Use a maximum rise of 0.55 per unit across neighboring bends.

<!-- form:s4 -->

!html(god-mode-51-stair-foundations/form/s4.html)

<!-- /form:s4 -->

3. Copy the voxel array. Grade eligible columns to a quarter unit below their lowest tread contact, rounded down. Seat posts beneath the deck. Sample a 0.4-radius footprint at intervals up to 0.04, checking terrain, posts above lower-leg height and elevated path stations [1].

### C. Verify

4. Run `make test` and command 1. Start command 2. Run command 3. In Contour walk choose Foundations and cycle through Next landing.

<!-- form:s5 -->

!html(god-mode-51-stair-foundations/form/s5.html)

<!-- /form:s5 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
CAPTURE=/tmp/landing- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-51-stair-foundations/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Trial walker checks**

| Direction | Samples | Terrain | Posts | Overhead |
|---|---:|---:|---:|---:|
| Toward quartz | 3,383 | 0 | 0 | 0 |
| Toward High pass | 3,383 | 0 | 0 | 0 |

The copy required 88 cuts and 82 fills. The tallest post measured 1.69 units. Both endpoints retained ground elevation. Tests detected an inserted obstruction and ungraded terrain. The live array matched its original values. Tests, browser navigation and build passed.

<!-- form:s6 -->

!html(god-mode-51-stair-foundations/form/s6.html)

<!-- /form:s6 -->

<!-- form:b1 -->

!html(god-mode-51-stair-foundations/form/b1.html)

<!-- /form:b1 -->

![Timber stairs on short posts wrapping around a copied upper hillside](../51-foundations.png)

*Fig. 1. The upper bend in the isolated Foundations view.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-51-stair-foundations/form/map5.html)

<!-- /form:map5 -->

The clearance model approximates a standing walker. It excludes animated limbs, ore packs, live scenery and signposts. Headroom checks sample the elevated path centerline. The trial does not change live walking or freight.

<!-- form:s7 -->

!html(god-mode-51-stair-foundations/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-51-stair-foundations/form/map6.html)

<!-- /form:map6 -->

Test animated travel and ore collection on the new connection while retaining the existing rim route.

<!-- form:g2 -->

!html(god-mode-51-stair-foundations/form/g2.html)

<!-- /form:g2 -->

<!-- form:data -->

## Test Data and Simulations

The test moved a standing walker along the trial path in each direction and counted three kinds of contact. It also counted the columns changed on the copy. Two controls confirmed that the check can fail: an inserted obstruction and the ungraded terrain were both detected.

| Measurement | Result |
|---|---|
| Samples in each direction | 3,383 |
| Terrain, post and overhead contacts | 0 |
| Columns cut on the copy | 88 |
| Columns filled on the copy | 82 |
| Posts | 226 |
| Tallest post | 1.69 units |

!html(god-mode-51-stair-foundations/form/data.html)

The chart is a replay of the counts reported in Section IV. They come from a geometry simulation on a copy of the terrain, not from a stair in the live game.

<!-- /form:data -->

## References

[1] [Foundation and clearance model](../../stair-foundation.js)

[2] [Preservation checks](../../stair-foundation.test.mjs)

[3] [Trial scene](../../stair-view.js)
