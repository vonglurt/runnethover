# Five Houses: One Well, Every Doorway in View, and a Working Potter

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 5. AI-written development record based on Paul’s brief, layout tests and browser inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can five houses share a well without blocking the potter?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-05-five-houses/form/seal.html)

**TL;DR.** Five houses now stand around one well with every door facing it, and 505 sampled points along the potter's path found no conflict with a house. A clear path was not the same as a clear view: one door was hidden, so a tour now stops in front of each house.

**Question.** Can five houses share a well without blocking the potter?

**Summary.** The village's scattered houses were replaced by five different buildings on an open arc around a well, between 6.85 and 7.10 units from its center. Each house is turned so that its front points at the well, and all five front lines were checked to meet it. The potter's path was sampled at 101 points against each of the five houses, 505 checks in all, with a margin of 0.52 units, and none came too close. The first picture showed another problem: the boathouse hid its own door from the main camera. The layout stayed, and a house tour was added with a stop in front of each door. With the stone moved, the potter reached the well and made a vessel. The numbers cover the main walls only, not roof overhangs, side extensions or plants.

!html(god-mode-05-five-houses/form/films.html)

<!-- /form:front -->

**Abstract.** Five buildings face a common well. A frontage tour makes each doorway visible, including the boathouse entrance hidden from the main camera. Clearing the stone still allowed the potter to reach water and make a vessel.

**Index Terms.** Radial layout, camera placement, visibility.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Five houses want to share one well. So you put the well in the middle and the houses around it, like friends sitting around a campfire. Every house looks at the well, and every front door faces it. But you leave a gap in the circle, because the potter walks in from that side to get water. Then you look at your village, and one house has turned its back to you. You cannot see its door. The house is in the right place. You are standing in the wrong place. So you take a walk and stop in front of each house, and now you see all five doors. (Figs. P1 and P2.)

!html(god-mode-05-five-houses/form/pass1.html)

**For everyone.** The village needed to look like a place where people meet, and it still had to work. The potter's scene was already there: a stone lies on the path from the west, the player moves it, and the potter walks to the well. New houses could have blocked that walk. So two things were checked by numbers. Does each front door point at the well? Does the path stay clear of every house, with room to spare? Both passed. Then came a thing the numbers did not check. From the usual camera, the boathouse stood with its side to the viewer and covered its own door. Moving the house would have broken the circle, so the camera got a tour: pottery, bakehouse, weaver's loft, pear cottage and boathouse, one stop each. (Figs. P3 and P4.)

!html(god-mode-05-five-houses/form/pass2.html)

**For the engineer.** The well stands at W = (10, −3) on the ground. A house at angle a, measured clockwise from north, and at distance r from the well has its center H at x = 10 + r sin a and z = −3 − r cos a. It is turned by −a, so its front direction is u = (−sin a, cos a), and H + r u = W exactly: walk straight out of the front for a distance r and you are at the well. The test allows an error of one hundred-millionth of a unit. For the path, each sample point is turned into the house's own axes, giving a sideways distance s and a front-to-back distance f from the center. With width w and depth d, the point is clear when |s| > w / 2 + 0.52 or |f| > d / 2 + 0.52. With 101 points and 5 houses, that makes 505 checks. (Figs. P5 and P6.)

!html(god-mode-05-five-houses/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-05-five-houses/form/map1.html)

<!-- /form:map1 -->

Replace the scattered houses with a common green. Vary the silhouettes, align every entrance to the well and keep the western approach playable.

<!-- form:s1 -->

!html(god-mode-05-five-houses/form/s1.html)

<!-- /form:s1 -->

## II. Equipment

<!-- form:map2 -->

!html(god-mode-05-five-houses/form/map2.html)

<!-- /form:map2 -->

Apple silicon Mac, macOS 26.7.3, Node 26.15.0, Rust and Cargo 1.100.1, Make, Three.js 0.180.0, Vite 7.3.8 and the in-app browser.

## III. Procedure

<!-- form:map3 -->

