# Fern Returns: Grooming, Familiarity, and Two Riders

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 10. Written by AI from the implementation, numeric checks and Chrome trials. Paul requested continued implementation. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Will Fern return after grooming and carry both riders?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-10-fern-returns/form/seal.html)

**TL;DR.** After grooming, Fern walks away and comes back without another command, and only then can anyone fit a bridle. The return is a timer in a script, not a choice. Both residents then rode the ring and dismounted after a halt.

**Question.** Will Fern return after grooming and carry both riders?

**Summary.** Fern is the horse in God Mode. The player must pet and groom Fern, give some space, and wait for a return before the bridle and saddle are offered. In the test, waiting alone left familiarity at 0 and petting raised it to 1. Two seconds after the grooming command Fern was away, at five seconds Fern was coming back, and at seven Fern was familiar, at 3 out of 3. That score lasted through a visit to the village and went back to 0 after a reset. Two residents of different builds rode the ring and got down after a halt, with boot soles level with the stirrups at a height of 1.04 units. The return follows a timer: there is no model of what Fern prefers.

!html(god-mode-10-fern-returns/form/films.html)

<!-- /form:front -->

<!-- form:update -->

**Update, 16 December 2026.** The instant mount and dismount described here were replaced by a 2.2-second step from a mounting block. That work is told in notebook entry 15, Into the Saddle.

<!-- /form:update -->

**Abstract.** Grooming triggered a timed return without another command. Familiarity stayed at 3/3 on re-entry. Both residents rode the ring and dismounted after a halt. The trial measured a scripted interaction in one browser session.

**Index Terms.** Horse care, familiarity, riding, stirrup alignment

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Fern is a horse. You want to ride, but first you must be kind. You pet Fern. You brush Fern's coat. Then Fern walks away, and you wait. You do not call. After a little while Fern walks back to you. Now Fern knows you, and you may put on the bridle and the saddle. If you only stand and wait, nothing happens. If you try to put the bridle on too soon, the game says no. Then one friend rides around the ring, and after that another friend rides too. (Figs. P1 and P2.)

!html(god-mode-10-fern-returns/form/pass1.html)

**For everyone.** The game shows only the actions that fit the moment. At first the single choice is Pet. When that is done, Groom appears. After grooming there is nothing to press: Fern steps away, and the player can only wait. When Fern comes back, the bridle is offered, then the saddle, then a rider. The test pressed the wrong buttons on purpose, and an early bridle did nothing. It also left for the village and came back, and Fern still remembered. Once mounted, a rider can walk the ring, and must halt before getting down. Two residents of different builds took turns. All of this happened in one browser session. (Figs. P3 and P4.)

!html(god-mode-10-fern-returns/form/pass2.html)

**For the engineer.** The stable is a state machine with a clock. Each phase lists the actions it allows, and any other press is ignored. Grooming lasts 1.6 seconds and Fern stays away for 3, so the return begins at 1.6 + 3 = 4.6 seconds after the command. The walk back takes 1.5 seconds, so Fern is familiar at 4.6 + 1.5 = 6.1 seconds. That is why samples at 2, 5 and 7 seconds read away, returning and familiar. Familiarity b rises by 1 at the end of petting, of grooming and of the return, and the bridle is offered only when b = 3. In the ring, the boot sole stands at 0.55 + 0.59 − 0.10 = 1.04 units: ankle height, plus saddle height, less the boot. The top of the stirrup is at 1.02 + 0.02 = 1.04, so the two meet for both builds. (Figs. P5 and P6.)

!html(god-mode-10-fern-returns/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-10-fern-returns/form/map1.html)

<!-- /form:map1 -->

Keep tack unavailable until a return, preserve familiarity across village visits and check boots and knees on a walking mount [1].

<!-- form:s1 -->

