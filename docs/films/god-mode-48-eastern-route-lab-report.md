# The Eastern Route: 328 Paired Departures and the Wait That Nearly Vanished

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 48. AI record from paired simulations and Chrome survey inspection. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “How much waiting could an eastern walking route avoid?”; baseline 0cf0d0a.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-48-eastern-route/form/seal.html)

**TL;DR.** In simulation, giving walkers their own eastern path cut the average wait from 24.95 seconds to 0.14. The path is only a preview, because its stairs would need supports up to 9.57 units high.

**Question.** How much waiting could an eastern walking route avoid?

**Summary.** A proposed cart road and the existing walking trail both climb the mountain between High pass and the Caldera rim. The trial compared two ways to keep carts and walkers apart over 328 paired departures each. When one of them had to have the whole shared route to itself, all 328 pairs conflicted at first and the average wait was 24.95 seconds. With an eastern path that meets the cart road only near its two ends, 35 pairs conflicted at first and the average wait was 0.14 seconds. After scheduling, neither route had a conflict. The eastern stairs need up to 9.57 units of support, so the path stays a preview. The simulation sends one cart and one walker at a time and nobody stops on the way. When this report was written, nothing in the live game moved differently.

!html(god-mode-48-eastern-route/form/films.html)

<!-- /form:front -->

**Abstract.** Across 328 departure pairs per route, average delay fell from 24.95 seconds under exclusive use to 0.14 seconds with two terminal crossings. The eastern stairs require up to 9.57 units of support, so the proposal remains in preview.

**Index Terms.** pedestrian access, mountain freight, scheduling, contour trails

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** A cart and a walker both want to go up the same mountain. The road is too narrow for both, so one has to wait until the other is all the way through. That is a long wait. Now draw the walker a path of their own, farther around the hill. The two paths touch only near the bottom and near the top. Almost nobody has to wait anymore. There is a catch: part of the new path would stand on very tall legs, much taller than a person. So for now it is only a drawing in the game, and nobody walks on it. (Figs. P1 and P2.)

!html(god-mode-48-eastern-route/form/pass1.html)

**For everyone.** In God Mode, farm carts may one day climb to the Caldera rim, the edge of the volcano's lake basin. Walkers already climb there from High pass, below. Both the cart road and the eastern path in this trial are proposals. The trial sent out one cart and one walker in pairs, up or down, at two walking speeds and with different head starts. Whoever left first went first, and a tie went to the cart. Sharing one route meant that the second traveler waited for the first to finish the whole trip. With the eastern path, they shared only two short crossings, one at each end. The waiting almost disappeared. The stairs, though, would stand as much as 9.57 units above the ground, so the path was not built. (Figs. P3 and P4.)

!html(god-mode-48-eastern-route/form/pass2.html)

**For the engineer.** Each crossing gives a traveler a time window from A to B, where A = t + a / v and B = t + b / v. Here t is the departure time, a and b are the distances along the route where the crossing starts and ends, and v is the speed: 6 units a second for the cart, 1.85 or 4.5 for the walker. Two windows conflict when each begins before the other has ended plus a guard of 0.5 seconds. The later departure is then delayed until the windows clear. On the shared route, the crossing is the whole route. On the eastern route, a crossing covers the approaches within 2.6 units of each other, padded by one unit. The number of pairs, n, is the product of two cart directions, two walker directions, two walking speeds and 41 departure offsets, which is 328. (Figs. P5 and P6.)

!html(god-mode-48-eastern-route/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-48-eastern-route/form/map1.html)

<!-- /form:map1 -->

Compare waiting and conflicts while keeping High pass, Caldera rim and both mine branches connected.

<!-- form:s1 -->

