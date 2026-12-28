# Curved Roads: Farm Carts past the Barns with Eight Hundredths to Spare

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 33. AI development record from route sampling, automated deliveries and a Chrome capture. Paul requested curved island roads. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can the farm carts follow curved roads without clipping barns?”; baseline 8cb572a.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-33-curved-roads/form/seal.html)

**TL;DR.** Three farm roads with square corners were redrawn as smooth curves that the carts follow exactly. The tightest spot leaves 1.58 units from the center of the cart, and the cart needs 1.5.

**Question.** Can the farm carts follow curved roads without clipping barns?

**Summary.** The farm carts used to turn at right angles. Each road is now a chain of short straight pieces sampled from cubic curves, and the same points paint the road, draw the map line and move the cart. All three roads became shorter: wheat from 26 to 23.08 units, beans from 48 to 45.26, squash from 68 to 65.73. The narrowest gap from a cart's center to any field, barn or depot wall was 1.58 units, against the 1.5 that the cart takes up. All three drivers delivered in one browser session. Carts meeting each other were not checked.

!html(god-mode-33-curved-roads/form/films.html)

<!-- /form:front -->

**Abstract.** Cubic curves replaced right-angle freight turns. The narrowest sampled distance from a cart center to a field or structure was 1.58 units against a 1.5-unit vehicle envelope. All three routes delivered in one browser session. Moving vehicles were outside the clearance check.

**Index Terms.** Bézier curves, freight, clearance, arc length

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** The farm carts used to turn like toy robots: straight, stop, sharp corner, straight. Real carts go around bends. So we drew new roads with round corners, and each cart follows the very same line the road is painted on. Then we had to be careful. A round corner can cut close to a barn. So we walked along every road in tiny steps and measured how near the barns and fields were. In two places it was too close, so we moved the bends and the barns a little. Now every cart fits, with a tiny bit to spare. (Figs. P1 and P2.)

!html(god-mode-33-curved-roads/form/pass1.html)

**For everyone.** Ira hauls wheat, Sol beans and Mae squash, each from a field to the one depot. A road is stored as a list of points, with the distance from the start written beside each. The cart asks where it is after so many units of travel, and the list answers, both going out and coming home. That keeps the cart on the painted road. The first curves stayed on flat ground but failed when the full width was tested: the squash road's shoulder rose a quarter unit, the western barn stood 1.26 units away, and the bean road passed 1.27 from a field. The bends, the barns and the depot building were shifted until every gap passed 1.5. (Figs. P3 and P4.)

!html(god-mode-33-curved-roads/form/pass2.html)

**For the engineer.** A square corner of size r costs 2 × r units of road; a quarter circle costs π × r / 2. The main bends use r = 3.4, so each saves 6.8 − 5.34 = 1.46 units. The wheat road has two, and 26 − 2 × 1.46 = 23.08, the measured length. Each bend is a cubic Bezier curve cut into 12 straight chords, and no two neighboring chords differ by more than about 8 degrees. Position at distance d comes from the running sum of chord lengths, then a straight line between two points. Clearance is c = √(u² + v²), where u and v are how far the cart's center lies outside a rectangle, sideways and lengthwise. The test needs c > 1.5 every 0.025 units along each road. (Figs. P5 and P6.)

!html(god-mode-33-curved-roads/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-33-curved-roads/form/map1.html)

<!-- /form:map1 -->

Match the visible roads and the cart trajectories in both directions. Preserve deliveries, blocked depot behavior and water-limited production.

<!-- form:s1 -->

