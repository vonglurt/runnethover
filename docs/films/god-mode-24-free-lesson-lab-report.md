# A Lesson and a Meal: Two Thanks Spent, One More Lantern Made

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 24. Written by AI from Rust, WebAssembly and Chrome trials. Paul requested ongoing implementation and lab reports. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can Sol take a lesson without giving up a meal?”; baseline e208ed5.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-24-free-lesson/form/seal.html)

**TL;DR.** When the player shares the pears, the village earns two thanks by day three. Spending both on one lesson takes Sol's final skill from four to five and the village from six lanterns to seven, and no meal changes.

**Question.** Can Sol take a lesson without giving up a meal?

**Summary.** Two residents, Ira and Sol, live through eight simulated days beside a pear tree and make lanterns when they are fed and willing. The player may invite a mentor to teach Sol once, for a price of two thanks. In the Offer run, where the player shares four pears, Sol ate on day three, the second thanks arrived that day, and the lesson happened on day four, when Sol had already chosen the workbench. Sol finished with five skill points instead of four, and the village with seven lanterns instead of six. In the Wait and Take runs no thanks are earned, so the same invitation did nothing. The size of the lesson, one extra point, is an assumption of the prototype, and the model does not yet charge for the teacher's time.

!html(god-mode-24-free-lesson/form/films.html)

<!-- /form:front -->

**Abstract.** In Offer, Sol ate on day three and received a lesson on day four. Spending two thanks raised Sol’s final skill from four to five and the village’s output from six to seven lanterns. The same invitation had no effect in Wait or Take.

**Index Terms.** Mentorship, resource accounting, work selection

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** You share your pears. Ira eats one and says thank you. Later Sol eats one and says thank you too. Now you have two thanks. You can use them to ask a teacher to help Sol. But the teacher has to wait. If Sol is hungry, Sol eats first. If Sol does not feel like making a lantern, there is no lesson. On the day Sol walks up to the bench, the teacher helps, and Sol learns twice as much that day. Sol never misses a meal for it. At the end there is one more lantern. If you never shared, you have no thanks, and the teacher does not come. (Figs. P1 and P2.)

!html(god-mode-24-free-lesson/form/pass1.html)

**For everyone.** Two earlier experiments set this up. The first showed that sharing food can lead Sol, a resident with no craft, to start making lanterns. The second gave skilled makers a bonus: at four skill points, a lantern takes one workday instead of two. This one adds a mentor. The player earns a thanks each time a resident eats a shared pear in the first three days: one from Ira, one from Sol. The invitation costs both. The lesson does not send Sol to work; it only counts on a day when Sol has eaten and has already chosen the bench. That day came on day four. With the lesson Sol made three lanterns instead of two. Ira made four either way. (Figs. P3 and P4.)

!html(god-mode-24-free-lesson/form/pass2.html)

**For the engineer.** Let T be the thanks in hand, k Sol's skill, E Sol's energy after the day's loss, and s Sol's readiness, which is trust plus curiosity. The lesson runs once, on the first day when all of these hold: the mentor is invited, E > 2, s ≥ 0 and T ≥ 2. Then T falls by 2 and k rises by 2 instead of 1. A lantern is finished when k reaches or passes an even number, or on any workday that starts at skill 4 or more. Alone, Sol's four workdays, on days 4, 5, 6 and 8, take k through 1, 2, 3 and 4, with lanterns at 2 and 4. With the lesson, k runs 2, 3, 4 and 5, with lanterns at 2, at 4, and at 5, because the last day starts at 4. That is 3 lanterns instead of 2. Adding Ira's 4 gives 4 + 3 = 7, against 4 + 2 = 6. (Figs. P5 and P6.)

!html(god-mode-24-free-lesson/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-24-free-lesson/form/map1.html)

<!-- /form:map1 -->

Compare skilled crafting with and without the two-thanks invitation proposed in [1]. Preserve the original replay and allow the lesson only when Sol already chooses craft work.

<!-- form:s1 -->

