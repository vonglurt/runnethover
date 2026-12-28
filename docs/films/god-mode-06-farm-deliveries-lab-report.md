# Farm Deliveries: Eighty Homes, Three Carts, and a Depot That Fills

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 6. AI-written development record from Paul’s brief, implementation tests and browser trials. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a larger island support repeat farm deliveries?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-06-farm-deliveries/form/seal.html)

**TL;DR.** Three carts now carry food from the fields to one depot without being told each time. When the depot is full, a loaded cart waits there and keeps its meal until there is room.

**Question.** Can a larger island support repeat farm deliveries?

**Summary.** The town grew by 80 homes, in five neighborhoods of 16, and 160 residents now walk its streets; the five original homes were kept. Three drivers haul wheat, beans and squash to a depot at the edge of town. In the model, each cart could be paused on the road and resumed, waited with its load at a closed depot, and went on to deliver again. In the browser, one bean delivery added one meal and its driver came home. The roads have fixed ends and one named driver each, and the 160 residents walk without jobs or meals of their own.

!html(god-mode-06-farm-deliveries/form/films.html)

<!-- /form:front -->

**Abstract.** Eighty new homes and 160 animated residents expanded the settlement. Three carts can independently collect and deliver meals. A full depot holds each loaded cart until capacity returns.

**Index Terms.** Agent tasks, transport, procedural layout.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** There are three farms, and each farm has one cart. A cart picks up one crate of food, rolls to the big storehouse, drops it off, and goes home for another. Nobody has to push it every time. But the storehouse has only so many shelves. If the shelves are full, the cart waits at the door. It does not throw the food away, and it does not pretend to have delivered it. When someone eats a meal, a shelf is free, and the cart can unload. Meanwhile the town got much bigger, with many new houses. (Figs. P1 and P2.)

!html(god-mode-06-farm-deliveries/form/pass1.html)

**For everyone.** Ira hauls wheat, Sol beans and Mae squash. The player assigns or pauses each driver separately, so stopping Sol does not stop the others. A crate leaves the field's stock when it is loaded, but the town's meal counter rises only when the cart has arrived and the depot accepts it. Keeping those two moments apart is the point of the test: food on the road must not feed anyone. The depot stores at most twelve meals. The town changed too. The first new homes stood in rows; after Paul Richeson, who makes the game, saw them, they became five uneven loops, each around a public building and a well. (Figs. P3 and P4.)

!html(god-mode-06-farm-deliveries/form/pass2.html)

**For the engineer.** A cart moves at v = 6 units per second along a road of length L. Wheat has L = 78, beans 36 and squash 38, so a round trip takes T = 2 × L / v: 26, 12 and about 12.7 seconds. Each field starts with 3 crates and gains one every 10 seconds, up to 6. Since every T is longer than 10 seconds, a field refills faster than its cart can empty it, and road length sets the pace. At 60 ticks a second, each tick adds v / 60 = 0.1 units to the cart's distance d. A loaded cart cannot pass d = L. At that point the game asks the depot to accept the crate: if it refuses, the load stays 1 and the cart stands still. (Figs. P5 and P6.)

!html(god-mode-06-farm-deliveries/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-06-farm-deliveries/form/map1.html)

<!-- /form:map1 -->

Preserve the five original homes while growing the city. Test independent assignments, repeat travel and cargo retention. Replace the first rectangular layout with water-centered neighborhoods.

<!-- form:s1 -->

!html(god-mode-06-farm-deliveries/form/s1.html)

<!-- /form:s1 -->

## II. Equipment

<!-- form:map2 -->

!html(god-mode-06-farm-deliveries/form/map2.html)

<!-- /form:map2 -->

Apple silicon Mac, macOS 26.7.3, Node 26.15.0, Rust 1.100.1, Vite 7.3.8, Three.js 0.180.0 and in-app browser.

<!-- form:g1 -->

!html(god-mode-06-farm-deliveries/form/g1.html)

<!-- /form:g1 -->

## III. Procedure

<!-- form:map3 -->

!html(god-mode-06-farm-deliveries/form/map3.html)

<!-- /form:map3 -->

