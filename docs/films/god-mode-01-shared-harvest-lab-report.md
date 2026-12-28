# The Shared Harvest: One Meal, Two Rules, and Why Sol Took Up a Craft

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 1. AI-written development record based on Paul’s design brief, implementation notes and replay data. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a shared harvest change how Sol spends the week?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-01-shared-harvest/form/seal.html)

**TL;DR.** Sharing four pears led Sol to take up lantern making, and the village finished with five lanterns instead of three. It worked only after two rules changed together; either change alone left the total at three.

**Question.** Can a shared harvest change how Sol spends the week?

**Summary.** Two residents, one orchard and eight simulated days were run three ways: leave the pears on the tree, share them, or hold them back. At first, sharing made the same three lanterns as waiting, because Sol's gratitude expired one day before the meal and a score of zero was not enough to start practicing. Letting a meal count through day three gave Sol one trust point, and letting a score of zero permit practice turned that point into work. With both changes, Sol did four craft actions and the village made five lanterns. Holding the pears back left one lantern and one point of resistance.

!html(god-mode-01-shared-harvest/form/films.html)

<!-- /form:front -->

**Abstract.** We varied access to four pears over eight simulated days. Sharing initially produced the same three lanterns as waiting. A follow-up experiment showed why. Sol needed both recognition of a meal on day three and permission to practice at a neutral score. With both conditions present, the village made five lanterns and ended with an empty pantry.

**Index Terms.** Agent behavior, resource allocation, deterministic replay.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Two friends live beside a pear tree. Ira likes to make lanterns. Sol does not make anything yet. You cannot tell Sol what to do, but you can share the pears. Sol eats one, feels thankful, and one day picks up the tools and tries making a lantern too. Nobody gave Sol the job. Sol chose it. If you hide the pears instead, nobody has the strength to make much, and Ira remembers that you said no. (Figs. P1 and P2.)

!html(god-mode-01-shared-harvest/form/pass1.html)

**For everyone.** The player has three choices about four pears: Wait, Offer or Take. Ira and Sol each lose one unit of energy a day and must eat when they run low, so food decides who has time for craft. The first version of the rules hid the effect of sharing. Sol ate on day three, but gratitude only counted through day two, so the meal earned nothing. When the meal did count, Sol's score came to exactly zero, and the rule wanted more than zero. Both rules had to move by one step before Sol picked up the tools. Then Sol ate on day three, practiced on day four and hung a first lantern on day five. (Figs. P3 and P4.)

!html(god-mode-01-shared-harvest/form/pass2.html)

**For the engineer.** Sol's readiness is a score, s = t + c, where t is trust in the player and c is curiosity, fixed at −1. A meal eaten on day d adds one to t when d ≤ D, where D is the last eligible day. Sol practices when s > 0 under the original rule, or when s ≥ 0 under the revised one. Sol's energy starts at 5 and falls by 1 a day, so it reaches the eating threshold of 2 on day 5 − 2 = 3. With D = 2 the meal earns nothing: t = 0, s = −1, and neither rule passes. With D = 3, t = 1 and s = 0, which fails s > 0 and passes s ≥ 0. Each second craft action completes a lantern, L = ⌊k / 2⌋, where k is the number of actions, so Sol's 4 actions make 2 lanterns, which join the 3 that Ira makes. (Figs. P5 and P6.)

!html(god-mode-01-shared-harvest/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-01-shared-harvest/form/map1.html)

<!-- /form:map1 -->

Paul wanted the player to influence a resident’s vocation while leaving the decision to the resident. For a first test, we asked whether a single change in food access could lead Sol to practice a craft without a job assignment. The observable criterion was a higher final craft count for Sol after sharing than after waiting.

<!-- form:s1 -->

!html(god-mode-01-shared-harvest/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-01-shared-harvest/form/map2.html)

<!-- /form:map2 -->

| Item | Use |
|---|---|
| Apple silicon Mac, macOS 26.7.3, Terminal | Local development and replay |
| Rust and Cargo 1.100.1, Make | Compile the native model and run tests offline |
| Two residents, one orchard, eight days | Fixed starting conditions for each run |
| JSON Lines, grep, cmp, sed | Inspect individual decisions, compare replays and vary two rules |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-01-shared-harvest/form/map3.html)

<!-- /form:map3 -->

### A. Establish the control

1. Start in the project root. Run `make test` and command 1. The current suite includes the later goat tests. The original orchard suite contained five tests. The waiting condition leaves four pears on the tree and the pantry empty. Ira starts with three energy units and Sol with five.

<!-- form:s2 -->

!html(god-mode-01-shared-harvest/form/s2.html)

<!-- /form:s2 -->

2. Follow the residents in the output. Each loses one energy unit per day. At two or below, eating takes precedence over craft. A meal restores four units. Every third day the tree regrows up to two pears, capped at four. Each second craft action completes a lantern [1].

The control established that Ira could create without help. A higher village total alone would leave the maker’s identity uncertain. We therefore tracked Sol’s own craft count alongside the lantern total.

<!-- form:g1 -->

