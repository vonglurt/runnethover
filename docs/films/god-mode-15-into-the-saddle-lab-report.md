# Into the Saddle: Sixteen Gait Changes and the Feet That Slipped

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 15. Written by AI from pose samples and Chrome captures. Paul requested continued backlog work. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can both riders step into the saddle and change pace smoothly?”; baseline adec2f4.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-15-into-the-saddle/form/seal.html)

**TL;DR.** Switching Fern from walk to canter in one step moved some planted hooves by up to 0.807 units. Letting each foot lift and swing in turn cut the measured slip to almost nothing, and both riders now step into the saddle from a block.

**Question.** Can both riders step into the saddle and change pace smoothly?

**Summary.** Fern is the horse in God Mode, and two residents of different builds ride. Riders used to appear in the saddle at once. Now each steps up from a mounting block, with the left boot in the stirrup and the right leg swinging over, in 2.2 seconds, and steps down the same way. A second fault was harder to see. When Fern changed from a walk to a canter, hooves that should have stood still jumped by up to 0.807 units. Staggered swings fixed it: over one lake lap per rider, with 16 changes of pace each, planted hooves drifted less than a trillionth of a unit between samples. Knees cleared a simplified horse's side by only 0.009 units. Full mesh clearance and every abrupt halt were not checked.

!html(god-mode-15-into-the-saddle/form/films.html)

<!-- /form:front -->

**Abstract.** Each rider completed a lake simulation with 16 gait changes. The initial instantaneous switch displaced some planted targets by up to 0.807 units. Staggered swings reduced measured drift between consecutive planted samples below 1e-12 units. Browser captures show the new mounting block and leg swing.

**Index Terms.** Mounting, inverse kinematics, hoof contact

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern is a horse. Before, when you pressed Mount, the rider was suddenly in the saddle. Now the rider stands on a block, puts the left boot in the stirrup, swings the right leg over Fern's back, and sits down. There was something else to fix. When Fern changed from walking to running, the feet on the ground slid to a new place all at once. Feet that are standing should stay where they are. So now each foot waits, lifts up, swings forward, and comes down in its new place. (Figs. P1 and P2.)

!html(god-mode-15-into-the-saddle/form/pass1.html)

**For everyone.** A walk and a canter put the feet in different places. At any spot on the course, the program can work out where each hoof stands at a walk and where it stands at a canter. The old version switched from one answer to the other between two frames, so a hoof on the ground could jump. Before editing, the largest jump was measured: 0.80652 units. In the new version, a foot already in the air starts its swing toward the new place at once, and the standing feet leave the ground one after another. The rider got a matching change: a 2.2-second step from the block that also runs backward, for getting down. (Figs. P3 and P4.)

!html(god-mode-15-into-the-saddle/form/pass2.html)

**For the engineer.** Let x be the distance ridden since the change of pace. Each foot has a side s and an end f, both −1 or +1. A standing foot holds still for a wait c = 0.12 + 0.06 × (s + f), which is 0, 0.12 or 0.24 units. It then swings over 0.56 units. The fraction done is t = (x − c) / 0.56, eased to k = 3t² − 2t³, and the foot is at P = A + (B − A) × k, where A is its old place and B is where the new gait wants it. So every foot is settled within 0.24 + 0.56 = 0.80 units, well before the next change 10 units later. For the rider, the knee sits 0.414 units from the center line; less 0.1 for the knee and 0.305 for the horse's side, that leaves a margin of 0.009. (Figs. P5 and P6.)

!html(god-mode-15-into-the-saddle/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-15-into-the-saddle/form/map1.html)

<!-- /form:map1 -->

Replace the immediate rider swap with a reversible step from a mounting block. Keep boot and knee targets clear during timed travel.

<!-- form:s1 -->