!html(god-mode-24-free-lesson/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-24-free-lesson/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Rust 1.100.1 on macOS arm64 | Native simulation | Eight days, three choices, three rules |
| Node 26.15.0 and Playwright Core 1.56.1 | WebAssembly and Chrome | 1280 × 800 and 375 × 720 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-24-free-lesson/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the project root run `npm ci` on a fresh installation. This run reused installed packages. Run command 1 to build the native program and WebAssembly, then check 72 snapshots [2].

<!-- form:s2 -->

!html(god-mode-24-free-lesson/form/s2.html)

<!-- /form:s2 -->

2. Compare command 2 with command 3. Both enable the faster rule at skill four.

<!-- form:g1 -->

!html(god-mode-24-free-lesson/form/g1.html)

<!-- /form:g1 -->

```sh
# command 1
make orchard-parity
# command 2
target/debug/god-mode offer --skilled
# command 3
target/debug/god-mode offer --mentor
```

### B. Change one condition

3. Enable a single lesson granting one additional point. Require two earned thanks and an eligible workday. Run `make test` to compare meals, energy, trust, pantry contents, skill and costs each day [3].

<!-- form:s3 -->

!html(god-mode-24-free-lesson/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-24-free-lesson/form/b1.html)

<!-- /form:b1 -->

4. Start command 4. Separately run command 5. Compare days three, four and eight and both unfunded choices. Reopen the workshop to reset the invitation.

<!-- form:g2 -->

!html(god-mode-24-free-lesson/form/g2.html)

<!-- /form:g2 -->

```sh
# command 4
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 5
CAPTURE=/tmp/sol-lesson.png node orchard.browser.mjs
```

### C. Verify

5. The original replay, full suite and Chrome checks passed. The Vite build passed with a chunk size warning. Chrome retained the one pear in the island basket.

<!-- form:s4 -->

!html(god-mode-24-free-lesson/form/s4.html)

<!-- /form:s4 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-24-free-lesson/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Day eight with skill-based work speed**

<!-- form:s5 -->

!html(god-mode-24-free-lesson/form/s5.html)

<!-- /form:s5 -->

| Choice | Lesson cost | Sol skill, solo → invited | Lanterns, solo → invited |
|---|---:|---:|---:|
| Wait | 0 | 0 → 0 | 4 → 4 |
| Offer | 2 | 4 → 5 | 6 → 7 |
| Take | 0 | 0 → 0 | 1 → 1 |

![Offer workshop comparing original, skilled and mentored lantern counts](../24-mentor.png)

*Fig. 1. Offer on day eight shows five, six and seven lanterns respectively. The mentor replay has spent both thanks.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-24-free-lesson/form/map5.html)

<!-- /form:map5 -->

In Offer the balance reached two on day three and fell to zero on day four. No meal changed. The additional point is a prototype assumption. The model does not charge a teacher’s time or test competing uses of thanks. The parity check compares five native readings and separately checks the expected lesson flag.

<!-- form:s6 -->

!html(god-mode-24-free-lesson/form/s6.html)

<!-- /form:s6 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-24-free-lesson/form/map6.html)

<!-- /form:map6 -->

A single paid lesson is feasible under Offer. Next isolate the resistance threshold and account for fruit kept in local storage after blocked access.

<!-- form:g3 -->

!html(god-mode-24-free-lesson/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The parity check read 72 snapshots: three choices, three rules and eight days. Each snapshot compared five numbers between the native program and WebAssembly: lanterns, Ira's skill, Sol's skill, pantry stock and thanks. The native tests also compared meals, energy and trust on every day. In the table, alone means the faster rule without a lesson, and invited adds the lesson.

| Player's choice | Thanks spent | Sol's skill alone | Sol's skill invited | Lanterns alone | Lanterns invited |
|---|---|---|---|---|---|
| Wait | 0 | 0 | 0 | 4 | 4 |
| Offer | 2 | 4 | 5 | 6 | 7 |
| Take | 0 | 0 | 0 | 1 | 1 |

!html(god-mode-24-free-lesson/form/data.html)

The chart is a simulation: the native model run forward for eight days with commands 2 and 3 of the report, reading the village lantern total at the end of each day.

<!-- /form:data -->

## References

[1] [Orchard proposal](../design.md)

[2] [Workshop comparison](../../orchard.test.mjs) and [browser trial](../../orchard.browser.mjs)

[3] [Native rules and tests](../../src/lib.rs)