!html(god-mode-05-five-houses/form/map3.html)

<!-- /form:map3 -->

1. Place the well at ground coordinates (10, −3). Arrange five houses on an open arc at radii from 6.85 to 7.10 world units. Rotate each local front axis toward the center [1].

<!-- form:g1 -->

!html(god-mode-05-five-houses/form/g1.html)

<!-- /form:g1 -->

2. Run `make test`. Extend each front axis by the home radius and check that it reaches the well. Transform 101 samples along the potter’s route into each house’s local coordinates. Check each against the main footprint plus a 0.52-unit allowance [2].

<!-- form:s2 -->

!html(god-mode-05-five-houses/form/s2.html)

<!-- /form:s2 -->

A clear footprint does not guarantee a clear view. The first render hid the boathouse door behind its own side wall. We kept the radial arrangement and changed the viewpoint.

<!-- form:s3 -->

!html(god-mode-05-five-houses/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-05-five-houses/form/b1.html)

<!-- /form:b1 -->

3. Add a camera stop along each front axis. Build with `make play`, or rebuild a running preview with `make web` and reload. Choose Village and Tour homes. Advance through the pottery, bakehouse, weaver’s loft, pear cottage and boathouse. Inspect doors beneath the different rooflines.

<!-- form:s4 -->

!html(god-mode-05-five-houses/form/s4.html)

<!-- /form:s4 -->

4. Return with Back to well. Drag the stone beside the western path onto the grass. Wait for the potter to reach the well and complete the vessel.

## IV. Results

<!-- form:map4 -->

!html(god-mode-05-five-houses/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Verification**

<!-- form:s5 -->

!html(god-mode-05-five-houses/form/s5.html)

<!-- /form:s5 -->

| Check | Result |
|---|---|
| Door axes intersect well | 5 of 5 |
| Sampled main footprint conflicts | 0 of 505 |
| Doorways visible on individual tour stops | 5 of 5 |
| Potter completed vessel | Yes |
| Regression checks | Ten Rust tests and three school sizes passed |

![Houses grouped around a well, with the potter to the west](../04-square.jpg)

*Fig. 1. The main approach leaves the well and the blocked route visible. The blue boathouse is best viewed from its tour stop.*

<!-- form:g2 -->

!html(god-mode-05-five-houses/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-05-five-houses/form/map5.html)

<!-- /form:map5 -->

The visual check covers the default approach and five selected camera stops. The numerical check excludes roof overhangs, extensions and landscaping. Interiors remain outside this milestone.

<!-- form:s6 -->

!html(god-mode-05-five-houses/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-05-five-houses/form/map6.html)

<!-- /form:map6 -->

The square preserves the original water encounter. The bakehouse is the next candidate for household inspection. Test whether a meal can move from pantry to table exactly once across repeated visits.

<!-- form:g3 -->

!html(god-mode-05-five-houses/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Two things were measured by a program and one by eye. The program checked that each front line meets the well and that each path point is clear of each house. The eye check looked at the door at each tour stop. The table gives each house's distance from the well, its size, and the nearest that any path point comes to its main walls, measured along the house's own axes.

| House | Distance from the well | Width | Depth | Nearest path point |
|---|---|---|---|---|
| Pottery | 6.85 | 3.34 | 2.65 | 1.36 |
| Bakehouse | 7.10 | 3.75 | 3.15 | 3.97 |
| Weaver's loft | 6.85 | 3.02 | 2.75 | 6.21 |
| Pear cottage | 6.95 | 3.64 | 2.52 | 7.28 |
| Boathouse | 7.05 | 3.95 | 3.34 | 7.04 |

!html(god-mode-05-five-houses/form/data.html)

The chart is a simulation made for this film: the report's own path test, run again over the same 101 points and the house sizes in the game's source, keeping the smallest gap instead of only pass or fail.

<!-- /form:data -->

## References

[1] [House dimensions and orientation](../../village.js)

[2] [Layout tests](../../village.test.mjs)
