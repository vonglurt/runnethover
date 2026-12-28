# Skill Four: One Workday Saved at the Lantern Bench, and Who It Helps

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 23. Written by AI from Rust, WebAssembly and Chrome trials. Paul requested continued implementation and lab reports. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “What does skill four change at the lantern bench?”; baseline 4335785.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-23-skill-four/form/seal.html)

**TL;DR.** Letting a maker with four workdays of practice finish a lantern in one day instead of two adds one lantern in eight days. It helps Ira, who reaches skill four with workdays to spare, and adds nothing when the player holds the pears back.

**Question.** What does skill four change at the lantern bench?

**Summary.** Two residents, Ira and Sol, make lanterns in an eight-day simulation, and a lantern normally takes two workdays. The new rule lets a maker who has already worked four days finish each later lantern in one. With it the village total rose from three to four when the player waited, and from five to six when the player shared the pears. It stayed at one when the player took them, because nobody worked often enough. The extra lantern was Ira's in both cases. Sol reached skill four on the last day, too late to use it. The original replay matched exactly, and all 48 workshop snapshots agreed with the native runs. The test covered lanterns, both craft counts and the pantry, not every part of the game's state.

!html(god-mode-23-skill-four/form/films.html)

<!-- /form:front -->

**Abstract.** After four workdays, reducing the next lantern to one workday added a lantern in Wait and Offer. Take stayed at one. The original replay matched exactly. All 48 workshop snapshots agreed with native runs.

**Index Terms.** Craft proficiency, replay, simulation comparison

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Ira makes lanterns. A lantern takes two days: one day to start it, one day to finish it. Ira does this again and again and gets better. After four days at the bench, Ira's hands know the work, and now a lantern takes only one day. So Ira makes one more lantern than before. Sol makes lanterns too, but Sol started later. Sol gets to four days of practice just as the story ends, so there is no time left to be fast. And if you hide the pears, there is too little food to practice much, and nobody gets fast at all. (Figs. P1 and P2.)

!html(god-mode-23-skill-four/form/pass1.html)

**For everyone.** Nothing about food changes in this test. A resident still eats before working, still decides alone whether to work, and still gains one craft point for each day at the bench. Only one thing is new: once a maker has four points, the next lantern takes one workday instead of two. The two versions were run side by side for each of the player's three choices. When the player waits or shares, Ira works six days, so the last two are fast, and the village gains a lantern. When the player takes the pears, Ira works only three days and Sol none, so the faster rule never starts. In these runs the skill helped only a resident who was fed early enough to earn it. The design also proposed that practice should teach less and less over time; this test leaves that out. (Figs. P3 and P4.)

!html(god-mode-23-skill-four/form/pass2.html)

**For the engineer.** Let k be the number of workdays a maker has done, which is also the craft score, and L the lanterns that maker has finished. Under the original rule L is k / 2, rounded down. Under the new rule nothing changes up to k = 4, where L = 2; after that every workday adds one, so L = k − 2 for k ≥ 4. Ira's 6 workdays give 6 / 2 = 3 under the original rule and 6 − 2 = 4 under the new one. Sol's 4 workdays in the Offer run give 2 either way, because the two rules agree at k = 4. So Offer goes from 3 + 2 = 5 to 4 + 2 = 6, and Wait, where Sol does no craft, goes from 3 to 4. In the Take run Ira's k is 3 and L stays at 1. (Figs. P5 and P6.)

!html(god-mode-23-skill-four/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-23-skill-four/form/map1.html)

<!-- /form:map1 -->

Test the skill-four idea in [1] while preserving food priorities. Present both rules side by side without spending island inventory.

<!-- form:s1 -->

