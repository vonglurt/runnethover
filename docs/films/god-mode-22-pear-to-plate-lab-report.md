# From Pear to Plate: Tracing One Meal to Its Harvest, the Replay Unchanged

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 22. Written by AI from orchard traces and the browser trial. Paul requested continued implementation and lab reports. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can we identify the harvest behind a meal without changing the replay?”; baseline 4e0e4cc.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-22-pear-to-plate/form/seal.html)

**TL;DR.** Every pear in the orchard simulation now keeps its identity from tree to meal, so Ira's meal on day five can be traced to a pear Sol picked on day two. The original replay of 48 records still matches byte for byte.

**Question.** Can we identify the harvest behind a meal without changing the replay?

**Summary.** The orchard simulation used to count pears. Now each pear has its own number, and the number stays with it through picking, storage and eating. In the Wait run, where the player leaves the tree alone, four meals were traced: Ira picked and ate pear 1 on day one; Sol picked pears 2, 3 and 4, ate two of them, and Ira ate pear 3 on day five, three days after Sol picked it. All 48 original records matched byte for byte. In a separate browser test on the island, a pear was followed to the plate, and a pear fed to a fish was left out of the next delivery. The two experiments have separate clocks and numbers, and the island does not yet carry a pear's identity on into the fish that ate it.

!html(god-mode-22-pear-to-plate/form/films.html)

<!-- /form:front -->

**Abstract.** The Wait run linked Ira’s day-five meal to a pear Sol picked on day two. All 48 original records matched byte for byte. A separate island test tracked a pear to the plate and excluded a pear used as fish feed.

**Index Terms.** Provenance, replay testing, food storage

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Ira and Sol share a pear tree and a pantry. When Ira is hungry, there is a pear to eat. But who picked it? Before, the game only knew how many pears there were. It was like a jar of marbles with no names on them. Now every pear has a number. Sol picks pear number three and puts it in the pantry. Three days later Ira is hungry, opens the pantry and eats pear number three. The game can tell you that Sol picked it. And the best part is that nothing else changed. Ira and Sol did just what they did before. (Figs. P1 and P2.)

!html(god-mode-22-pear-to-plate/form/pass1.html)

**For everyone.** Ira and Sol are two residents who live through eight simulated days beside one tree. The player can wait, offer all the pears, or take them away. The old program kept three numbers: pears on the tree, in the pantry, and in the player's reserve. The new one keeps three lines of numbered pears, and the oldest pear in a line always leaves first. Each harvest is stamped with who picked it and on what day. Each meal adds who ate it and when. This is extra information only. The rules for hunger, trust and work did not change, and to prove that, the full output of all three choices was compared with the saved original. Every one of the 48 records matched. (Figs. P3 and P4.)

!html(god-mode-22-pear-to-plate/form/pass2.html)

**For the engineer.** A pear holds its number and the day it ripened, r. A harvest wraps the pear with its picker and the day it was picked, h. A meal wraps the harvest with its eater and the day it was eaten, m. The Wait test checks that r ≤ h and h ≤ m for every meal. Time in storage is m − h: for pear 3 it is 5 − 2 = 3 days. A second check runs after every day. Let F be the numbers of the pears on the tree, R those in the reserve, P those in the pantry, M those eaten, and G the count of pears grown so far. Together, F, R, P and M must hold each number from 1 to G exactly once, so no pear is lost or copied. At the end of the Wait run the sizes are 1 + 0 + 3 + 4 = 8, and G = 4 + 2 + 2 = 8. (Figs. P5 and P6.)

!html(god-mode-22-pear-to-plate/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-22-pear-to-plate/form/map1.html)

<!-- /form:map1 -->

Preserve the eight-day control across three choices. Identify who picked each meal and when, including direct foraging and stored food.

<!-- form:s1 -->