!html(god-mode-10-fern-returns/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-10-fern-returns/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Simulation | 60 updates per second in test |
| Three.js 0.180.0, Vite 7.3.8 | Ring | Two resident builds |
| Playwright Core 1.56.1, Chrome | UI trial | Fresh 1280 × 800 page |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-10-fern-returns/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. This trial reused installed packages and care.wasm.

2. Run `make test`. Attempt early grooming, tack and riding. Wait ten simulated seconds. Then pet and wait five seconds [2].

<!-- form:s2 -->

!html(god-mode-10-fern-returns/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-10-fern-returns/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Groom once. Sample at two, five and seven seconds. Check that an early bridle attempt fails and that walking prevents dismounting.

<!-- form:s3 -->

!html(god-mode-10-fern-returns/form/s3.html)

<!-- /form:s3 -->

4. Start command 1. Run command 2 in another terminal [3]. Revisit through Village, fit tack, ride, halt and dismount twice with different riders. Reset and re-enter.

<!-- form:g1 -->

!html(god-mode-10-fern-returns/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/fern-track- node stable.browser.mjs
```

### C. Verify

5. The original outside camera put trees between rider and viewer. Move inside the ring and push trees back. Repeat with command 3, command 4 and `node smoke.mjs` for regressions. The second framing clipped the track foreground. Reduce the near distance from 5.55 to 4.65. A narrow strip remained. Repeat at 3.4 with the capture prefix `/tmp/fern-edge-`.

<!-- form:s4 -->

!html(god-mode-10-fern-returns/form/s4.html)

<!-- /form:s4 -->

<!-- form:b2 -->

!html(god-mode-10-fern-returns/form/b2.html)

<!-- /form:b2 -->

```sh
# command 3
node residents.browser.mjs
# command 4
node bakehouse.test.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-10-fern-returns/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Care and riding observations**

<!-- form:s5 -->

!html(god-mode-10-fern-returns/form/s5.html)

<!-- /form:s5 -->

| Condition | Observation | Evidence |
|---|---|---|
| Wait alone, then pet alone | Familiarity 0, then 1 | Numeric checks [2] |
| Seconds after grooming command: 2, 5 and 7 | Away, returning, familiar | Numeric checks [2] |
| Revisit, then reset | 3/3, then 0/3 | Browser trial [3] |
| Both builds | Sole and stirrup top at local height 1.04 | Numeric checks [2] |
| Controls | Two rides and dismounts passed | Browser trial [3] |

![Fern walking the ring with a mounted resident](../11-fern-ring.png)

*Fig. 1. The moving saddle, reins and near stirrup are visible after the camera correction.*

<!-- form:g2 -->

!html(god-mode-10-fern-returns/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-10-fern-returns/form/map5.html)

<!-- /form:map5 -->

The return follows a timer after care. It demonstrates an unprompted transition, with no independent preference model. Leaving pauses the ring. Reload and reset clear progress. Mount and dismount switch poses immediately. The stirrup and rider share a moving parent. Numeric checks cover local reference points and the screenshots sample two poses, leaving full collision and hoof-slip testing open.

<!-- form:s6 -->

!html(god-mode-10-fern-returns/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-10-fern-returns/form/map6.html)

<!-- /form:map6 -->

The ring provides a controlled setting for both riders. For P1 item 6, reserve a lake, infield and connected trail space on the island. Compare existing settlement elevations and camera destinations before and after the change.

<!-- form:g3 -->

!html(god-mode-10-fern-returns/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The numeric test ran the stable at 60 updates a second, pressed early and late actions, and read the phase and familiarity after each wait. A separate Chrome trial rode twice, once with each resident, revisited the stable and then reset it.

| What was done | What Fern did | Familiarity |
|---|---|---|
| Wait ten seconds, no care | Stayed | 0 |
| Pet, then wait five seconds | Leaned in | 1 |
| Two seconds after the groom command | Away | 2 |
| Five seconds after | Returning | 2 |
| Seven seconds after | Back, familiar | 3 |

!html(god-mode-10-fern-returns/form/data.html)

The chart replays the stable's own score at each step of the simulated test. It measures a script's counter, not an animal's trust.

<!-- /form:data -->

## References

[1] [Stable and care sequence](../../stable.js) and [resident rig](../../residents.js)

[2] [Care and stirrup checks](../../stable.test.mjs)

[3] [Browser trial](../../stable.browser.mjs)
