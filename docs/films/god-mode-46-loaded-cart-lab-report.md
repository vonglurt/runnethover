# The Loaded Cart: Where It Meets the Hillside and the Walkers

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 46. AI record from geometry tests and Chrome survey views. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Where would a loaded mountain cart meet terrain or walkers?”; baseline bc33f97.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-46-loaded-cart/form/seal.html)

**TL;DR.** A loaded cart on the proposed mountain road could meet the hillside at 499 of 2,521 stations going up and 484 coming down, and it would share the walkers' corridor at about three stations in four. Mountain freight stays disabled.

**Question.** Where would a loaded mountain cart meet terrain or walkers?

**Summary.** An earlier check passed a proposed cart road by looking only at the wheels. This one added the parts that stick out: the wagon body, the crate and the driver, hat included. On the hillside as it is, at least one of them could meet the ground at 499 of 2,521 stations uphill and at 484 downhill. The body caused most of the warnings, at 471 stations in each direction. Space used by the walking trail overlapped the cart at 1,877 stations uphill and 1,880 downhill. The check is cautious: it uses enclosing boxes, so some warnings may be near misses, and it says where a walker could be, not when. The road is a preview and nothing was dug, so these numbers describe work still to be done.

!html(god-mode-46-loaded-cart/form/films.html)

<!-- /form:front -->

**Abstract.** A loaded cart on the proposed deck could encounter terrain at 499 uphill and 484 downhill stations. The walking corridor overlaps more than 1,870 stations in each direction. These results apply to the unmodified hillside.

<!-- form:b1 -->

!html(god-mode-46-loaded-cart/form/b1.html)

<!-- /form:b1 -->

**Index Terms.** clearance, pedestrian routes, voxel terrain, mountain freight

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** A toy cart can roll along a track with all its wheels on the track and still bump into a wall, because the box on top sticks out. The same thing can happen on our mountain. The wheels fit on the pretend road. But the cart has a wide body, a crate on top and a driver with a hat. So we slid a pretend cart along the road, going up and coming down, and marked each place where some part of it might touch the hill. We also marked the places where a person might be walking. There were many marks of both kinds. So no cart goes up the real mountain. (Figs. P1 and P2.)

!html(god-mode-46-loaded-cart/form/pass1.html)

**For everyone.** The proposed road would let farm carts climb the volcano, and an earlier survey showed that its turns are wide enough for the wheels. Wheels are the easy part. This check put boxes around the wagon body, the crate and the driver, and moved them along the road in both directions. At each stop it asked two questions. Is the ground higher than the bottom of any box? Could a walker on the existing trails be standing in the same space? The answer to the first was yes at about one stop in five. The answer to the second was yes at about three stops in four, because road and trail share much of the same hillside. Both must be solved before a cart can make the trip. (Figs. P3 and P4.)

!html(god-mode-46-loaded-cart/form/pass2.html)

**For the engineer.** Seen from above, a cart part is a rotated rectangle and a terrain column is a square. The test uses separating axes: the two shapes are apart if, along any one axis, the distance d between their centers is at least p + q, where p and q are their half-widths along that axis. If no axis separates them and the ground is higher than the bottom of the part, the station gets a terrain warning. A walker is a circle of radius 0.4 and height 2.2, sampled every 0.1 unit along the walking routes. The counts overlap, so stations with no warning are N − T − W + B, where N is all stations, T terrain, W walkers and B both. Uphill that is 2521 − 499 − 1877 + 342 = 487. (Figs. P5 and P6.)

!html(god-mode-46-loaded-cart/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-46-loaded-cart/form/map1.html)

<!-- /form:map1 -->

Locate potential body, cargo and driver conflicts missed by the wheel check in experiment 45. Keep the survey separate from live deliveries.

<!-- form:s1 -->