!html(god-mode-22-pear-to-plate/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-22-pear-to-plate/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Rust 1.100.1 on macOS arm64 | Native replay | Wait, Offer and Take |
| Chrome, Playwright Core 1.56.1 | Island UI | Fresh 1280 × 800 page |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-22-pear-to-plate/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1 then command 2. The original fixture matched [1].
2. Replace counts with ordered stores. A pear retains its identity through harvest, reserve, pantry and consumption. Preserve the existing trust and action rules.

<!-- form:s2 -->

!html(god-mode-22-pear-to-plate/form/s2.html)

<!-- /form:s2 -->

<!-- form:g1 -->

!html(god-mode-22-pear-to-plate/form/g1.html)

<!-- /form:g1 -->

<!-- form:b1 -->

!html(god-mode-22-pear-to-plate/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
make -s compare > /tmp/pear-control.jsonl
# command 2
cmp docs/traces.jsonl /tmp/pear-control.jsonl
```

### B. Change one condition

3. Run `make test` and command 3. The optional trace exposes picker and eater. The default command still emits the original schema [2].
4. Run `make web` then command 4. Separately run command 5 and `node smoke.mjs`. Reset between the single and mixed harvests [3].

<!-- form:s3 -->

!html(god-mode-22-pear-to-plate/form/s3.html)

<!-- /form:s3 -->

<!-- form:g2 -->

!html(god-mode-22-pear-to-plate/form/g2.html)

<!-- /form:g2 -->

```sh
# command 3
target/debug/god-mode wait --meals
# command 4
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 5
CAPTURE=/tmp/orchard-origin.png node bakehouse.test.mjs
```

### C. Verify

5. Check all fruit IDs after every native day for duplication or loss. Compare all 48 records automatically. In Chrome compare the plate after leaving and returning, then feed one of two picks to fish and inspect the next delivery.

<!-- form:s4 -->

!html(god-mode-22-pear-to-plate/form/s4.html)

<!-- /form:s4 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-22-pear-to-plate/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Wait mode meal trace**

<!-- form:s5 -->

!html(god-mode-22-pear-to-plate/form/s5.html)

<!-- /form:s5 -->

| Pear | Picker and day | Eater and day | Via pantry |
|---|---|---|---|
| 1 | Ira, 1 | Ira, 1 | No |
| 2 | Sol, 1 | Sol, 3 | Yes |
| 3 | Sol, 2 | Ira, 5 | Yes |
| 4 | Sol, 4 | Sol, 7 | Yes |

![Tree 6 and pear 1 shown on the bakehouse plate trace](../23-pear-origin.png)

*Fig. 1. The browser records the tree and pick number through plating. After reset the mixed-use trial delivered pear 2 from tree 5.*

<!-- form:g3 -->

!html(god-mode-22-pear-to-plate/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-22-pear-to-plate/form/map5.html)

<!-- /form:map5 -->

The native and island experiments have separate clocks and identifiers. The island removes the highest visible bunch and uses the oldest basket item first. It does not propagate feed identity through later fish harvests. Tests and production build passed with the existing bundle size warning.

<!-- form:s6 -->

!html(god-mode-22-pear-to-plate/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-22-pear-to-plate/form/map6.html)

<!-- /form:map6 -->

Tracing preserved the control. Next compare one-day and two-day lantern completion at skill four with unchanged hunger rules.

<!-- form:g4 -->

!html(god-mode-22-pear-to-plate/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The native program ran eight days under each of the three choices. Its default output was compared with the saved fixture, and its optional trace printed one line for each meal. The table shows where every pear stood at the end of day eight, counted from those records. Each row adds up to the eight pears grown.

| Player's choice | On the tree | In the pantry | Held back | Eaten | All pears |
|---|---|---|---|---|---|
| Wait | 1 | 3 | 0 | 4 | 8 |
| Offer | 4 | 0 | 0 | 4 | 8 |
| Take | 0 | 0 | 4 | 4 | 8 |

!html(god-mode-22-pear-to-plate/form/data.html)

The chart is a replay of the simulated meals in Table I: for each pear, the day it was eaten minus the day it was picked.

<!-- /form:data -->

## References

[1] [Baseline replay](../traces.jsonl)

[2] [Native simulation](../../src/lib.rs) and [replay check](../../tests/orchard_replay.rs)

[3] [Bakehouse browser trial](../../bakehouse.test.mjs)
