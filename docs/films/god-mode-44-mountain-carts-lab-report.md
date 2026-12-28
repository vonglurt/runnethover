# Carts on the Mountain: Three Traverses Pass, Three Hairpins Fail

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 44. AI record from bidirectional terrain sampling and Chrome inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can farm carts climb the caldera walking trail?”; baseline 8101592.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-44-mountain-carts/form/seal.html)

**TL;DR.** Farm carts cannot use the mountain walking trail. Three of its seven sections met the provisional cart limits; all three hairpins and the approach to the rim failed, so mountain deliveries stay disabled.

**Question.** Can farm carts climb the caldera walking trail?

**Summary.** The walking trail climbs from High pass to the rim of the volcano in seven sections: three long traverses, three hairpin turns and a final approach. A survey placed a farm cart's four wheels at 2,521 points in each direction and measured slope, turning radius and the height difference between opposite wheels. The three traverses passed. The hairpins turned too tightly, with radii from 1.56 to 2.21 units against a target of 3.4, and reached a 33% slope against a limit of 25%. On the rim approach, opposite wheels stood as much as four units apart in height. Both directions failed the same four sections. The game can now show each section for inspection with a motionless cart. No cart drives on the mountain.

!html(god-mode-44-mountain-carts/form/films.html)

<!-- /form:front -->

**Abstract.** Three traverses met the provisional cart limits. All three hairpins failed, and the rim approach left opposing wheels four units apart vertically. The game now displays the seven sections for inspection. Mountain deliveries remain disabled.

<!-- form:b1 -->

!html(god-mode-44-mountain-carts/form/b1.html)

<!-- /form:b1 -->

**Index Terms.** Bézier switchbacks, cart clearance, road grade, voxel terrain

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a path up the mountain for people. Could a farm cart use it too? People can turn around in a tiny space, and they can step over a bump. A cart cannot. It has four wheels, and all four need flat road under them. So we put a pretend cart on the path, at spot after spot, and looked at its wheels. On the long gentle parts, the cart was fine. At the sharp turns, it was not, because the path bends too tightly and climbs too fast. Near the top, one wheel would be up high and the other far below. So the carts stay off the mountain for now. (Figs. P1 and P2.)

!html(god-mode-44-mountain-carts/form/pass1.html)

**For everyone.** On the farms of God Mode, carts already carry crops to a depot. The question here was whether they could also climb the volcano by the walking trail. The survey took the wheel positions of the farm cart and slid them along the trail, up and then down. At each point it asked four things: how steep is the road, how tight is the turn, how level are the wheels from side to side, and is every wheel on the road. The limits were provisional, chosen for this game. Three gentle traverses passed. Three hairpins and the last stretch to the rim failed. The trail was left as it is for walkers, and the game gained a survey view that shows where each section goes wrong. (Figs. P3 and P4.)

!html(god-mode-44-mountain-carts/form/pass2.html)

**For the engineer.** At each point, the survey takes one sample 0.6 units behind and another 0.6 units ahead, and fits a circle through those two and the point itself. Its radius is R = a × b × c / (4 × K), where a, b and c are the sides of the triangle they form and K is its area. The grade is G = h / 3, where h is the height difference across three units of road. The axle gap is Δ, the height difference between the left and right wheels of one axle, with wheels 0.71 units to each side and 0.60 units ahead and behind. A section passes when R ≥ 3.4, G ≤ 0.25, Δ ≤ 0.25, and no wheel is off the road. One voxel is 0.25 units high, so an axle may straddle a single step and no more. On section 7, Δ reached 4.00, which is 16 times the limit. (Figs. P5 and P6.)

!html(god-mode-44-mountain-carts/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-44-mountain-carts/form/map1.html)

<!-- /form:map1 -->

Locate the places where freight needs a different alignment while preserving the existing footpath.

<!-- form:s1 -->

