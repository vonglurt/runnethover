# Rain on the Divide: Equal Storms, a West Wind, and a Dry Eastern Plain

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 31. AI development record from terrain traces, balance checks and a Chrome run. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “How much rain reaches each side of the divide?”; baseline 8f84d90.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-31-rain-on-the-divide/form/seal.html)

**TL;DR.** With no wind, 16 units of rain split evenly and three units ran off each side of the ridge. A west wind gave the farm valley 12 units of rain and seven of runoff, and the eastern plain got four units and no runoff at all.

**Question.** How much rain reaches each side of the divide?

**Summary.** A mountain ridge called the Great Divide separates the farm valley in the west from a plain in the east. Each simulated storm drops 16 units of rain. On each side the soil takes up to two units, small stores on the slope hold up to three, and the rest runs downhill to a gauge. With equal rain, each side got eight units and spilled three. With wind from the west, the farm side got 12 and spilled seven, while the eastern side got four and spilled none. With wind from the east, the farm side got five and spilled none, and the eastern side got 11 and spilled six. All 30 water counts balanced. The rule for the wind is an illustration, not a weather model, and only one line across the ridge was measured.

!html(god-mode-31-rain-on-the-divide/form/films.html)

<!-- /form:front -->

**Abstract.** Equal rain produced three units of spill on each flank. A west wind sent seven units of spill to the farm valley and none to the eastern plain. The result depends on an illustrative rainfall rule and two fixed outlet boundaries.

<!-- form:g1 -->

!html(god-mode-31-rain-on-the-divide/form/g1.html)

<!-- /form:g1 -->

**Index Terms.** rain shadow, catchment, storage, runoff

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There is a long, tall ridge with a farm on one side and a wide plain on the other. Rain clouds come. If there is no wind, both sides get the same rain. If the wind blows from the farm side, the clouds bump into the ridge, climb it, and drop most of their rain on the farm side first. Not much is left for the other side. When rain lands, the ground drinks some, and little hollows keep some. Only what is left runs down the hill. So the farm got a stream of water, and the plain got only damp ground. Turn the wind around, and they swap. (Figs. P1 and P2.)

!html(god-mode-31-rain-on-the-divide/form/pass1.html)

**For everyone.** The game already had mountain rivers in the north, so this test used its own patch of ground to start every run dry. Two paths were traced, one from each side of the crest, always stepping downhill or across level ground. Each path ends at a gauge at a fixed edge: one in the farm valley, one on the eastern plain. A storm brings 16 units. With no wind each side gets eight. With wind, some of the far side's share moves to the side facing the wind, and a steeper slope takes more. Four units moved in a west wind and three in an east wind. Before any water reaches a gauge, the soil must take two units and the slope's stores three. (Figs. P3 and P4.)

!html(god-mode-31-rain-on-the-divide/form/pass2.html)

**For the engineer.** For each side, let P be the rain, S the soil uptake, H the water held on the slope, and E the spill at the gauge. Then P = S + H + E, with S at most 2 and H at most 3. So a dry side spills only when it gets more than five units. With no wind, 8 = 2 + 3 + 3 on both sides. Wind moves q units to the side it meets, where q is the ground's rise over eight cells, divided by 8 and rounded, and never more than 6. In a west wind q = 4, so the farm gets 12 = 2 + 3 + 7 and the plain gets 4 = 2 + 2 + 0. In an east wind q = 3, so the plain gets 11 = 2 + 3 + 6 and the farm gets 5 = 2 + 3 + 0. (Figs. P5 and P6.)

!html(god-mode-31-rain-on-the-divide/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-31-rain-on-the-divide/form/map1.html)

<!-- /form:map1 -->

Trace connected paths on opposite slopes and reconcile incoming water with soil uptake, retained water and spill.

<!-- form:s1 -->

