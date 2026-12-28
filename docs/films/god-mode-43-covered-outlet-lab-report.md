# The Covered Outlet: Water under the Trail, a Timed Lift, Every Bed Filled

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 43. AI record from voxel surveys, transfer tests and Chrome gameplay. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a covered outlet feed the upper terrace without cutting the trail?”; baseline 0df933e.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-43-covered-outlet/form/seal.html)

**TL;DR.** A covered route carries Crater Lake's overflow beneath the rim trail, with more than five units of ground above it, and a timed lift raises it to the rice. Three strokes of the lift filled all three beds. The underground route is a surveyed line with two ends; no tunnel was dug in the game's terrain.

**Question.** Can a covered outlet feed the upper terrace without cutting the trail?

**Summary.** Crater Lake and the highest rice bed sit at the same height, 16.50, so water cannot simply run from one to the other, and a walking trail crosses the rim between them. This experiment surveyed a covered route that starts at 16.40, drops to 15.70, and passes beneath two trail cells with more than five units of cover. At its end a lift raises a bucket to 17.80, four units of water at a time, two seconds a stroke. In a simulated trial, three strokes moved 12 units. With the middle gate open, the three beds took three units each and three spilled. With it closed, only the upper bed filled and nine spilled. The lift costs no energy in the game, and the route underground is modeled only by its slope and its ends.

!html(god-mode-43-covered-outlet/form/films.html)

<!-- /form:front -->

**Abstract.** A descending route crosses beneath two trail cells with more than five units of cover. A timed lift raises four water units per cycle. Three cycles filled all beds with the middle gate open. The conduit is modeled by its grade and endpoints.

<!-- form:g1 -->

