# Western Runoff: One Storm Doubles the Bean Deliveries

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 32. AI record from simulated freight trials, Chrome controls and a game capture. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can western runoff sustain more bean deliveries?”; baseline 62ff455.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-32-western-runoff/form/seal.html)

**TL;DR.** One storm doubled the bean deliveries, from three crates to six, in a two-minute trial. Its seven units of runoff filled a tank, six of them grew three crates, and one was lost to overflow.

**Question.** Can western runoff sustain more bean deliveries?

**Summary.** The bean field in the farm valley normally refills on a timer, whether or not it rains. This experiment added an optional rule: the field draws from a water tank, called a cistern, that fills only with runoff from the western side of the ridge. Two simulated runs of two minutes began with three crates of beans and the resident Sol driving the cart. With a dry tank, Sol delivered the three crates and had no more. After one storm with wind from the west, Sol delivered six. The storm sent seven units to a tank that holds six, so one spilled, and the six grew three crates. The gain matches the water exactly. It is also limited to it: with no second storm the tank was empty and the field stopped. The crop yield is a fixed rule of the game.

!html(god-mode-32-western-runoff/form/films.html)

<!-- /form:front -->

**Abstract.** Starting from three crates, Sol delivered three with an empty cistern and six after one west-wind pulse. The pulse supplied seven spill units, six consumed and one lost to overflow. This optional rule uses a fixed crop yield.

<!-- form:g1 -->

!html(god-mode-32-western-runoff/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** irrigation, cistern, runoff, freight

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Beans cannot grow without water. But in the game they could grow all by themselves, even when it was dry. So a new rule was tried. There is a big tank next to the bean field. When it rains on the hill, water runs down and fills the tank. Every bit of water that the beans drink comes out of the tank. Sol drives a cart and carries the beans away. With no rain, Sol had three crates to carry, and then there were none. After one rainstorm, the beans could grow three more. Sol carried six. Then the tank was empty, and everyone had to wait for more rain. (Figs. P1 and P2.)

!html(god-mode-32-western-runoff/form/pass1.html)

**For everyone.** The usual rule is a timer that adds one crate of beans every ten seconds, with no water needed. Under the optional new rule, each ten-second chance costs two units from the tank, and there must be room for the crate: the store holds six. One west-wind storm brings 12 units to the farm side of the ridge. The soil and the slope keep five, and seven reach the tank. It holds six, so one is lost. Six units pay for three crates. Together with the three crates that were ready at the start, that is six deliveries. Two side checks closed the loopholes. A storm with wind from the east sent nothing to the tank, and a full crate store used no water at all. (Figs. P3 and P4.)

!html(god-mode-32-western-runoff/form/pass2.html)

**For the engineer.** Let S be the western spill, U the water used, V the overflow and R the water remaining. The test checks that S = U + V + R at every one of 7,200 ticks. After one west storm, 7 = 6 + 1 + 0. In the dry run every term is zero. Let B be the crates ready at the start and D the crates delivered. A crate costs two units, so the supply is B + U / 2 = 3 + 6 / 2 = 6, and the trial delivered D = 6. With U = 0 the supply is 3, and D = 3. So D equals the supply in both runs, and the cart was not the limit. The capacity is C = 6, so the most that one filling can grow is C / 2 = 3 crates, which takes three chances, or 30 seconds. After that R = 0, and nothing more grows until it rains. (Figs. P5 and P6.)

!html(god-mode-32-western-runoff/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-32-western-runoff/form/map1.html)

<!-- /form:map1 -->

Check that only western spill supplies the lowland tank, that a full store stops water use and that an irrigated field supports additional deliveries.

<!-- form:s1 -->

!html(god-mode-32-western-runoff/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-32-western-runoff/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Delivery model | 7,200 ticks per run, depot accepting cargo |
| Vite 7.3.8 and Chrome | Interactive controls | Fresh game at 1280 × 800 |

<!-- form:g2 -->

!html(god-mode-32-western-runoff/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-32-western-runoff/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the repository run command 1. Timed production adds a crate every ten seconds up to six. Preserve that default and opt into the same irrigated rule for both trials.

<!-- form:s2 -->

!html(god-mode-32-western-runoff/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-32-western-runoff/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
git show 62ff455:freight.js
```

### B. Change one condition

2. Start Sol with three bean crates in each run. Keep one tank dry and apply one west-wind pulse to the other. Each ten-second production opportunity requires two units and one free slot. Check captured, consumed and overflowing water against total western spill at every tick [1].

<!-- form:s3 -->

!html(god-mode-32-western-runoff/form/s3.html)

<!-- /form:s3 -->

3. Separately apply an east-wind pulse on dry ground and verify zero tank inflow. Fill the tank and set the store to six. Check that a production opportunity costs no water [2].

### C. Verify

4. Run `make test` and command 2. With Vite on port 4173 run command 3. Check one delivery, drawdown, dry reset, mode switching and village service [3].

<!-- form:s4 -->

!html(god-mode-32-western-runoff/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/cistern.png node cistern.browser.mjs && node drainage.browser.mjs && node smoke.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-32-western-runoff/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Two-minute irrigation trials**

<!-- form:s5 -->

!html(god-mode-32-western-runoff/form/s5.html)

<!-- /form:s5 -->

| Initial condition | Delivered crates | Water used | Overflow | Remaining |
|---|---:|---:|---:|---:|
| Dry | 3 | 0 | 0 | 0 |
| West pulse | 6 | 6 | 1 | 0 |

<!-- form:b2 -->

!html(god-mode-32-western-runoff/form/b2.html)

<!-- /form:b2 -->

![Full cistern feeding the bean field with Sol assigned and one unit of overflow](../32-cistern.png)

*Fig. 1. The tank holds six units before the first draw. Sol has loaded one of the initial three crates.*

<!-- form:g3 -->

!html(god-mode-32-western-runoff/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-32-western-runoff/form/map5.html)

<!-- /form:map5 -->

The additional three shipments match three successful draws. The simulation assumes immediate capture from above the tank and a gravity outlet to the field. It omits hydraulic losses, crop growth stages and autonomous seasonal recharge. The build passed with the existing chunk warning.

<!-- form:s6 -->

!html(god-mode-32-western-runoff/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-32-western-runoff/form/map6.html)

<!-- /form:map6 -->

Western runoff supports three extra shipments in this fixture. Next curve the freight roads and verify that every cart remains on the road and reaches the relocated depot.

<!-- form:g4 -->

!html(god-mode-32-western-runoff/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Each run lasted 7,200 ticks at 60 ticks a second, with a depot that always accepted cargo. Both began with three crates and used the same irrigated rule, so the only difference was one west-wind storm before the clock started. At every tick the script compared the western spill with the water stored, used and lost. A separate check sent an east-wind storm over dry ground and found nothing in the tank.

| Measure | Dry tank | One west storm |
|---|---|---|
| Western spill | 0 | 7 |
| Water used | 0 | 6 |
| Overflow | 0 | 1 |
| Remaining | 0 | 0 |
| Crates delivered | 3 | 6 |

!html(god-mode-32-western-runoff/form/data.html)

The chart is a replay of the simulated results in Table I. The spill of seven is the sum of the three parts. Each crate costs two units by rule; real beans were not studied.

<!-- /form:data -->

## References

[1] [Water accounting](../../drainage.js) and [crop refill](../../freight.js)

[2] [Dry and full trials](../../drainage.test.mjs)

[3] [Chrome checks](../../cistern.browser.mjs)
