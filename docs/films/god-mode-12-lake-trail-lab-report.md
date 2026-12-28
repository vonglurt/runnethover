# The Lake Trail: Level Ground to Willow Lake and Back

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 12. Written by AI from numeric and browser trials. Paul requested a local commit and continued implementation. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can Fern reach the shore and return on level ground?”; baseline 743517b.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-12-lake-trail/form/seal.html)

**TL;DR.** Yes. Fern carried a rider 63.675 units from the stable to Willow Lake and back, on level ground all the way. The rider sets the pace, but the line itself is fixed.

**Question.** Can Fern reach the shore and return on level ground?

**Summary.** Fern is the horse in God Mode, and until now Fern could be ridden only around a small ring. This work adds a trail from South stable, past a timber lookout, to the dock at Willow Lake. It is 63.675 units long. Four simulated rides covered it both ways, at a walk of 1.65 units a second and a canter of 4.6. At every sample the ground under all four hooves had a height of 0, and a standing hoof moved by less than two trillionths of a unit, which is rounding in the arithmetic. Fern never came closer than 4.11 units to the center of a tested tree or the lookout. In Chrome a rider went out, turned around, came back and dismounted. The tests do not cover sudden turns, changes of speed or shapes that overlap.

!html(god-mode-12-lake-trail/form/films.html)

<!-- /form:front -->

**Abstract.** Fern completed a guided 63.675-unit trail to Willow Lake and back. Four simulated traversals kept hoof targets on level terrain. The browser trial included one speed change and a return to the ring.

**Index Terms.** Gait, stance, terrain, trail riding

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern is a horse. Fern used to go around and around in a little ring. Now there is a path to the lake. It goes from the stable, past a tall wooden lookout, to the water. The ground is flat all the way, so Fern does not have to climb. The rider can say walk, canter or stop. A canter is a fast, bouncy run. When Fern puts a hoof down, it stays put until it is time to lift it again. At the lake Fern turns around and goes home. (Figs. P1 and P2.)

!html(god-mode-12-lake-trail/form/pass1.html)

**For everyone.** The trail is a smooth curve drawn through 11 points. The player does not steer. They choose the pace and the direction, and Fern follows the line, as a tram follows its track. The program keeps one number, the distance ridden, and from it works out where Fern is, which way Fern faces and where each hoof belongs. A hoof on the ground is tied to a spot in the world, not to the horse, so it cannot slide as the body goes by. Trees were left out wherever they would stand too near the path. Then a test rode the whole trail four times and measured the ground, the hooves, the bends and the distance to every tree and to the lookout. (Figs. P3 and P4.)

!html(god-mode-12-lake-trail/form/pass2.html)

**For the engineer.** Let d be the distance ridden and L the length of one stride: 1.24 units at a walk, 2.6 at a canter. The fraction of the stride completed is f, the part of d / L + c after the decimal point, where c is a fixed offset for each leg. A hoof stands while f is at most m, which is 0.6 at a walk and 0.35 at a canter. On the way out, its spot along the trail is q = d + (m / 2 − f) × L. As d grows, f × L grows by the same amount, so q does not change until the hoof lifts. A hoof therefore stands for m × L units of travel: 0.744 at a walk and 0.91 at a canter. Heading is limited by the bends. The tightest has a radius of about 1.9 units, and a canter covers 4.6 / 60 = 0.0767 units a sample, so the heading changes by at most about 0.0767 / 1.9 = 0.04 radians. The test measured 0.0397. (Figs. P5 and P6.)

!html(god-mode-12-lake-trail/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-12-lake-trail/form/map1.html)

<!-- /form:map1 -->

Connect the stable, lookout and dock. Test level footing and clearance on turns before starting the racecourse.

<!-- form:s1 -->

!html(god-mode-12-lake-trail/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-12-lake-trail/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Motion checks | 60 samples per simulated second |
| Three.js 0.180.0, Playwright Core 1.56.1 | Chrome trial | 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-12-lake-trail/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. The project had no local Git history. Save the working game as 743517b. At that point Fern rode only in the ring.

<!-- form:s2 -->

!html(god-mode-12-lake-trail/form/s2.html)

<!-- /form:s2 -->

2. From the project root use `npm ci` and `make web` on a clean checkout. This run reused installed packages and care.wasm.

### B. Change one condition

3. Put the existing horse on a distance-sampled curve. Anchor planted hooves in world coordinates. Run `make test` to traverse both ways at 1.65 and 4.6 units per second [1].

<!-- form:s3 -->

!html(god-mode-12-lake-trail/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-12-lake-trail/form/b1.html)

<!-- /form:b1 -->

4. Run command 1 and separately command 2. The fresh page starts with no familiarity [2].

<!-- form:s4 -->

!html(god-mode-12-lake-trail/form/s4.html)

<!-- /form:s4 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/ride- node riding.browser.mjs
```

### C. Verify

5. Walk, halt, canter past the lookout, stop at shore, reverse, return and dismount. Inspect the two captures. Reload to reset.

<!-- form:s5 -->

!html(god-mode-12-lake-trail/form/s5.html)

<!-- /form:s5 -->

<!-- form:b2 -->

!html(god-mode-12-lake-trail/form/b2.html)

<!-- /form:b2 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-12-lake-trail/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Four simulated traversals [1]**

<!-- form:s6 -->

!html(god-mode-12-lake-trail/form/s6.html)

<!-- /form:s6 -->

| Measure | Observation |
|---|---:|
| Ground elevation under sampled hooves | 0 |
| Maximum stance drift per sample | Below 2e-12 units |
| Maximum heading change per sample | 0.0397 radians |
| Minimum distance to tested tree or lookout center | 4.11 units |

![Mounted rider passing the timber lookout](../13-willow-trail.png)

*Fig. 1. Fern canters past the lookout at 39 displayed units from the stable.*

<!-- form:g1 -->

!html(god-mode-12-lake-trail/form/g1.html)

<!-- /form:g1 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-12-lake-trail/form/map5.html)

<!-- /form:map5 -->

The browser completed the return and dismount. The numeric tests measure targets during steady movement and center distances. They omit mesh intersections, instant reversals and transitions between speeds. The player controls pace and direction along a fixed line.

<!-- form:s7 -->

!html(god-mode-12-lake-trail/form/s7.html)

<!-- /form:s7 -->

<!-- form:g2 -->

!html(god-mode-12-lake-trail/form/g2.html)

<!-- /form:g2 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-12-lake-trail/form/map6.html)

<!-- /form:map6 -->

The approach supports a guided ride. For P1 item 8, time one complete circuit and reject a finish with a missing gate.

<!-- form:g3 -->

!html(god-mode-12-lake-trail/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Each of the four simulated rides covered the whole trail at 60 samples a second: out and back, at a walk and at a canter. At every sample the test read the ground under all four hooves, how far any standing hoof had moved, the change in heading, and the distance to every tree and to the lookout. At the speeds used, one way takes about 39 seconds at a walk and 14 at a canter.

| Check, four rides | Result |
|---|---|
| Height of the ground under the hooves | 0 |
| Movement of a standing hoof, per sample | Below 2e-12 units |
| Largest change of heading, per sample | 0.0397 radians |
| Nearest tree or lookout center | 4.11 units |
| Browser ride, out and back | Completed |

!html(god-mode-12-lake-trail/form/data.html)

The chart is a simulation: the game's own hoof rule was run over two strides on the straight part of the trail, for one rear hoof.

<!-- /form:data -->

## References

[1] [Trail geometry](../../riding.js) and [motion checks](../../riding.test.mjs)

[2] [Browser trial](../../riding.browser.mjs)
