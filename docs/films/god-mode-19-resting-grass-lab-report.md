# Resting Grass: Two Paddocks, Three Animals, No Shortage

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 19. Written by AI from deterministic grazing tests and a Chrome trial. Paul requested implementation and lab reports. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can resting grass prevent a feed shortage?”; baseline 576a16f.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-19-resting-grass/form/seal.html)

**TL;DR.** Over six days, yes. A goat and two sheep kept in one field ran short by 44 points of feed, and the same animals moved between two fields each day ran short by none. They still ate faster than the grass grew, so six days do not show that the plan lasts.

**Question.** Can resting grass prevent a feed shortage?

**Summary.** Billy is the goat in the game, and here he shares two fenced fields with sheep. Each field starts with 100 points of grass. An animal eats eight points a day, and a field left empty grows back 16. In a simulated trial of six days, Billy and two sheep stayed in the west field and ran out on day five, 44 points short in all. Moved to the other field every day, they had a full meal each day and left 76 points in the west and 60 in the east. Water is a separate limit. The trough has four places, so with five sheep two of the six animals go without, however much grass there is. Nothing here models queues or lasting thirst, and the rules are the game's own.

!html(god-mode-19-resting-grass/form/films.html)

<!-- /form:front -->

**Abstract.** Billy and two sheep ran short by 44 feed points over six days in one paddock. Alternating paddocks removed the deficit over the same interval. With five sheep, two animals lacked water even with an open trough.

<!-- form:g1 -->

!html(god-mode-19-resting-grass/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** Pasture rotation, regrowth, crowding, water access

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Billy the goat and two sheep live in a field. Every day they eat grass. If they stay in the same field, they eat it all, and then there is nothing left and they are hungry. But there is a second field next door. So each day they move. While they eat on one side, the grass on the other side has a rest and grows. Then they swap again. For six days everyone gets a full tummy. There is one more thing. The water trough has room for only four to drink. If six animals come, two must wait, even if there is lots of grass. Good grass does not make more room at the water. (Figs. P1 and P2.)

!html(god-mode-19-resting-grass/form/pass1.html)

**For everyone.** The experiment runs one day at a time. Each morning the three animals need 24 points of grass, eight each. They take it from the field they are in, or whatever is left of it. That evening the other field gains 16 points, up to its limit of 100. Two copies of the trial began the same. In the first, the animals never left the west side, and the full east field went unused. In the second, they changed sides every day. The player can do the same by pressing Rotate in the game, and can add three sheep or close the trough to see a crowd run short of water. Billy's earlier trial, where he walks to a single well, was kept unchanged. (Figs. P3 and P4.)

!html(god-mode-19-resting-grass/form/pass2.html)

**For the engineer.** Let n be the number of animals and G the grass where they stand. Demand is 8 × n, the feed eaten is the smaller of G and 8 × n, and the shortage is what remains. For three animals demand is 24 a day, or 144 over six days. Fixed in the west, they can eat only the 100 points there, so the shortage is 144 − 100 = 44. With daily rotation nothing is short, and the grass balances: 200 at the start, plus 80 regrown, minus 144 eaten, leaves 136, which is 76 + 60. Only 80 grew back, because the east field was already full on day one. A day costs 24 and returns at most 16, a net loss of 8. Water is counted apart: with the trough open, the number left waiting is n − 4 when n is above 4, so six animals leave 2. (Figs. P5 and P6.)

!html(god-mode-19-resting-grass/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-19-resting-grass/form/map1.html)

<!-- /form:map1 -->

Separate the effects of available grass and trough capacity while preserving Billy’s original care demonstration.

<!-- form:s1 -->

!html(god-mode-19-resting-grass/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-19-resting-grass/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Calculation | Two 100-point paddocks |
| Playwright Core 1.56.1 | Chrome trial | Fresh 1280 × 800 page |
| Prototype rules [1] | Daily demand | 8 points per animal, 16 restored on resting side, 4 drinking places |

<!-- form:g2 -->

!html(god-mode-19-resting-grass/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-19-resting-grass/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. Use the project root. For a fresh checkout run `npm ci` and `make web`. This run reused installed dependencies and care.wasm.

<!-- form:s2 -->

!html(god-mode-19-resting-grass/form/s2.html)

<!-- /form:s2 -->

2. Run `make test`. Graze three animals on the west side for six days [2].

<!-- form:b1 -->

!html(god-mode-19-resting-grass/form/b1.html)

<!-- /form:b1 -->

### B. Change one condition

3. Repeat with daily rotation. In a separate fixture add three sheep. Compare open and closed water access.

<!-- form:s3 -->

!html(god-mode-19-resting-grass/form/s3.html)

<!-- /form:s3 -->

4. Start command 1 and separately run command 2. The UI trial uses six animals for three days and closes the trough on day two.

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/billy-graze.png node grazing.browser.mjs
```

### C. Verify

5. Revisit the pasture and check the preserved counts. Select Start over to restore both fields. Run command 3 to check the original transfer trial [3].

<!-- form:s4 -->

!html(god-mode-19-resting-grass/form/s4.html)

<!-- /form:s4 -->

```sh
# command 3
node care.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-19-resting-grass/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Simulation results [2]**

<!-- form:s5 -->

!html(god-mode-19-resting-grass/form/s5.html)

<!-- /form:s5 -->

| Six-day condition | West remaining | East remaining | Unmet feed |
|---|---:|---:|---:|
| Fixed west | 0 | 100 | 44 |
| Daily rotation | 76 | 60 | 0 |

<!-- form:b2 -->

!html(god-mode-19-resting-grass/form/b2.html)

<!-- /form:b2 -->

![Billy and five sheep in the east paddock after rotation](../20-shared-pasture.png)

*Fig. 1. At the start of day four the resting west side has recovered to 20 points. The east side holds 52. Two of six animals exceed the open trough capacity.*

<!-- form:g3 -->

!html(god-mode-19-resting-grass/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-19-resting-grass/form/map5.html)

<!-- /form:map5 -->

This is a separate, day-stepped experiment. Water access is counted in aggregate. No individual queues or persistent dehydration are modeled. Six days of rotation do not prove sustainability. Daily consumption exceeds daily regrowth.

<!-- form:s6 -->

!html(god-mode-19-resting-grass/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-19-resting-grass/form/map6.html)

<!-- /form:map6 -->

The short trial supports rotation under these settings. Compare early and late race sprints next, then return to land shaping and conservation.

<!-- form:g4 -->

!html(god-mode-19-resting-grass/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The test started two pastures with 100 points on each side and three animals in the west. One herd stayed, and the other changed sides after every day. After six days the script compared the feed shortage and the grass left against fixed values. A separate check put six animals at the trough. With it open, two lacked water. With it closed, all six did. In the Chrome browser, six animals were run for three days and the trough was closed on day two.

| Six-day plan | West grass left | East grass left | Feed short |
|---|---|---|---|
| Fixed west | 0 | 100 | 44 |
| Daily rotation | 76 | 60 | 0 |

!html(god-mode-19-resting-grass/form/data.html)

The chart is a replay of the simulated results in Table I. The points are units of the game. No real pasture, goat or sheep was measured.

<!-- /form:data -->

## References

[1] [Pasture rules and rendering](../../grazing.js)

[2] [Six-day comparison](../../grazing.test.mjs)

[3] [Browser checks](../../grazing.browser.mjs)