1. Run `make test`. In the route tests, advance each cart at 60 ticks per second. Hold the delivery callback closed, confirm the loaded cart waits at the depot, reopen it and check repeat delivery [1].

2. Run `make play`. Choose Routes, Beans, Assign Sol and Follow cart. Watch the crop stock fall by one. The cart travels 36 units at six units per simulated second. Inspect the meal counter before and after arrival.

<!-- form:s2 -->

!html(god-mode-06-farm-deliveries/form/s2.html)

<!-- /form:s2 -->

This test made it possible to distinguish loading from delivery. A cart still on the road must not feed the village. We next paused one assignment and checked the other carts independently.

<!-- form:s3 -->

!html(god-mode-06-farm-deliveries/form/s3.html)

<!-- /form:s3 -->

3. Assign the wheat and squash workers. Pause Sol and compare delivery counters. Use Village to consume a meal when storage reaches its twelve-meal limit.

<!-- form:b1 -->

!html(god-mode-06-farm-deliveries/form/b1.html)

<!-- /form:b1 -->

4. The first city placed homes in rows. Following Paul’s feedback, we replaced the grid with five irregular loops. Each surrounds a public building and a well. Walkers follow the curves. Select East city and inspect the five landmarks, branching approaches and central estate [2].

<!-- form:s4 -->

!html(god-mode-06-farm-deliveries/form/s4.html)

<!-- /form:s4 -->

## IV. Results

<!-- form:map4 -->

!html(god-mode-06-farm-deliveries/form/map4.html)

<!-- /form:map4 -->

| Trial | Observation |
|---|---|
| Three independent routes | Pause, capacity and repeated trips passed in the model |
| Bean delivery in browser | One meal credited and Sol returned |
| Settlement layout | Five groups of sixteen new homes, plus five original homes |

<!-- form:s5 -->

!html(god-mode-06-farm-deliveries/form/s5.html)

<!-- /form:s5 -->

![Island overview with farms and highlands](../05-districts.jpg)

*Fig. 1. Southern farms feed the depot at the edge of East City.*

<!-- form:s6 -->

!html(god-mode-06-farm-deliveries/form/s6.html)

<!-- /form:s6 -->

![Five neighborhoods and the hilltop estate](../07-wards.jpg)

*Fig. 2. Each new neighborhood has a well and a civic building.*

<!-- form:g2 -->

!html(god-mode-06-farm-deliveries/form/g2.html)

<!-- /form:g2 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-06-farm-deliveries/form/map5.html)

<!-- /form:map5 -->

The transport trials preceded the final neighborhood revision. Subsequent automated route tests passed. Routes have fixed endpoints and a designated worker. The 160 pedestrians animate along streets without individual household economies. The civic buildings are exterior landmarks.

<!-- form:s7 -->

!html(god-mode-06-farm-deliveries/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-06-farm-deliveries/form/map6.html)

<!-- /form:map6 -->

The depot receives food without repeated player commands. A useful next test is whether custom stops can handle one blocked destination without starving the others.

<!-- form:g3 -->

!html(god-mode-06-farm-deliveries/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

The route test ran each cart at 60 ticks per second in Node. It paused the cart on the road, held the depot closed for 1,000 ticks, reopened it, and ran on until at least two meals had arrived. The browser trial followed one bean cart from field to depot and home again. Both were done before the neighborhoods took their final shape; the automated route tests passed again afterward, but the report does not mention a second browser trial.

| Check | What was seen |
|---|---|
| Pause on the road | the cart kept its place |
| Depot closed | the cart waited, loaded |
| Depot reopened | one meal, load cleared |
| Run on | at least 2 deliveries each |
| Bean cart in the browser | one meal, Sol returned |
| Homes | 80 new and 5 original |

!html(god-mode-06-farm-deliveries/form/data.html)

The chart is a simulation made for this film: the report's own cart code, at its commit, run for 120 seconds with all three drivers assigned and no meals eaten. The line without a limit is there only for comparison: without one, the same carts bring 24 meals in two minutes. The game's store holds twelve and is full after 57 seconds.

<!-- /form:data -->

## References

[1] [Cart tasks](../../freight.js) and [tests](../../freight.test.mjs)

[2] [Neighborhood geometry](../../districts.js)