!html(god-mode-31-rain-on-the-divide/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-31-rain-on-the-divide/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and budgets | Sources at x = 30 and 42, z = 26 |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, dry start |

<!-- form:g2 -->

!html(god-mode-31-rain-on-the-divide/form/g2.html)

<!-- /form:g2 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-31-rain-on-the-divide/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root run command 1. The northern simulation uses three river channels. Isolate the new transect from those stores to compare identical starting conditions.

<!-- form:s2 -->

!html(god-mode-31-rain-on-the-divide/form/s2.html)

<!-- /form:s2 -->

<!-- form:b1 -->

!html(god-mode-31-rain-on-the-divide/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
git show 8f84d90:highlands.js
```

### B. Change one condition

2. Trace the steepest adjacent descent and search across flats for an outlet. Initial traces stopped on flat ground at x = 20 and 51. Add boundary gauges at x = 15 and 72. Check that no step climbs or crosses the crest [1].

<!-- form:s3 -->

!html(god-mode-31-rain-on-the-divide/form/s3.html)

<!-- /form:s3 -->

3. Supply 16 units per pulse. Hold two units in soil and three in local storage per side. For crosswinds, move a share toward the windward slope based on the elevation rise over eight cells. Reset before changing wind.

### C. Verify

4. Run `make test` and command 2. With Vite on port 4173 run command 3. Check both resets, return to the divide and village delivery [2, 3].

<!-- form:s4 -->

!html(god-mode-31-rain-on-the-divide/form/s4.html)

<!-- /form:s4 -->

```sh
# command 2
node_modules/.bin/vite build
# command 3
CAPTURE=/tmp/drainage.png node drainage.browser.mjs && node smoke.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-31-rain-on-the-divide/form/map4.html)

<!-- /form:map4 -->

**TABLE I. First pulse on dry ground, abstract units**

<!-- form:s5 -->

!html(god-mode-31-rain-on-the-divide/form/s5.html)

<!-- /form:s5 -->

| Wind | Farm input | Farm spill | East input | East spill |
|---|---:|---:|---:|---:|
| Equal rain | 8 | 3 | 8 | 3 |
| From west | 12 | 7 | 4 | 0 |
| From east | 5 | 0 | 11 | 6 |

<!-- form:b2 -->

!html(god-mode-31-rain-on-the-divide/form/b2.html)

<!-- /form:b2 -->

![West wind with green farm and blue eastern runoff traces and storage totals](../31-rain-test.png)

*Fig. 1. The western store filled. The eastern store retained two units after soil uptake.*

<!-- form:g3 -->

!html(god-mode-31-rain-on-the-divide/form/g3.html)

<!-- /form:g3 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-31-rain-on-the-divide/form/map5.html)

<!-- /form:map5 -->

All 30 pulse balances passed. The gauges measure one transect. The traces show possible routes across level ground and the markers indicate direction. The rule does not model travel time, evaporation or flow to sea. The production build retained its size warning.

<!-- form:s6 -->

!html(god-mode-31-rain-on-the-divide/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-31-rain-on-the-divide/form/map6.html)

<!-- /form:map6 -->

The western outlet produced seven usable spill units in the dry west-wind trial. Test a lowland cistern at the bean field and verify that drawdown plus overflow and remaining water equal supply.

<!-- form:g4 -->

!html(god-mode-31-rain-on-the-divide/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

The test traced both paths and checked every step: no step climbs, none is longer than one cell, and none crosses the crest. It then dropped ten storms in each of three wind settings, 30 in all. After every storm it checked that the rain on each side equaled soil uptake, held water and spill, and that the two sides together had received 16 units a storm. Table I shows the first storm on dry ground.

| Wind | Farm rain | Farm kept | Farm spill | East rain | East kept | East spill |
|---|---|---|---|---|---|---|
| None | 8 | 5 | 3 | 8 | 5 | 3 |
| From the west | 12 | 5 | 7 | 4 | 4 | 0 |
| From the east | 5 | 5 | 0 | 11 | 5 | 6 |

!html(god-mode-31-rain-on-the-divide/form/data.html)

The chart is a replay of the simulated results in Table I. The kept column is rain minus spill. The units are abstract, and the wind rule is an illustration of a rain shadow, not a forecast.

<!-- /form:data -->

## References

[1] [Slope and storage model](../../drainage.js)

[2] [Budget checks](../../drainage.test.mjs)

[3] [Chrome checks](../../drainage.browser.mjs)

### Follow-up · Reset timing

A repeat timed out after Reset on both Vite development and preview. Both the rain panel and home menu offer Divide. Reset changed the area while leaving the previous controls until the next frame. Refresh immediately on keyboard and button reset and wait for the island title before navigating. Rebuild, start command 4 and repeat [3] and the smoke test with `GAME_URL=http://127.0.0.1:4191`. Both passed.

<!-- form:s7 -->

!html(god-mode-31-rain-on-the-divide/form/s7.html)

<!-- /form:s7 -->

```sh
# command 4
node_modules/.bin/vite preview --host 127.0.0.1 --port 4191 --strictPort
```