!html(god-mode-43-covered-outlet/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** rice terraces, covered channel, water lift, trail clearance

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** The lake is up high, and the rice is up high too, at just the same height. Water only runs downhill, so it will not go across by itself. And there is a path in between, where people walk. Nobody wanted to dig a ditch through the path. So the water goes under it. It runs down a hidden pipe, deep below the walkers' feet. At the other end is a bucket on a wheel. The bucket comes up full, tips, and the water runs down a little slide into the top rice bed. Then it runs on to the next bed and the next. Three buckets are enough for all three. (Figs. P1 and P2.)

!html(god-mode-43-covered-outlet/form/pass1.html)

**For everyone.** In the experiment before this one, water left the lake and appeared in the rice beds with no route between them. Now it has one. An inlet with a grate takes overflow near the lake's edge. A covered route slopes gently down for eight cells and passes under two cells of the trail. At the end stands a wooden lift with a wheel, a bucket and a short trough. Each press of the button takes four units from the channel, and the lift needs two seconds to raise and pour them. While it is moving, a second press is refused, so no water can be taken twice. The old spring on the rim still works for anyone who wants water at once. Walkers on the trail see no change. (Figs. P3 and P4.)

!html(god-mode-43-covered-outlet/form/pass2.html)

**For the engineer.** Heights first. The lake at 16.50 and the upper bed at 16.50 leave a drop of zero, so gravity alone does nothing. The route falls from 16.40 to 15.70, a drop of 0.70 in seven steps of 0.10. The lift raises water by h = 17.80 − 15.70 = 2.10, which clears the bed by 17.80 − 16.50 = 1.30. Now the water. Let D be the units diverted, W the units held in the beds, X the spill, and T the load on the lift, which is 4 during a stroke and 0 between strokes. The test checks D = W + X + T before and after each discharge. After three strokes T = 0 and D = 12. With the middle gate open, 12 = 9 + 3. With it closed, 12 = 3 + 9. At 2 seconds a stroke, 12 units need at least 6 seconds. (Figs. P5 and P6.)

!html(god-mode-43-covered-outlet/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-43-covered-outlet/form/map1.html)

<!-- /form:map1 -->

Preserve the rim trail, provide enough elevation to reach the upper bed and account for withdrawals during movement.

<!-- form:s1 -->

!html(god-mode-43-covered-outlet/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-43-covered-outlet/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and transfer checks | Eight samples along x = −47.5 |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, three repaired gates |

<!-- form:g2 -->

!html(god-mode-43-covered-outlet/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-43-covered-outlet/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root inspect the full lake and upper bed in [1]. Both sit at 16.50. Experiment 42 transferred spill instantly.

<!-- form:s2 -->

!html(god-mode-43-covered-outlet/form/s2.html)

<!-- /form:s2 -->

### B. Change one condition

2. Replace instant diversion with a two-second lift [2]. Descend from 16.40 to 15.70 beneath the rim. Raise the bucket to 17.80. Keep the separate spring available.

<!-- form:s3 -->

!html(god-mode-43-covered-outlet/form/s3.html)

<!-- /form:s3 -->

3. Start with 12 stored units. Attempt a second withdrawal during each stroke and check the balance before and after discharge. Repeat with the middle gate closed. Angle the inspection camera sideways because the trough hid the bucket head-on.

### C. Verify

4. Run `make test` and command 1. Start command 2, then run command 3 and command 4.

<!-- form:s4 -->

!html(god-mode-43-covered-outlet/form/s4.html)

<!-- /form:s4 -->

<!-- form:b1 -->

!html(god-mode-43-covered-outlet/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node_modules/.bin/vite build
# command 2
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 3
LIFT_CAPTURE=/tmp/lift-side.png node geology.browser.mjs
# command 4
node mine-walk.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-43-covered-outlet/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Twelve diverted units after three strokes**

<!-- form:s5 -->

!html(god-mode-43-covered-outlet/form/s5.html)

<!-- /form:s5 -->

| Middle gate | Upper | Middle | Lower | Spill |
|---|---:|---:|---:|---:|
| Open | 3 | 3 | 3 | 3 |
| Closed | 3 | 0 | 0 | 9 |

<!-- form:b2 -->

!html(god-mode-43-covered-outlet/form/b2.html)

<!-- /form:b2 -->

Both crossings retained over five units of cover. Repeated withdrawals during a stroke were rejected. Tests, build and both browser scenarios passed.

![Water running down the wooden trough into the upper rice bed](../43-lift.png)

*Fig. 1. Inspect lift during the second diversion after a spring harvest. Four units are still in transit.*

<!-- form:g3 -->

!html(god-mode-43-covered-outlet/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-43-covered-outlet/form/map5.html)

<!-- /form:map5 -->

The inlet grate and lift mark the ends of the surveyed underground route. No tunnel is excavated in the height field. The channel stores water without transit delay. The lift has no energy cost and the spring remains unlimited.

<!-- form:s6 -->

!html(god-mode-43-covered-outlet/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-43-covered-outlet/form/map6.html)

<!-- /form:map6 -->

Keep the trail and covered alignment. Next survey the mountain approach for cart grades, turning radii and clearance.

<!-- form:g4 -->

!html(god-mode-43-covered-outlet/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The survey read the ground at eight points along one line and checked three things: the route falls at every step, it stays under the ground beyond the inlet, and it passes below the trail at two cells with more than five units of cover. The transfer trial filled the channel with 12 units and ran three strokes, once with the middle gate open and once with it closed. A second press was tried during every stroke and refused every time.

| Middle gate | Upper bed | Middle bed | Lower bed | Held in all | Spilled | Total |
|---|---|---|---|---|---|---|
| Open | 3 | 3 | 3 | 9 | 3 | 12 |
| Closed | 3 | 0 | 0 | 3 | 9 | 12 |

!html(god-mode-43-covered-outlet/form/data.html)

The chart is a replay of the simulated results in Table I, with the beds added together. The trial moved numbers between counters in the game's own code; no real pump or tunnel was tested.

<!-- /form:data -->

## References

[1] [Terrain and water accounting tests](../../crater.test.mjs)

[2] [Lift and conduit](../../water-lift.js)

[3] [Gameplay check](../../geology.browser.mjs)