!html(god-mode-48-eastern-route/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-48-eastern-route/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Departure trials | Cart 6, walker 1.85 or 4.5 units/s |
| Chrome and Vite 7.3.8 | Preview | 1280 × 800 |

<!-- form:s2 -->

!html(god-mode-48-eastern-route/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-48-eastern-route/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root run command 1. Compare the revised cart centerline with the existing climb. Interior approaches within 2.6 units require exclusive use of the full route in this trial.

<!-- form:s3 -->

!html(god-mode-48-eastern-route/form/s3.html)

<!-- /form:s3 -->

<!-- form:g1 -->

!html(god-mode-48-eastern-route/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node mountain-access.test.mjs
```

### B. Change one condition

2. Route walkers east to the quartz path, then back to the rim. Keep the same endpoints. Pad each shared crossing by one unit and reserve a half-second gap. Give the earlier departure priority, with carts first on ties.

<!-- form:s4 -->

!html(god-mode-48-eastern-route/form/s4.html)

<!-- /form:s4 -->

3. Test both directions independently, both walking speeds and integer departure offsets from −20 to 20 seconds. Replay at 20 Hz. Limit the proposed stair gradient to 0.75 by raising low stations above terrain.

### C. Verify

4. Run `make test` and command 2. Start command 3. Run command 4. Select Caldera → Cart survey → Preview road → Compare access.

<!-- form:s5 -->

!html(god-mode-48-eastern-route/form/s5.html)

<!-- /form:s5 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 4
CAPTURE=/tmp/path- node mountain-freight.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-48-eastern-route/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Delay per departure pair and overlapping reservation windows**

| Route | Horizontal length | Initial conflicts | Scheduled conflicts | Mean wait | Maximum wait |
|---|---:|---:|---:|---:|---:|
| Shared | 126.77 | 328 | 0 | 24.95 s | 68.03 s |
| East | 58.34 | 35 | 0 | 0.14 s | 3.18 s |

During simultaneous east-route travel, the minimum sampled horizontal separation was 4.44 units. The shared trial serialized all trips. The stairs meet the quartz path and both endpoints at ground height. Tests, browser checks and build passed.

<!-- form:s6 -->

!html(god-mode-48-eastern-route/form/s6.html)

<!-- /form:s6 -->

<!-- form:g2 -->

!html(god-mode-48-eastern-route/form/g2.html)

<!-- /form:g2 -->

<!-- form:b1 -->

!html(god-mode-48-eastern-route/form/b1.html)

<!-- /form:b1 -->

![Gold eastern walking proposal and red high-support spans alongside the teal cart route](../48-access.png)

*Fig. 1. Red spans exceed two units of support. The highest reaches 9.57 units.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-48-eastern-route/form/map5.html)

<!-- /form:map5 -->

The comparison changes route length and access rules together. It assumes uninterrupted travel, one pair at a time and no traffic entering from mine branches. The preview checks centerlines. It does not reserve physical waiting areas or change live movement.

<!-- form:s7 -->

!html(god-mode-48-eastern-route/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-48-eastern-route/form/map6.html)

<!-- /form:map6 -->

Test longer contour bends to reduce support height. Repeat the paired trial and check the mine junctions before considering integration.

<!-- form:g3 -->

!html(god-mode-48-eastern-route/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each route was tried with the same 328 paired departures: both directions for the cart, both for the walker, two walking speeds, and whole-second offsets from −20 to 20. The wait is the delay added to a pair by the schedule. A conflict is a pair whose crossing windows overlap.

| Measurement | Shared route | Eastern route |
|---|---|---|
| Horizontal length | 126.77 | 58.34 |
| Conflicts before scheduling | 328 | 35 |
| Conflicts after scheduling | 0 | 0 |
| Mean wait | 24.95 s | 0.14 s |
| Maximum wait | 68.03 s | 3.18 s |

!html(god-mode-48-eastern-route/form/data.html)

The chart is a replay of the numbers in Table I. They come from a simulation of one cart and one walker at a time along lines drawn on the terrain, not from traffic in the live game.

<!-- /form:data -->

## References

[1] [Route and reservation model](../../mountain-access.js)

[2] [Independent replay](../../mountain-access.test.mjs)

[3] [Browser survey](../../mountain-freight.browser.mjs)