!html(god-mode-01-shared-harvest/form/g1.html)

<!-- /form:g1 -->

<!-- form:b1 -->

!html(god-mode-01-shared-harvest/form/b1.html)

<!-- /form:b1 -->

```sh
# command 1
make -s run MODE=wait
```

### B. Change access to fruit

3. Run command 2 after the build. Each scenario starts fresh. Offer transfers all four pears to the pantry. Take moves them into an inaccessible reserve. Compare the file with command 3. A successful match produces no output.

<!-- form:g2 -->

!html(god-mode-01-shared-harvest/form/g2.html)

<!-- /form:g2 -->

4. Read the two records for each day. They contain individual actions and repeated village totals. Count shared resources once. In the first implementation, both Wait and Offer produced three lanterns. Sol’s energy fell from five to two on day three, one day after eligibility for gratitude expired.

Extending recognition through day three gave Sol one trust point. With curiosity at minus one, the resulting score was zero. The original rule required a positive score, so the extra trust still could not change Sol’s job.

<!-- form:s3 -->

!html(god-mode-01-shared-harvest/form/s3.html)

<!-- /form:s3 -->

<!-- form:b2 -->

!html(god-mode-01-shared-harvest/form/b2.html)

<!-- /form:b2 -->

```sh
# command 2
make -s compare > target/replay.jsonl
# command 3
cmp target/replay.jsonl docs/traces.jsonl
```

### C. Isolate the two changes

5. During development we changed both rules together. For this report we reconstructed the four combinations separately. Run command 4. The script copies the current model into a temporary directory, changes only the meal cutoff and practice comparison, compiles each variant and prints Sol’s final Offer record [3].

<!-- form:s4 -->

!html(god-mode-01-shared-harvest/form/s4.html)

<!-- /form:s4 -->

6. Inspect the current Offer trace with command 5. Sol eats on day three, starts practicing on day four and hangs the first lantern on day five. The sequence ties the final count to an individual choice [2].

```sh
# command 4
sh docs/rule-check.sh
# command 5
grep '"resident":"Sol"' target/replay.jsonl | grep Offer
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-01-shared-harvest/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Follow-up experiment with four shared pears, measured on day eight**

| Last eligible day | Practice score | Sol trust | Sol craft | Village lanterns |
|---|---|---:|---:|---:|
| 2 | Positive | 0 | 0 | 3 |
| 2 | Zero or higher | 0 | 0 | 3 |
| 3 | Positive | 1 | 0 | 3 |
| 3 | Zero or higher | 1 | 4 | 5 |

**TABLE II. Current model, day eight**

| Action | Lanterns | Pantry | On tree | Held back | Thanks | Resistance |
|---|---:|---:|---:|---:|---:|---:|
| Wait | 3 | 3 | 1 | 0 | 0 | 0 |
| Offer | 5 | 0 | 4 | 0 | 2 | 0 |
| Take | 1 | 0 | 0 | 4 | 0 | 1 |

The 48 records matched the saved fixture. Tables document this terminal-only milestone because no graphical interface existed yet.

<!-- form:s5 -->

!html(god-mode-01-shared-harvest/form/s5.html)

<!-- /form:s5 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-01-shared-harvest/form/map5.html)

<!-- /form:map5 -->

Only the combined change enabled Sol to craft in this fixture. Sharing also changed where the food ended up. Four pears remained on the tree and none in storage. A player deciding whether to encourage craft might care about that distinction if a storm could destroy the crop. Weather remains a proposal.

<!-- form:s6 -->

!html(god-mode-01-shared-harvest/form/s6.html)

<!-- /form:s6 -->

The model demonstrated a behavior change, but the player would have to read several records to understand it. That gap motivated a simpler visual test with an observable obstacle and a visible response.

<!-- form:g3 -->

!html(god-mode-01-shared-harvest/form/g3.html)

<!-- /form:g3 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-01-shared-harvest/form/map6.html)

<!-- /form:map6 -->

The intervention changed Sol’s week. It did not establish a lasting career. The next experiment holds a player gesture constant and varies a goat’s thirst to see whether a player recognizes why the animal acts.

<!-- form:g4 -->

!html(god-mode-01-shared-harvest/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Each scenario started fresh and ran for eight simulated days. The recorded replay holds 48 records, one for each of two residents on each of eight days in three scenarios, and it matched the saved fixture.

| Player's choice | Lanterns | Pears in the pantry | Pears on the tree | Pears held back |
|---|---|---|---|---|
| Wait | 3 | 3 | 1 | 0 |
| Offer | 5 | 0 | 4 | 0 |
| Take | 1 | 0 | 0 | 4 |

!html(god-mode-01-shared-harvest/form/data.html)

The chart is a replay of the simulated results in Table I: the model was compiled four times, once for each pair of rules, and run for eight days with four shared pears.

<!-- /form:data -->

## References

[1] [Rust decision rules](../../src/lib.rs)

[2] [Three recorded runs](../traces.jsonl)

[3] [Four-condition reproduction script](../rule-check.sh)
