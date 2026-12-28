# The Blocked Gate: Nine Units or Three, and the Beds Below It

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 28. AI record of controlled water releases and a browser harvest. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a blocked gate starve lower rice beds?”; baseline 233cb6e.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-28-blocked-gate/form/seal.html)

**TL;DR.** Yes. The same 12 units of water filled all three rice beds with the gates open and only the top one with the middle gate closed. The closed gate cut the water kept from nine units to three and starved the two lower beds.

**Question.** Can a blocked gate starve lower rice beds?

**Summary.** Three rice beds step down the rim of an old volcano, and water runs from the upper bed to the middle to the lower. Each bed holds three units. In a simulated test, two copies of the terraces got the same water: three releases of four units. With every gate open, each bed filled and three units spilled off the end. With the middle gate closed, the upper bed filled, the two below it got nothing, and nine units spilled. In the game itself, opening the gate again after one release filled all three beds and gave three meals of rice. One was served, and two were left in the pantry. The amounts are abstract units, and the rice grows at once, so this is a test of bookkeeping and cause, not of farming.

!html(god-mode-28-blocked-gate/form/films.html)

<!-- /form:front -->

**Abstract.** Three equal releases retained nine units with open gates and three with the middle gate closed. A separate browser run reopened the gate and supplied three meals. Release volumes are abstract.

<!-- form:g1 -->

!html(god-mode-28-blocked-gate/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** irrigation, water balance, rice, pantry

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Rice grows on three big steps on the side of a mountain. Water comes in at the top step. When the top step is full, the extra water runs down to the middle step, and then to the bottom step. There is a little gate before the middle step. If the gate is open, every step gets a drink. If the gate is shut, the water cannot get through. The top step has enough, and it cannot hold any more, so the rest of the water spills away. The middle and bottom steps stay dry, even though there was plenty of water. Open the gate again, let more water in, and all the rice can drink. (Figs. P1 and P2.)

!html(god-mode-28-blocked-gate/form/pass1.html)

**For everyone.** The player sends water from a spring on the rim, four units at a press. Each bed keeps up to three and passes the rest on. With open gates the first press fills the upper bed and puts one unit in the middle. The second fills the middle and puts two units in the lower. The third finishes the lower bed, and three units run off the end. With the middle gate closed, the first press fills the upper bed and everything after that is lost. Before this experiment, repairing a gate was enough to make the crop appear, and no water was counted. Now a bed must hold three full units before it can be harvested, and each harvest adds exactly one meal to the village pantry. (Figs. P3 and P4.)

!html(god-mode-28-blocked-gate/form/pass2.html)

**For the engineer.** Let I be the water released, W the water held in the beds, U the water used by harvests, and X the spill. The test checks I = W + U + X after every release. A bed holding w units that receives f keeps the smaller of 3 − w and f, and passes on the rest. Three releases give I = 4 + 4 + 4 = 12. With open gates and no harvest, 12 = 9 + 0 + 3. With the middle gate closed W cannot pass 3, and 12 = 3 + 0 + 9. In general, with g beds in reach, W is at most 3 × g, so 12 units spill at least 12 − 3 × g: 3 for g = 3 and 9 for g = 1. Reopening after one release gives spills of 1, 0 and 2, which again make 3. A harvest moves 3 units from W to U and adds one meal. (Figs. P5 and P6.)

!html(god-mode-28-blocked-gate/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-28-blocked-gate/form/map1.html)

<!-- /form:map1 -->

Conserve released water and keep the meal ledger synchronized with harvested rice.

<!-- form:s1 -->

!html(god-mode-28-blocked-gate/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-28-blocked-gate/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Budget | Three empty beds of capacity three |
| Chrome and Vite 7.3.8 | Meal trace | Fresh 1280 × 800 game |

<!-- form:g2 -->

!html(god-mode-28-blocked-gate/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-28-blocked-gate/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. Run command 1 in the project root. Repairs alone made crops visible.

<!-- form:s2 -->

!html(god-mode-28-blocked-gate/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-28-blocked-gate/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
git show 233cb6e:mines.js
```

### B. Change one condition

2. Start two repaired cascades. Close the middle gate in one. Release four units three times in each and check stored, used and spilled water after each release [1].

<!-- form:s3 -->

!html(god-mode-28-blocked-gate/form/s3.html)

<!-- /form:s3 -->

### C. Verify

3. Run `make test` and command 2. On a fresh Vite server at port 4173 run command 3. In this separate run reopen after one pulse [2].

<!-- form:s4 -->

!html(god-mode-28-blocked-gate/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/cascade.png node geology.browser.mjs && node walks.browser.mjs && node smoke.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-28-blocked-gate/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Twelve units supplied**

<!-- form:s5 -->

!html(god-mode-28-blocked-gate/form/s5.html)

<!-- /form:s5 -->

| Condition | Upper, middle, lower | Spill |
|---|---|---|
| Open | 3, 3, 3 | 3 |
| Blocked | 3, 0, 0 | 9 |
| Reopened after one release | 3, 3, 3 | 3 |

<!-- form:b2 -->

!html(god-mode-28-blocked-gate/form/b2.html)

<!-- /form:b2 -->

![Filled terraces and the spring water budget before harvesting](../28-cascade.png)

*Fig. 1. Nine units are held before harvest. Chrome verified three meals and two remaining after serving the first rice plate.*

<!-- form:g3 -->

!html(god-mode-28-blocked-gate/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-28-blocked-gate/form/map5.html)

<!-- /form:map5 -->

Partial delivery leaves unharvested beds intact. The spring is manually supplied and growth is immediate. Tests and build passed with the existing chunk warning.

<!-- form:s6 -->

!html(god-mode-28-blocked-gate/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-28-blocked-gate/form/map6.html)

<!-- /form:map6 -->

The gates now control production. Next measure mountain lake storage and southern outflow under changing rain.

<!-- form:g4 -->

!html(god-mode-28-blocked-gate/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The numeric test started two sets of empty beds with all gates repaired, closed the middle gate in one, and released four units three times into each. After every release it checked that the water supplied equaled the water held, used and spilled, and that no bed held less than zero or more than three. The third row comes from a separate run in the Chrome browser, where the gate was closed for the first release and open for the next two. Its three releases spilled one unit, then none, then two, which is the same total as with the gate open throughout.

| Middle gate | Upper | Middle | Lower | Held in all | Spilled | Supplied |
|---|---|---|---|---|---|---|
| Open | 3 | 3 | 3 | 9 | 3 | 12 |
| Closed | 3 | 0 | 0 | 3 | 9 | 12 |
| Reopened after one release | 3 | 3 | 3 | 9 | 3 | 12 |

!html(god-mode-28-blocked-gate/form/data.html)

The chart is a replay of the simulated results in Table I, with the three beds added together. The units are abstract and do not stand for a measured volume of water.

<!-- /form:data -->

## References

[1] [Balance tests](../../irrigation.test.mjs)

[2] [Browser checks](../../geology.browser.mjs)