!html(god-mode-46-loaded-cart/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-46-loaded-cart/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry checks | 2,521 cart stations per direction |
| Chrome and Vite 7.3.8 | Direction and overlay checks | 1280 × 800 |

<!-- form:s2 -->

!html(god-mode-46-loaded-cart/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-46-loaded-cart/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1. The proposed deck supports all wheel samples in both directions. Use the wagon, crate and driver dimensions from game.js.

<!-- form:s3 -->

!html(god-mode-46-loaded-cart/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-46-loaded-cart/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node mountain-freight.test.mjs
```

### B. Change one condition

2. Project each component along the local slope. Test its enclosing rectangle against terrain columns using separating axes [1]. Include the driver's hat and the wagon's 0.05 vertical offset.

<!-- form:s4 -->

!html(god-mode-46-loaded-cart/form/s4.html)

<!-- /form:s4 -->

3. Sample the walking profiles every 0.1 unit. Allow a 0.4 radius and 2.2 height for a walker. Compare vertically overlapping samples with the component footprints. Repeat in reverse and align the results to the uphill preview.

### C. Verify

4. Run `make test` and command 2. Start command 3. Run command 4. Compare both directions via Caldera → Cart survey → Preview road → Check uphill.

<!-- form:s5 -->

!html(god-mode-46-loaded-cart/form/s5.html)

<!-- /form:s5 -->

<!-- form:g2 -->

!html(god-mode-46-loaded-cart/form/g2.html)

<!-- /form:g2 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 4
CAPTURE=/tmp/scan- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-46-loaded-cart/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Station counts before excavation**

<!-- form:s6 -->

!html(god-mode-46-loaded-cart/form/s6.html)

<!-- /form:s6 -->

| Direction | Body | Crate | Driver | Any terrain | Walking corridor | Both |
|---|---:|---:|---:|---:|---:|---:|
| Uphill | 471 | 100 | 167 | 499 | 1,877 | 342 |
| Downhill | 471 | 100 | 144 | 484 | 1,880 | 353 |

![Uphill preview with shared traverses in gold and terrain conflicts near the bends](../46-clearance.png)

*Fig. 1. Red marks terrain, gold marks walking paths and purple marks segments with both warnings. Teal segments have no sampled warning.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-46-loaded-cart/form/map5.html)

<!-- /form:map5 -->

Flat ground, raised terrain, walker overlap and a vertically separated walker passed the fixture checks. Browser navigation, tests and build passed. Component counts overlap. Station spacing varies. The conservative bounds can flag near misses. Walking routes describe possible occupancy, independent of timing. Each displayed segment combines neighboring samples.

<!-- form:s7 -->

!html(god-mode-46-loaded-cart/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-46-loaded-cart/form/map6.html)

<!-- /form:map6 -->

Leave freight disabled. Simulate excavation and supports on a terrain copy, then compare conflicts and protected cells. Shared traverses also need an access plan.

<!-- form:g3 -->

!html(god-mode-46-loaded-cart/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The cart was placed at 2,521 stations in each direction. Each count is a number of stations, not a length, because the stations are not evenly spaced. One station can appear in several rows. Simple fixtures checked the method first: flat ground, raised ground, a walker in the way and a walker well above the cart.

| Warning | Uphill | Downhill |
|---|---|---|
| Wagon body | 471 | 471 |
| Crate | 100 | 100 |
| Driver | 167 | 144 |
| Any terrain contact | 499 | 484 |
| Walking corridor | 1,877 | 1,880 |
| Both terrain and walkers | 342 | 353 |

!html(god-mode-46-loaded-cart/form/data.html)

The chart is a replay of the uphill counts in Table I; the 487 with no warning come from the subtraction in the engineer's pass. This is a geometry simulation on a proposed road, before any digging, not a record of collisions.

<!-- /form:data -->

## References

[1] [Clearance model](../../cart-clearance.js)

[2] [Simulation checks](../../mountain-freight.test.mjs)

[3] [Browser checks](../../mountain-freight.browser.mjs)
