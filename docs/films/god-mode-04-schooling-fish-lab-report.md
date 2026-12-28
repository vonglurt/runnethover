# Schooling Fish: Two Joined Ovals and Every Center inside the Water

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 4. AI-written development record based on Paul’s motion brief, simulation runs and browser inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a school of fish turn naturally in two connected ovals?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-04-schooling-fish/form/seal.html)

**TL;DR.** The pond's stiff fish now bend, slow down for turns and steer around each other. In simulated two-minute swims no fish's center left the safe water, though fish still overlap now and then.

**Question.** Can a school of fish turn naturally in two connected ovals?

**Summary.** God Mode has a fish farm: feed a pear and the stock grows, harvest a pair and the village gets two meals. The fish used to be rigid shapes going around in circles. Now the pond is two joined ovals, and each fish has a body of nine rings, a flat forked tail and a wave that runs from front to back. Schools of two, four and eight fish swam for 120 simulated seconds each. Every center stayed inside a buffered region, and the least any fish traveled was 143.3, 137.3 and 117.7 units. Feeding six pears raised the stock from two to eight, and one harvest left six and delivered two meals. Fins were not proved clear of the bank, and close passes still overlap.

!html(god-mode-04-schooling-fish/form/films.html)

<!-- /form:front -->

**Abstract.** A flexing body and flat forked tail replaced the rigid fish and cone. The pond now joins two ovals. All tested fish centers remained inside a buffered swimming region for 120 simulated seconds per trial. Close passes still produce occasional visual overlap.

**Index Terms.** Procedural animation, steering, shoreline geometry.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a pond with fish in it. Before, the fish were like little toys. They were stiff, and they went around in a circle. Now a fish bends when it swims. A wiggle starts near its head and gets bigger, all the way to the tail. A fish slows down to turn. It moves away from other fish, and it turns back before it reaches the bank. When you drop in food, all the fish hurry to the middle. Sometimes two fish still pass through each other. That is not fixed yet. (Figs. P1 and P2.)

!html(god-mode-04-schooling-fish/form/pass1.html)

**For everyone.** Each fish follows a moving target that wanders through the two ovals, so its path keeps changing. Three pushes act on it: toward the target, away from any neighbor that is too close, and back to the middle of its oval when the bank is near. A fish cannot turn faster than a set limit, and it slows down the more it has to turn. The tail beats faster when the fish swims faster, and the wave reaches the tail last. When the player feeds a pear, the whole school heads for the narrow inlet between the ovals for 2.6 seconds. The rules for feeding and harvest did not change: this work is about how the fish move. (Figs. P3 and P4.)

!html(god-mode-04-schooling-fish/form/pass2.html)

**For the engineer.** Each oval has half-widths 3.85 and 3.6 units, and the centers are 4.84 apart. Let e be the angle between a fish's heading and the way it wants to go, in radians. The turn rate is w = 3.2 × e, held between −2.95 and 2.95 radians per second. The speed it aims for is s = c / (1 + 0.66 × |e|), where c is its cruising speed, so a right-angle turn cuts the speed to about half. A step is taken only if the center stays inside one of the two ovals with its half-widths cut by 1.03 units, which is why the containment test passes. Along the body, let u run from 0 at the snout to 1 at the tail. The sideways bend is y = u² × 0.167 × the sine of (f − 4.1 × u), where f is the beat, which advances at 5 + 5.3 × v for a fish at speed v. The u² keeps the head still and lets the tail swing. (Figs. P5 and P6.)

!html(god-mode-04-schooling-fish/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-04-schooling-fish/form/map1.html)

<!-- /form:map1 -->

Keep the feeding and harvest rules while making the direction of travel visible in the fins and body. Require bounded turns, continuous movement and tail oscillation at two, four and eight fish.

<!-- form:s1 -->

!html(god-mode-04-schooling-fish/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-04-schooling-fish/form/map2.html)

<!-- /form:map2 -->

Apple silicon Mac running macOS 26.7.3, Node 26.15.0 for fixed-step motion tests, Rust 1.100.1 for the inventory tests, Three.js 0.180.0 and the in-app browser for visual inspection.

## III. Procedure

<!-- form:map3 -->

!html(god-mode-04-schooling-fish/form/map3.html)

<!-- /form:map3 -->

1. Start in the project root. Define two overlapping ellipses with radii 3.85 and 3.6 world units and centers 4.84 units apart. Use the outer intersection of each radial ray for the shoreline. Sample 360 directions just inside and outside the boundary [1].