!html(god-mode-33-curved-roads/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-33-curved-roads/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry checks | Sample every 0.025 world unit |
| Vite 7.3.8 and Chrome | Delivery trial | 1280 × 800, fresh game |
| Freight geometry | Control | Three fields, depot and six units of travel per second |

<!-- form:s2 -->

!html(god-mode-33-curved-roads/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-33-curved-roads/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root run command 1. The original route comprised three straight legs. Compute original distances from the field positions and depot.

<!-- form:s3 -->

!html(god-mode-33-curved-roads/form/s3.html)

<!-- /form:s3 -->

```sh
# command 1
git show 8cb572a:freight.js
```

### B. Change one condition

2. Sample the cubic turns and store cumulative chord lengths. Use the same points for road rendering, map lines and wagon movement [1].

<!-- form:g1 -->

!html(god-mode-33-curved-roads/form/g1.html)

<!-- /form:g1 -->

<!-- form:b1 -->

!html(god-mode-33-curved-roads/form/b1.html)

<!-- /form:b1 -->

3. The first centerlines passed at zero elevation. Sampling the road width found a 0.25-unit rise on the squash shoulder and a western barn clearance of 1.26. Shift the western bends, move barns and offset the depot building. Adjust the bean approach after the field check measured 1.27 units.

<!-- form:s4 -->

!html(god-mode-33-curved-roads/form/s4.html)

<!-- /form:s4 -->

4. Repeat against rectangular bounds for fields, barns and depot. At each station compare return coordinates and test 16 directions at a radius of 1.25 [2].

<!-- form:g2 -->

!html(god-mode-33-curved-roads/form/g2.html)

<!-- /form:g2 -->

### C. Verify

5. Run `make test` and command 2. Start Vite on port 4173 and run command 3. Assign all three drivers and wait for at least one delivery apiece [3].

<!-- form:s5 -->

!html(god-mode-33-curved-roads/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/freight.png node freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-33-curved-roads/form/map4.html)

<!-- /form:map4 -->

**TABLE I. One-way path lengths and minimum center clearance in world units**

<!-- form:s6 -->

!html(god-mode-33-curved-roads/form/s6.html)

<!-- /form:s6 -->

| Crop | Original | Curved | Clearance |
|---|---:|---:|---:|
| Wheat | 26 | 23.08 | 1.60 |
| Beans | 48 | 45.26 | 1.58 |
| Squash | 68 | 65.73 | 1.60 |

![Three assigned carts on curved roads across the farm valley](../33-farm-roads.png)

*Fig. 1. The first outbound trip. When the delivery check completed, Ira had delivered twice and Sol and Mae once each.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-33-curved-roads/form/map5.html)

<!-- /form:map5 -->

Each route stayed at grade zero in the shoulder samples. The largest heading change between successive road chords rounded to eight degrees. The two-minute bean comparison still produced three dry and six irrigated deliveries. The production build passed with its existing bundle size warning. This test excludes traffic conflicts and turning at the endpoints.

<!-- form:s7 -->

!html(god-mode-33-curved-roads/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-33-curved-roads/form/map6.html)

<!-- /form:map6 -->

The shared curves preserved freight service. Next verify the walking grades from the caldera rim to the copper and iron portals without flooding crater banks.

<!-- form:g3 -->

!html(god-mode-33-curved-roads/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The geometry test sampled each road every 0.025 units in Node. At every stop it compared the place on the way out with the place on the way back, measured the gap to each field, barn and the depot, and tested the ground in 16 directions, 1.25 units from the center. Chrome then ran one session with all three drivers. Ira, on the shortest road, delivered twice in that session; Sol and Mae delivered once each.

| Crop and driver | Original length | Curved length | Closest gap |
|---|---|---|---|
| Wheat, Ira | 26 | 23.08 | 1.60 |
| Beans, Sol | 48 | 45.26 | 1.58 |
| Squash, Mae | 68 | 65.73 | 1.60 |

!html(god-mode-33-curved-roads/form/data.html)

The chart is a calculation from the road geometry at this report's commit: the report's own clearance measure, shown every two units along two of the three roads. The carts' encounters with each other are not in it.

<!-- /form:data -->

## References

[1] [Route geometry](../../freight.js)

[2] [Clearance and timing checks](../../freight.test.mjs)

[3] [Browser deliveries](../../freight.browser.mjs)