!html(god-mode-44-mountain-carts/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-44-mountain-carts/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain sampling | 2,521 points per direction |
| Chrome and Vite 7.3.8 | Inspection | 1280 × 800, farm cart copy |

<!-- form:s2 -->

!html(god-mode-44-mountain-carts/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-44-mountain-carts/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root inspect wheel centers in game.js and the farm bends in freight.js. Use offsets of ±0.71 across and ±0.60 along the route. Adopt 3.4 as the target radius. Choose provisional limits of 25% grade over three units and one voxel (0.25) between opposing wheel contacts.

<!-- form:s3 -->

!html(god-mode-44-mountain-carts/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-44-mountain-carts/form/g1.html)

<!-- /form:g1 -->

### B. Change one condition

2. Apply this footprint to the walking trail. Estimate the circumradius using samples 0.6 units ahead and behind. Record the worst grade, smallest radius, largest axle gap and samples with a wheel outside the road [1].

<!-- form:s4 -->

!html(god-mode-44-mountain-carts/form/s4.html)

<!-- /form:s4 -->

3. Reverse the trail and repeat. A radius fixture returned 3.000000000000001 for a circle of radius three. Use a tolerance of 1e−10 in that assertion.

### C. Verify

4. Run `make test` and command 1. Start command 2 and run command 3. Open Caldera → Cart survey to inspect each section.

<!-- form:s5 -->

!html(god-mode-44-mountain-carts/form/s5.html)

<!-- /form:s5 -->

<!-- form:g2 -->

!html(god-mode-44-mountain-carts/form/g2.html)

<!-- /form:g2 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
CAPTURE=/tmp/cart- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-44-mountain-carts/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Uphill section extrema and counts**

<!-- form:s6 -->

!html(god-mode-44-mountain-carts/form/s6.html)

<!-- /form:s6 -->

| Section | Grade | Radius | Axle gap | Off-road samples |
|---|---:|---:|---:|---:|
| 1 | 25% | 20.85 | 0.25 | 0 |
| 2 | 33% | 1.56 | 0.75 | 13 |
| 3 | 17% | 11.35 | 0.25 | 0 |
| 4 | 33% | 1.94 | 0.50 | 12 |
| 5 | 17% | 14.63 | 0.25 | 0 |
| 6 | 33% | 2.21 | 0.50 | 0 |
| 7 | 33% | 3.03 | 4.00 | 16 |

![Survey cart near the drop above the rice lift at the caldera rim](../44-rim-cart.png)

*Fig. 1. The inspection cart marks the largest relative failure on section seven. The panel reports extrema across the section.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-44-mountain-carts/form/map5.html)

<!-- /form:map5 -->

Both directions identified the same four failing sections. The static preview holds the cart level. Wheel samples cannot establish body clearance, suspension travel or passing room. Counts reflect Bézier sampling density. Tests and browser navigation passed. The build retained its bundle size warning.

<!-- form:s7 -->

!html(god-mode-44-mountain-carts/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-44-mountain-carts/form/map6.html)

<!-- /form:map6 -->

Keep freight off the walking route. Try wider curves outside the beds and a supported approach to the rim before enabling jobs.

<!-- form:g3 -->

!html(god-mode-44-mountain-carts/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The survey sampled 2,521 points in each direction and kept the worst value of each measure in each section. The table gives the uphill values. A test circle of known radius three confirmed the radius formula to within rounding.

| Section | Kind | Grade | Radius | Axle gap | Result |
|---|---|---|---|---|---|
| 1 | traverse | 25% | 20.85 | 0.25 | passes |
| 2 | hairpin | 33% | 1.56 | 0.75 | fails |
| 3 | traverse | 17% | 11.35 | 0.25 | passes |
| 4 | hairpin | 33% | 1.94 | 0.50 | fails |
| 5 | traverse | 17% | 14.63 | 0.25 | passes |
| 6 | hairpin | 33% | 2.21 | 0.50 | fails |
| 7 | rim approach | 33% | 3.03 | 4.00 | fails |

!html(god-mode-44-mountain-carts/form/data.html)

The chart is a replay of the radii in Table I. They are geometry measured on the game's terrain, not the result of driving a cart.

<!-- /form:data -->

## References

[1] [Geometry checks](../../mountain-freight.js)

[2] [Reverse survey](../../mountain-freight.test.mjs)

[3] [Section navigation](../../mountain-freight.browser.mjs)
