# The Bakehouse Meal: Out of the Kitchen, Back Again, Served Once

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 8. Written by AI from the game source and browser tests. Paul requested the next backlog experiment. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a meal survive a visit to the bakehouse?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-08-bakehouse-meal/form/seal.html)

**TL;DR.** A meal prepared in the bakehouse was still there after the player left and came back. Plating it changed no counter, and serving it took away exactly one meal and earned exactly one thanks.

**Question.** Can a meal survive a visit to the bakehouse?

**Summary.** The bakehouse is one of five houses around the village well, and it can now be entered. Inside, one meal from the shared store is shown on a shelf, then on the counter, then on a plate. In the browser trial the player picked and shared one pear, prepared the meal, left the house, came back and plated it. The four counters read 0 pears, 2 fish, 1 meal and 0 thanks at the first visit and again after the return. Serving changed them to 0, 2, 0 and 1, and on another visit the pantry was empty. The older test of a mixed harvest still passed. The trial used one pear and idle carts, so the order of mixed deliveries was not tested.

!html(god-mode-08-bakehouse-meal/form/films.html)

<!-- /form:front -->

**Abstract.** One orchard meal stayed in shared stock across a kitchen exit and return. Serving consumed it once and earned one Thanks. The trial used idle carts.

**Index Terms.** Household inspection, meal provenance, inventory

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** You pick a pear and share it, and now there is one meal. You walk into the bakehouse, and there is your meal, in a jar on the shelf. You put it on the counter to get it ready. Then you go outside for a moment. Is the meal still there when you come back? Yes, it is waiting right where you left it. You put it on a plate. It is still only one meal, because moving food around a kitchen does not make more of it. Then you serve it, and somebody says thank you. Now the shelf is empty. One pear, one meal, one thank-you. (Figs. P1 and P2.)

!html(god-mode-08-bakehouse-meal/form/pass1.html)

**For everyone.** The island keeps one shared store of meals, and the number is always shown at the top of the screen. The bakehouse gives that number a body: you can see the meal and read where it came from. This brings a risk. If the kitchen kept its own count, a meal could be shown twice, vanish at the door, or be served once inside and once more in the village. So the kitchen does not own any food. It keeps a list of where each meal came from, oldest first, and a note of how far the first one has been moved. Leaving the house changes neither. There are two buttons for serving, one in the village and one at the table, and both do the same thing to the same store. (Figs. P3 and P4.)

!html(god-mode-08-bakehouse-meal/form/pass2.html)

**For the engineer.** Two records have to agree. The ledger holds m, the number of meals, and h, the thanks. The page holds a queue, a list in which each entry names the origin of one meal, and a stage s for the first entry: 0 for the pantry, 1 for the kitchen, 2 for the plate. A delivery adds 1 to m and one entry at the back of the queue, so the length of the queue, q, should equal m. The pantry shows m meals at stage 0 and m − 1 at stages 1 and 2, because the first meal has left the shelf. Serving takes 1 from m, adds 1 to h, removes the first entry and sets s back to 0. With the carts idle and no harvest, nothing else changes m, so for this pear m + h = 1 from start to finish: 1 + 0 before serving and 0 + 1 after. (Figs. P5 and P6.)

!html(god-mode-08-bakehouse-meal/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-08-bakehouse-meal/form/map1.html)

<!-- /form:map1 -->

Follow a delivery to a visible plate. Check that crossing the doorway preserves all four displayed counters.

<!-- form:s1 -->

!html(god-mode-08-bakehouse-meal/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-08-bakehouse-meal/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Host | Vite 7.3.8 |
| Chrome, Playwright Core 1.56.1 | Browser trial | 1280 × 800, fresh page |

<!-- form:s2 -->

!html(god-mode-08-bakehouse-meal/form/s2.html)

<!-- /form:s2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-08-bakehouse-meal/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root run `npm ci`, `make web` and command 1. This trial reused the installed dependencies and care.wasm.

<!-- form:s3 -->

!html(god-mode-08-bakehouse-meal/form/s3.html)

<!-- /form:s3 -->

2. Run `node smoke.mjs` for the existing mixed harvest control. The packed meal count alone cannot identify origins [1].

<!-- form:b1 -->

!html(god-mode-08-bakehouse-meal/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
```

### B. Change one condition

3. Keep a delivery-order queue alongside the shared count. Move its first meal between shelf, counter and table. Both serving controls use the same ledger action [1].

<!-- form:s4 -->

!html(god-mode-08-bakehouse-meal/form/s4.html)

<!-- /form:s4 -->

4. Run command 2. Pick and share one pear, tour the second house, prepare, leave, return, plate and serve. Reload to reset [2].

```sh
# command 2
node bakehouse.test.mjs
```

### C. Verify

5. The sandbox blocked local serving and Chrome launch. With local access, the browser trial ran with command 3, followed by the control. Both passed. command 4 passed with a chunk size warning.

<!-- form:s5 -->

!html(god-mode-08-bakehouse-meal/form/s5.html)

<!-- /form:s5 -->

<!-- form:g1 -->

!html(god-mode-08-bakehouse-meal/form/g1.html)

<!-- /form:g1 -->

```sh
# command 3
CAPTURE=docs/09-bakehouse.png node bakehouse.test.mjs
# command 4
node_modules/.bin/vite build
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-08-bakehouse-meal/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Displayed units [2]**

<!-- form:s6 -->

!html(god-mode-08-bakehouse-meal/form/s6.html)

<!-- /form:s6 -->

| State | Pears | Fish | Meals | Thanks |
|---|---:|---:|---:|---:|
| Mixed harvest control after serving | 0 | 2 | 2 | 1 |
| First entry | 0 | 2 | 1 | 0 |
| Return and plate | 0 | 2 | 1 | 0 |
| Serve and revisit | 0 | 2 | 0 | 1 |

![Pear meal on the bakehouse table with its orchard history](../09-bakehouse.png)

*Fig. 1. The pantry is empty while the plated pear still counts as one shared meal.*

<!-- form:g2 -->

!html(god-mode-08-bakehouse-meal/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-08-bakehouse-meal/form/map5.html)

<!-- /form:map5 -->

The queue records delivery order for this session. The village can still serve the first meal. Active carts can change stock independently. The interior trial covered one pear and left mixed delivery order untested.

<!-- form:s7 -->

!html(god-mode-08-bakehouse-meal/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-08-bakehouse-meal/form/map6.html)

<!-- /form:map6 -->

Doorway travel preserved the prepared meal. For P0 item 4, inspect one walker through a full stride and check that each planted foot stays fixed against the ground.

<!-- form:g3 -->

!html(god-mode-08-bakehouse-meal/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The test reads the four counters from the page and compares them with the expected values. The rows below follow the one pear through the interior trial. The last column adds meals and thanks, which must stay at one.

| State | Pears | Fish | Meals | Thanks | Meals plus thanks |
|---|---|---|---|---|---|
| First entry | 0 | 2 | 1 | 0 | 1 |
| Return and plate | 0 | 2 | 1 | 0 | 1 |
| Serve and revisit | 0 | 2 | 0 | 1 | 1 |

!html(god-mode-08-bakehouse-meal/form/data.html)

The chart replays the three readings from Table I. The sum in the last column was computed here. The mixed harvest control was a separate run, which ended with two meals and one thanks.

<!-- /form:data -->

## References

[1] [Ledger integration](../../game.js) and [room](../../bakehouse.js)

[2] [Interior test](../../bakehouse.test.mjs) and [control](../../smoke.mjs)