<!-- form:s2 -->

!html(god-mode-04-schooling-fish/form/s2.html)

<!-- /form:s2 -->

2. Replace uniform circular travel with a varying target. Slow into turns, cap heading change at 2.95 radians per second and steer away from neighbors. During feeding, redirect the school toward the inlet for 2.6 seconds.

<!-- form:s3 -->

!html(god-mode-04-schooling-fish/form/s3.html)

<!-- /form:s3 -->

A fish could follow this route while still looking rigid. The next step coupled the stroke rate to the fish’s speed and delayed the wave toward the tail.

<!-- form:g1 -->

!html(god-mode-04-schooling-fish/form/g1.html)

<!-- /form:g1 -->

<!-- form:b1 -->

!html(god-mode-04-schooling-fish/form/b1.html)

<!-- /form:b1 -->

3. Build nine cross sections per body. Offset the rear rings more strongly than those near the eyes. Attach a thin forked fin at the last ring and oscillate the paired side fins. Bank the body during turns [2].

<!-- form:s4 -->

!html(god-mode-04-schooling-fish/form/s4.html)

<!-- /form:s4 -->

4. Run `make test`. The motion test advances 7,200 steps per school at 60 Hz with periodic feeding. It checks center containment, turn rate, step length, minimum travel and positive and negative beat extremes [3].

<!-- form:g2 -->

!html(god-mode-04-schooling-fish/form/g2.html)

<!-- /form:g2 -->

These checks establish movement bounds. To judge the silhouette and confirm food still reaches the village, repeat the interaction in the rendered scene.

<!-- form:g3 -->

!html(god-mode-04-schooling-fish/form/g3.html)

<!-- /form:g3 -->

<!-- form:b2 -->

!html(god-mode-04-schooling-fish/form/b2.html)

<!-- /form:b2 -->

5. Run `make play`, pick six pears and feed all six at the fish farm. Observe the inlet ripples and changes in heading. Harvest a pair and inspect the meal and fish totals.

<!-- form:s5 -->

!html(god-mode-04-schooling-fish/form/s5.html)

<!-- /form:s5 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-04-schooling-fish/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Minimum individual distance traveled in 120 simulated seconds**

<!-- form:s6 -->

!html(god-mode-04-schooling-fish/form/s6.html)

<!-- /form:s6 -->

| School size | World units | Center containment |
|---|---:|---|
| 2 | 143.3 | Passed |
| 4 | 137.3 | Passed |
| 8 | 117.7 | Passed |

All ten Rust tests passed. Feeding raised the stock from two to eight. Harvest left six fish and delivered two meals. A warm browser sample with eight fish showed 60 fps and a 17.7 ms p95 frame interval.

![The connected pond with eight fish, a dock and water lilies](../03-koi.jpg)

*Fig. 1. The two lobes share a narrow inlet. Different body bends and fin orientations are visible within the same frame.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-04-schooling-fish/form/map5.html)

<!-- /form:map5 -->

The model animates swimming without simulating fluid forces. The center test cannot prove full fin clearance. Fish can overlap during tight turns, and growth still occurs immediately on feeding.

<!-- form:s7 -->

!html(god-mode-04-schooling-fish/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-04-schooling-fish/form/map6.html)

<!-- /form:map6 -->

The school now changes course and visibly flexes in a shared pond. Next, apply the same attention to visibility in the village. Center the well and check that the potter and every inward-facing entrance remain visible from the main approach.

<!-- form:g4 -->

!html(god-mode-04-schooling-fish/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Schools of two, four and eight fish were each advanced 7,200 steps at 60 steps a second, with feeding at regular times. At every step the test checked that each center was inside the safe region and that turns and steps stayed within their limits. At the end it checked the distance traveled and that each tail had beaten fully to both sides.

| Fish in the school | Least distance in 120 seconds | Centers stayed inside |
|---|---|---|
| Two fish | 143.3 units | Yes |
| Four fish | 137.3 units | Yes |
| Eight fish | 117.7 units | Yes |

!html(god-mode-04-schooling-fish/form/data.html)

The chart replays Table I, which comes from the simulated swims. Each bar is the fish that traveled least in its school, not the average.

<!-- /form:data -->

## References

[1] [Pond and steering](../../swimming.js)

[2] [Animated fish mesh](../../koi.js)

[3] [Motion test](../../swimming.test.mjs)