!html(god-mode-23-skill-four/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-23-skill-four/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Rust 1.100.1 on macOS arm64 | Native and WebAssembly runs | Three choices, two rules, eight days |
| Node 26.15.0 and Playwright Core 1.56.1 | Verification | Chrome at 1280 × 800 and 375 × 720 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-23-skill-four/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. In the project root use `npm ci` for a fresh checkout. This run reused installed packages. Run `make test` to verify the unchanged 48 resident records [2].

<!-- form:s2 -->

!html(god-mode-23-skill-four/form/s2.html)

<!-- /form:s2 -->

2. Compare command 1 with command 2 after command 3. In the new rule the fifth workday is the first eligible for faster completion.

```sh
# command 1
target/debug/god-mode offer
# command 2
target/debug/god-mode offer --skilled
# command 3
make orchard-parity
```

### B. Change one condition

3. Keep the initial fruit, decision order and hunger tests fixed. Compare each resident’s energy, craft, trust and meal records daily [2]. The parity target compares lantern count, both craft values and pantry stock [3].

<!-- form:s3 -->

!html(god-mode-23-skill-four/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-23-skill-four/form/b1.html)

<!-- /form:b1 -->

4. Run command 4 and separately command 5. Pick one pear, open the workshop and change days and choices. Reload for a fresh game.

<!-- form:g1 -->

!html(god-mode-23-skill-four/form/g1.html)

<!-- /form:g1 -->

```sh
# command 4
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 5
CAPTURE=/tmp/skill-workshop.png node orchard.browser.mjs
```

### C. Verify

5. Confirm the basket still holds one pear, verify narrow layout and run command 6. Both browser trials passed. The Vite build passed with a bundle size warning.

<!-- form:s4 -->

!html(god-mode-23-skill-four/form/s4.html)

<!-- /form:s4 -->

```sh
# command 6
node bakehouse.test.mjs
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-23-skill-four/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Lanterns at the end of day eight**

<!-- form:s5 -->

!html(god-mode-23-skill-four/form/s5.html)

<!-- /form:s5 -->

| Mode | Original | Skilled | Ira and Sol craft |
|---|---:|---:|---|
| Wait | 3 | 4 | 6 and 0 |
| Offer | 5 | 6 | 6 and 4 |
| Take | 1 | 1 | 3 and 0 |

![Offer comparison showing five original and six skilled lanterns](../23-lantern-workshop.png)

*Fig. 1. Offer on day eight. Ira has crossed the threshold and Sol has just reached it.*

<!-- form:g2 -->

!html(god-mode-23-skill-four/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-23-skill-four/form/map5.html)

<!-- /form:map5 -->

Ira completes an extra lantern on day seven in Offer. Sol has no further workday after reaching four. Take gives neither resident enough practice. The comparison measures four shared readings per day across builds, not all game state. No mentor or diminishing returns were applied.

<!-- form:s6 -->

!html(god-mode-23-skill-four/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-23-skill-four/form/map6.html)

<!-- /form:map6 -->

The faster rule preserves the default replay. Next test whether spending two thanks on an invited mentor changes the pupil’s progress without displacing a necessary meal.

<!-- form:g3 -->

!html(god-mode-23-skill-four/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Three choices, two rules and eight days make 48 snapshots. Each one compared four numbers between the native program and the browser build: lanterns, Ira's craft, Sol's craft and pantry stock. This is a different 48 from the original replay, which holds one record for each of two residents on each day of three runs. Both checks passed.

| Player's choice | Lanterns, original | Lanterns, skilled | Ira's workdays | Sol's workdays |
|---|---|---|---|---|
| Wait | 3 | 4 | 6 | 0 |
| Offer | 5 | 6 | 6 | 4 |
| Take | 1 | 1 | 3 | 0 |

!html(god-mode-23-skill-four/form/data.html)

The chart is a simulation: the two completion rules run forward for one maker, up to the six workdays that Ira reaches. The table holds the results of the full model.

<!-- /form:data -->

## References

[1] [Orchard design](../design.md)

[2] [Rules and tests](../../src/lib.rs) and [default replay](../../tests/orchard_replay.rs)

[3] [Parity test](../../orchard.test.mjs) and [workshop UI](../../orchard.js)
