# The Blocked Well: Tracing a Village Shortage Back to One Stone

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 17. Written by AI from the inspection model and Chrome trial. Paul requested continued backlog work. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Does a village shortage trace back to the blocked well?”; baseline 0609391.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-17-blocked-well/form/seal.html)

**TL;DR.** The village panel showed one unmet water need and led from that number to the Pottery, to a full well, and to the stone blocking the path. The count fell to zero only when the potter finished drinking. Only one resident's thirst is tracked.

**Question.** Does a village shortage trace back to the blocked well?

**Summary.** The village has five homes around a well, and a stone lies on the potter's path to it. A new panel sums up the village and lists each home with its work. With the stone in place it reports one unmet water need, and a Trace water button explains it: the well is full, but the stone blocks access. After the stone was dragged clear, the count stayed at one while the potter walked and drank, and reached zero when the drink was complete and a vessel was made. The panel also counts a shared meal once while it is being prepared. The automated state checks and a scripted trial in Chrome both passed. The result covers one tracked resident: the other households have no simulated thirst, and the weaver's loft has no production record.

!html(god-mode-17-blocked-well/form/films.html)

<!-- /form:front -->

**Abstract.** The panel linked the potter’s household to a full but inaccessible well. The count stayed at one while drinking and reached zero on relief. Water tracking covers one resident.

**Index Terms.** Village inspection, water access, shared stock

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a little village with five houses and a well in the middle. The potter lives in one of the houses, and the potter is thirsty. A sign for the whole village says: one person needs water. But who? And why? The well is full. You press a button, and it tells you. It is the potter, and a big stone is on the path. You move the stone. The potter walks to the well and drinks. The sign still says one while the potter is drinking. When the potter is done, it says zero, and there is a new pot to see. (Figs. P1 and P2.)

!html(god-mode-17-blocked-well/form/pass1.html)

**For everyone.** A game that shows only totals can tell a player that something is wrong, but not what to do. This panel is built to be read from the outside in. First come the village totals: homes, carts on duty, thanks and unmet needs. Then come five homes, each with its household and its work. Pottery shows the trouble twice, once at home, where the path to the well is blocked, and once at work, where the potter is waiting. The panel counts that as one need, not two. The last step is the cause. The well is not empty; the path is closed. So the right action is to move a stone, not to fetch water. The count also waits for the result. Moving the stone does not lower it; only a finished drink does. (Figs. P3 and P4.)

!html(god-mode-17-blocked-well/form/pass2.html)

**For the engineer.** The panel stores nothing. One function reads the game's live state and returns the text. Let t be the ticks of the potter's progress, at 60 a second, from 0 to 240. The unmet need N is 1 while t < 240, and 0 at t = 240. So N stays at 1 through the walk, up to tick 150, and through the drink, from tick 150 to tick 240. Home and work read the same t, so the need is counted once. Meals follow the same rule. Let M be the shared meals and s be 1 once a meal is being prepared or is plated, and 0 before. The pantry shows M − s. In the test M = 1 and s = 1, so one meal is shared, the pantry holds 1 − 1 = 0, and one meal is plated. Fish are offered in pairs above a stock of two: with F fish, (F − 2) / 2, rounded down, so four fish give one pair. (Figs. P5 and P6.)

!html(god-mode-17-blocked-well/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-17-blocked-well/form/map1.html)

<!-- /form:map1 -->

Trace the same need through village totals, a household and its workplace. Preserve shared meal totals during preparation.

<!-- form:s1 -->

!html(god-mode-17-blocked-well/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-17-blocked-well/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | State checks | Five homes, three cart routes |
| Playwright Core 1.56.1 | UI test | Chrome, 1280 × 800 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-17-blocked-well/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. Use `npm ci` and `make web` in a clean checkout. This run reused the installed dependencies and care.wasm.

<!-- form:s2 -->

!html(god-mode-17-blocked-well/form/s2.html)

<!-- /form:s2 -->

2. Run `make test`. Compare blocked, drinking and relieved fixtures. In the meal fixture one plated meal should leave zero in the pantry [1].

### B. Change one condition

3. Start command 1. In another terminal run command 2.

<!-- form:s3 -->

!html(god-mode-17-blocked-well/form/s3.html)

<!-- /form:s3 -->

4. On a fresh page inspect Village totals, select Trace water and drag the stone clear. Wait for drinking to finish and reopen the panel. Check Pottery on the house tour [2].

<!-- form:g1 -->

!html(god-mode-17-blocked-well/form/g1.html)

<!-- /form:g1 -->

<!-- form:b1 -->

!html(god-mode-17-blocked-well/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/god-village.png node inspection.browser.mjs
```

### C. Verify

5. Run command 3 and command 4 on fresh pages. Both passed. The production build passed with a bundle size warning.

<!-- form:s4 -->

!html(god-mode-17-blocked-well/form/s4.html)

<!-- /form:s4 -->

```sh
# command 3
node bakehouse.test.mjs
# command 4
node care.browser.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-17-blocked-well/form/map4.html)

<!-- /form:map4 -->

**TABLE I. One tracked resident [1], [2]**

<!-- form:s5 -->

!html(god-mode-17-blocked-well/form/s5.html)

<!-- /form:s5 -->

| Condition | Unmet needs | Work |
|---|---:|---|
| Blocked path | 1 | Waiting for water |
| Drinking fixture | 1 | Waiting for completion |
| Drink complete | 0 | One vessel made |

![Village totals beside the potter’s blocked route](../18-village-totals.png)

*Fig. 1. The panel identifies the Pottery shortage and shows current shared stock before intervention.*

<!-- form:g2 -->

!html(god-mode-17-blocked-well/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-17-blocked-well/form/map5.html)

<!-- /form:map5 -->

The summary reads the same supply and movement state as the game. The five homes are associated with workplaces for inspection. The loft has no production record and the other households have no simulated thirst. The water result cannot be extrapolated to the whole population.

<!-- form:s6 -->

!html(god-mode-17-blocked-well/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-17-blocked-well/form/map6.html)

<!-- /form:map6 -->

The inspection traced a single shortage through resolution. Next compare grass recovery and reachable water in a shared pasture before and after grazing rotation.

<!-- form:g3 -->

!html(god-mode-17-blocked-well/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Two kinds of check were made. A state test fed the inspection function a blocked, a drinking and a relieved fixture and compared the words it returned. The same test had one plated meal, which left zero in the pantry, and four fish, which gave one pair to harvest. Then a Chrome trial opened the panel, traced the water, dragged the stone, waited for the drink and opened the panel again. The table gives the three fixtures with the words the panel shows at home and at work.

| Fixture | Progress in ticks | Unmet needs | Pottery at home | Pottery at work |
|---|---|---|---|---|
| Blocked | 0 | 1 | Stone blocks the well path | Potter waiting for water |
| Drinking | 150 | 1 | Drinking | Potter waiting for water |
| Relieved | 240 | 0 | Thirst relieved | One vessel made |

!html(god-mode-17-blocked-well/form/data.html)

The chart is a simulation: the need rule, one while progress is below 240 ticks, run forward at 60 ticks a second. The browser trial checked the count before and after, not at each moment.

<!-- /form:data -->

## References

[1] [Village summary](../../inspection.js) and [fixtures](../../inspection.test.mjs)

[2] [Browser test](../../inspection.browser.mjs)
