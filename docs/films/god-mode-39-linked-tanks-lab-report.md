# Linked Tanks: Twice the Storage, No Missed Refills, the Same Deliveries

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 39. AI record from matched seasonal trials and Chrome checks. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can linked tanks cover the seasonal dry spell?”; baseline 0625e25.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-39-linked-tanks/form/seal.html)

**TL;DR.** A second rain tank ended all four missed waterings of the bean field and cut the overflow by ten units. Sol still delivered eight crates in two minutes, the same as with one tank.

**Question.** Can linked tanks cover the seasonal dry spell?

**Summary.** Two simulated trials sent the same four storms to the same bean field for two minutes. One had a single tank holding six units of water; the other had two linked tanks holding twelve. Each received 43 units of runoff. The single tank used 16, spilled 27, and was dry at four of the refill times. The linked tanks used 22, spilled 17, kept 4, and missed no refill. The extra water grew three more crates of beans. Sol, the resident who drives the bean cart, delivered eight crates either way, so the trial shows a better-watered field and not a better-supplied village.

!html(god-mode-39-linked-tanks/form/films.html)

<!-- /form:front -->

**Abstract.** Doubling storage prevented all four missed bean refills and reduced overflow by ten units in two minutes. Sol delivered eight crates in each trial. Four units remained in the linked tanks.

<!-- form:g1 -->

!html(god-mode-39-linked-tanks/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** cisterns, runoff, bean production, overflow

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Beans need water. Rain runs down a hill into a big tank, and the bean field drinks from the tank. When a lot of rain comes at once, the tank fills up and the extra water runs away. Then the rain stops, the tank goes dry, and the beans have to wait. So a second tank was joined to the first. Now more rain is saved, and the beans get every drink. But something did not change. Sol drives the bean cart, and Sol brought in just as many crates as before. There was always a crate waiting, so the cart was already as busy as it could be. (Figs. P1 and P2.)

!html(god-mode-39-linked-tanks/form/pass1.html)

**For everyone.** The bean farm lies in a valley west of a mountain ridge. In this test, storms come at 0, 15, 60 and 75 seconds, so two arrive close together and then the field waits 45 seconds. Every ten seconds the field can turn two units of tank water into one crate, if the store has room for it. One tank holds six units, which is three drinks, or 30 seconds of watering. That is shorter than the wait, so the last two refills of each dry spell found an empty tank. Two linked tanks hold six drinks, and no refill was missed. The player links the second tank with a button. The game will not unlink it while it holds more water than one tank can keep. (Figs. P3 and P4.)

!html(god-mode-39-linked-tanks/form/pass2.html)

**For the engineer.** Let S be the runoff that reaches the tanks, U the water used, V the overflow, and R the water remaining. Water may not appear or vanish, so S = U + V + R, and the test checks this at every one of 7,200 ticks. With one tank, 43 = 16 + 27 + 0. With two, 43 = 22 + 17 + 4. When a storm brings e units to a store of capacity C that already holds w, the store saves the smaller of e and C − w, and the rest is overflow. A crate costs two units, so the crates grown are G = U / 2. That gives 8 crates for C = 6 and 11 for C = 12. Deliveries stayed at 8, so the three extra crates were grown but not delivered in the two minutes. (Figs. P5 and P6.)

!html(god-mode-39-linked-tanks/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-39-linked-tanks/form/map1.html)

<!-- /form:map1 -->

Keep storm timing and freight fixed while changing available storage. Prevent water loss when unlinking a tank.

<!-- form:s1 -->

!html(god-mode-39-linked-tanks/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-39-linked-tanks/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Matched trials | 7,200 ticks at 60 Hz, three initial crates |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, manual rain at startup |

<!-- form:g2 -->

!html(god-mode-39-linked-tanks/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-39-linked-tanks/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root run command 1. Use the six-unit tank with storms at 0, 15, 60 and 75 seconds. Count missed production opportunities when storage for crates is available [1].

<!-- form:s2 -->

!html(god-mode-39-linked-tanks/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-39-linked-tanks/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node season.test.mjs
```

### B. Change one condition

2. Repeat with linked tanks holding twelve units total. Compare western spill with used, stored and overflowing water on every tick. Test unlinking above and at the six-unit limit [2].

<!-- form:s3 -->

!html(god-mode-39-linked-tanks/form/s3.html)

<!-- /form:s3 -->

### C. Verify

3. Run `make test` and command 2. With Vite on port 4173 run command 3. Verify that dry reset retains capacity and game reset restores a single tank [3].

<!-- form:s4 -->

!html(god-mode-39-linked-tanks/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/tanks.png node tanks.browser.mjs && node cistern.browser.mjs && node season.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-39-linked-tanks/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Same 43 units of western spill over 120 seconds**

<!-- form:s5 -->

!html(god-mode-39-linked-tanks/form/s5.html)

<!-- /form:s5 -->

| Capacity | Used | Overflow | Remaining | Missed refills | Deliveries |
|---|---:|---:|---:|---:|---:|
| 6 | 16 | 27 | 0 | 4 | 8 |
| 12 | 22 | 17 | 4 | 0 | 8 |

<!-- form:b2 -->

!html(god-mode-39-linked-tanks/form/b2.html)

<!-- /form:b2 -->

![Two filled tanks beside the bean field with unlinking disabled above six units](../39-tanks.png)

*Fig. 1. Two manual west pulses filled both tanks and spilled seven units in the separate interface check.*

<!-- form:g3 -->

!html(god-mode-39-linked-tanks/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-39-linked-tanks/form/map5.html)

<!-- /form:map5 -->

The second tank supplied three additional crates. One further opportunity had no room for production. The matched delivery count limits claims about village supply. The model assumes immediate equalization between the tanks. The build retained its existing size warning.

<!-- form:s6 -->

!html(god-mode-39-linked-tanks/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-39-linked-tanks/form/map6.html)

<!-- /form:map6 -->

Linked storage covered the tested dry intervals. Next check the caldera and lakeshore controls at a phone-sized viewport, including places where terrain could hide the walker.

<!-- form:g4 -->

!html(god-mode-39-linked-tanks/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Each trial ran for 7,200 ticks at 60 ticks a second, which is two simulated minutes. Both began with three crates ready and Sol assigned to the bean cart. Storm times and cart speed were the same; only the tank capacity changed. Four storms dropped 12 units each on the western slope, 48 in all. The soil and the small stores on the slope kept five of them, and 43 ran off to the tanks. A refill counts as missed when ten seconds have passed, the store has room for a crate, and no water was drawn. The same script also set the linked tanks to exactly six units and confirmed that unlinking then loses nothing.

| Measure | One tank, 6 units | Linked tanks, 12 units |
|---|---|---|
| Runoff received | 43 | 43 |
| Used by the beans | 16 | 22 |
| Overflow | 27 | 17 |
| Remaining | 0 | 4 |
| Missed refills | 4 | 0 |
| Deliveries | 8 | 8 |

!html(god-mode-39-linked-tanks/form/data.html)

The chart is a replay of the simulated results in Table I. Both trials are runs of the game's own water and cart rules. Nothing here was measured on a real farm.

<!-- /form:data -->

## References

[1] [Seasonal trials](../../season.test.mjs)

[2] [Capacity and runoff](../../drainage.js)

[3] [Linked tank controls](../../tanks.browser.mjs)