!html(god-mode-15-into-the-saddle/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-15-into-the-saddle/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0, macOS arm64 | Pose sampling | 1,001 poses per build |
| Chrome and Playwright Core 1.56.1 | UI checks | 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-15-into-the-saddle/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. This run reused dependencies and care.wasm.

<!-- form:g1 -->

!html(god-mode-15-into-the-saddle/form/g1.html)

<!-- /form:g1 -->

2. Before editing, compare walking and cantering targets at each tenth of a unit from 0 to below 162 on the clockwise course. The maximum difference for a foot planted in both poses was 0.80652 units.

<!-- form:s2 -->

!html(god-mode-15-into-the-saddle/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-15-into-the-saddle/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Interpolate the moving feet through staggered swings. Animate the rider over 2.2 seconds in each direction. Early knee projection flipped abruptly during the swing. Bias the bend toward the outside of the horse and check adjacent samples [1].

<!-- form:s3 -->

!html(god-mode-15-into-the-saddle/form/s3.html)

<!-- /form:s3 -->

4. Run `make test`. Alternate pace every ten units starting at five. Compare adjacent planted samples, boot height and knee clearance on one lap per rider [2].

<!-- form:s4 -->

!html(god-mode-15-into-the-saddle/form/s4.html)

<!-- /form:s4 -->

### C. Verify

5. Start command 1. Separately run command 2 and command 3. Reload for a fresh care sequence.

<!-- form:s5 -->

!html(god-mode-15-into-the-saddle/form/s5.html)

<!-- /form:s5 -->

<!-- form:b2 -->

!html(god-mode-15-into-the-saddle/form/b2.html)

<!-- /form:b2 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/fern-step- node stable.browser.mjs
# command 3
node lake.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-15-into-the-saddle/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Sampled lap measurements**

<!-- form:s6 -->

!html(god-mode-15-into-the-saddle/form/s6.html)

<!-- /form:s6 -->

| Build | Changes | Maximum planted drift | Minimum lateral knee margin |
|---|---:|---:|---:|
| 1 | 16 | 7.82e-14 | 0.009 units |
| 2 | 16 | 7.82e-14 | 0.009 units |

![Rider swinging a boot over Fern above the block](../16-mount.png)

*Fig. 1. The left boot is supported by the stirrup while the other leg clears the saddle.*

<!-- form:g2 -->

!html(god-mode-15-into-the-saddle/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-15-into-the-saddle/form/map5.html)

<!-- /form:map5 -->

The initial comparison sampled two independent poses at identical positions. The final test samples moving trajectories and excludes feet in swing. The knee margin uses a cylindrical barrel approximation. These checks do not establish full mesh clearance or cover every abrupt halt.

<!-- form:s7 -->

!html(god-mode-15-into-the-saddle/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-15-into-the-saddle/form/map6.html)

<!-- /form:map6 -->

Both Chrome mounting sequences passed and each lake direction again finished in 35.27 seconds. Next use the care event format to distinguish opening a route from drinking, then test the shepherd demonstration and unprompted potter encounter.

<!-- form:g3 -->

!html(god-mode-15-into-the-saddle/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The mounting motion was sampled at 1,001 poses for each build, and leg lengths and knee movement were checked at every one. Each rider then rode one simulated lake lap, changing pace every ten units from unit five. The walk and the canter were compared beforehand at every tenth of a unit.

| Measure | Rider 1 | Rider 2 |
|---|---|---|
| Changes of pace in one lap | 16 | 16 |
| Largest planted drift, units | 7.82e-14 | 7.82e-14 |
| Smallest knee margin, units | 0.009 | 0.009 |

!html(god-mode-15-into-the-saddle/form/data.html)

The chart draws the measured numbers again. The two were measured differently: the first compares a walking pose with a cantering pose at the same spot, and the second follows Fern along the course and leaves out feet that are swinging.

<!-- /form:data -->

## References

[1] [Mount trajectory](../../mount.js) and [gait changes](../../riding.js)

[2] [Pose and lap checks](../../mount.test.mjs) and [stable trial](../../stable.browser.mjs)
