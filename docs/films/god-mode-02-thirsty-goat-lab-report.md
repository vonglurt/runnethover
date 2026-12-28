# The Thirsty Goat: One Cleared Path, Two Animals, a Reason You Can See

*Paul Richeson · Lab Report — IEEE Format · 14 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 2. AI-written development record based on build results, browser observations and Paul’s playtest. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can a player see why Billy chooses to drink?”.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-02-thirsty-goat/form/seal.html)

**TL;DR.** A player clears the same path for a thirsty goat and for a hydrated goat, and only the thirsty one walks to the water. One informed player saw the difference, but the screen also explained it in words, so it is still open whether the animation alone is enough.

**Question.** Can a player see why Billy chooses to drink?

**Summary.** Billy is a goat in a small pasture. A stone blocks the gap between Billy and a water trough. Three conditions were watched in the browser: with the stone in place, thirsty Billy waited; with the stone moved, thirsty Billy walked over, drank and was relieved; with the stone moved, hydrated Billy stayed put. All eight native tests passed, and the 48 records of the earlier orchard experiment did not change. Paul, the one playtester, told the two outcomes apart. The interface named Billy's condition and explained the action, so the trial shows a working response, not that a new player would work out the rule unaided.

!html(god-mode-02-thirsty-goat/form/films.html)

<!-- /form:front -->

**Abstract.** A player cleared the same path for a thirsty goat and a hydrated goat. Billy approached the trough only when thirsty. Paul noticed the difference. The scene demonstrates a conditional response, while the explicit interface labels leave open whether animation alone would communicate it.

**Index Terms.** Human–computer interaction, game simulation, WebAssembly, playtesting.

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** Billy is a goat. Billy is thirsty, and there is a blue drop over Billy's head to tell you so. The water is on the other side of a fence, and a big stone sits in the gap. You cannot carry Billy to the water, but you can move the stone. When you do, Billy walks over and drinks, and the drop goes away. Now try it with a Billy who has had plenty of water. You move the same stone in the same way, and Billy just stays there. You opened the way. Billy only used it when Billy needed it. (Figs. P1 and P2.)

!html(god-mode-02-thirsty-goat/form/pass1.html)

**For everyone.** The player has one gesture: drag the stone out of the fence opening and drop it on the grass. Billy decides the rest. Two things must be true before Billy moves. The way must be clear, and Billy must be thirsty. If the stone is still there, thirsty Billy waits. If Billy is already hydrated, a clear path changes nothing. If both are true, Billy walks to the trough, drinks, and the drop disappears. The game then shows one point of trust, and another visit earns nothing more. A button switches between a thirsty goat and a hydrated goat, so the player can repeat the same gesture and compare. (Figs. P3 and P4.)

!html(god-mode-02-thirsty-goat/form/pass2.html)

**For the engineer.** The care rule is one small function in Rust, compiled to WebAssembly, and the browser calls it 60 times a second. It takes t, the ticks of progress so far; c, which is 1 when the path is clear; and n, which is 1 when Billy is thirsty. If c = 1, n = 1 and t < 240, the next value is t + 1. If c = 0, n = 1 and t < 240, it returns to 0, so an interrupted approach starts again. If n = 0, t does not change. At t = 240 it stops for good, so moving the stone again cannot earn a second reward. The first 150 ticks are the walk and the last 90 are the drink: 150 / 60 = 2.5 seconds and 90 / 60 = 1.5 seconds, 4 seconds in all. (Figs. P5 and P6.)

!html(god-mode-02-thirsty-goat/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-02-thirsty-goat/form/map1.html)

<!-- /form:map1 -->

The orchard showed that a resource can change behavior. Here the question was whether the player could observe that relationship directly. Success required a blocked goat to wait, a thirsty goat to drink after clearance and a hydrated goat to stay put after the same gesture.

<!-- form:s1 -->

!html(god-mode-02-thirsty-goat/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-02-thirsty-goat/form/map2.html)

<!-- /form:map2 -->

| Item | Use |
|---|---|
| Apple silicon Mac, macOS 26.7.3, pointer and keyboard | Build, drag and reset |
| Native Rust 1.100.1 and rustup stable 1.93.1 | Native regression tests and WebAssembly compilation respectively |
| Node.js 26.15.0, npm, Vite 7.3.8, Three.js 0.180.0 | Bundle, serve and render the scene |
| In-app browser and one human playtester | Observe the interaction and compare outcomes |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-02-thirsty-goat/form/map3.html)

<!-- /form:map3 -->

### A. Preserve the baseline

1. Move orchard rules from the command-line entry point into the Rust library. Retain the original terminal commands. Run `make test` and repeat the byte comparison in Report 01. Add checks for blocked access, a satisfied animal and a completed drink that cannot repeat [1].

<!-- form:s2 -->

!html(god-mode-02-thirsty-goat/form/s2.html)

<!-- /form:s2 -->

2. Expose the care rule as a direct WebAssembly function. At each simulated tick the browser supplies elapsed progress, path access and thirst. The rule advances only when access and need coincide. At 60 ticks per second the first 150 ticks cover approach and the remaining 90 cover drinking [3].

<!-- form:b1 -->

!html(god-mode-02-thirsty-goat/form/b1.html)

<!-- /form:b1 -->

The native checks established what the goat should do. They could not establish whether a player could pick up the rock, read the feedback or recognize completion. That required the full browser interaction.

<!-- form:g1 -->

!html(god-mode-02-thirsty-goat/form/g1.html)

<!-- /form:g1 -->

### B. Build and open the scene

3. From the project root run `make play`. On a clean checkout the first build requires network access. Make installs the locked browser dependencies. The build script checks the stable Rust target and, if absent, downloads the standard library, verifies its checksum and extracts it under the project’s build directory [2]. The original default Rust installation stays unchanged.

<!-- form:s3 -->

!html(god-mode-02-thirsty-goat/form/s3.html)

<!-- /form:s3 -->

4. Vite serves the built scene locally. The initial automated Chrome launch failed in the sandbox, so we verified the scene interactively in the in-app browser. Locate the blue drop above Billy, the stone in the fence opening and the water beyond it.

The drop signals a need, while the stone explains why Billy has yet to act. Moving the stone tests whether removing an obstacle is sufficient. The second run removes the need itself.

<!-- form:g2 -->

!html(god-mode-02-thirsty-goat/form/g2.html)

<!-- /form:g2 -->

### C. Compare the two conditions

5. Leave the path blocked long enough to observe the initial state. Drag the highlighted stone onto grass above or below the opening. Release and watch for approach, drinking and disappearance of the drop. The completion message shows one trust point. Reset starts another trial.

<!-- form:s4 -->

!html(god-mode-02-thirsty-goat/form/s4.html)

<!-- /form:s4 -->

6. Select **Try a hydrated goat** and clear the same path. Observe Billy’s position and the status text. Select **Try a thirsty goat** to restore the original condition. Stop the preview server with Control-C when finished.

## IV. Results

<!-- form:map4 -->

!html(god-mode-02-thirsty-goat/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Browser observations**

| Initial state | Intervention | Observed response |
|---|---|---|
| Thirsty | Leave stone | Billy waits |
| Thirsty | Clear path | Billy approaches, drinks and receives relief |
| Hydrated | Clear path | Billy stays in place |

All eight native tests passed, and the 48 orchard records remained unchanged. During his own trial Paul remarked, “If it's a hydrated goat, the goat just sits there.” [4]

<!-- form:s5 -->

!html(god-mode-02-thirsty-goat/form/s5.html)

<!-- /form:s5 -->

![Billy standing in the pasture during the hydrated trial](../01-spring.jpg)

*Fig. 1. The Spring during the hydrated trial. The status identifies the satisfied state. The stationary behavior was observed during play.*

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-02-thirsty-goat/form/map5.html)

<!-- /form:map5 -->

Paul distinguished the two outcomes. The interface explicitly named the goat’s condition and explained the action. One informed player recognizing that difference gives us a working demonstration, but leaves open whether a new player can infer the rule unaided.

<!-- form:s6 -->

!html(god-mode-02-thirsty-goat/form/s6.html)

<!-- /form:s6 -->

<!-- form:b2 -->

!html(god-mode-02-thirsty-goat/form/b2.html)

<!-- /form:b2 -->

The stone snaps to one of four positions. The model advances a fixed sequence and the trust indicator lasts one encounter. These constraints isolate the decision to drink. They also limit what we can infer about navigation, physical simulation and long-term relationships.

<!-- form:g3 -->

!html(god-mode-02-thirsty-goat/form/g3.html)

<!-- /form:g3 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-02-thirsty-goat/form/map6.html)

<!-- /form:map6 -->

Keep the same visual cue and change who needs help. Let a shepherd demonstrate the blocked trough, then show a potter beside a blocked cistern without a written hint. The proposed criterion is four of five new players clearing the route within 30 seconds and explaining why another click earns nothing [5]. That test remains open.

<!-- form:g4 -->

!html(god-mode-02-thirsty-goat/form/g4.html)

<!-- /form:g4 -->

<!-- form:data -->

## Test Data and Simulations

Three conditions were watched by eye in the in-app browser, and the rule behind them was checked by native tests. The eight tests are five from the orchard and three for the care rule: a blocked path, a hydrated goat, and a drink that finishes only once. No times were measured on screen; the tick counts come from the rule itself.

| Billy at the start | What the player does | What Billy does |
|---|---|---|
| Thirsty | Leaves the stone | Waits |
| Thirsty | Clears the path | Walks over, drinks, is relieved |
| Hydrated | Clears the path | Stays in place |

!html(god-mode-02-thirsty-goat/form/data.html)

The chart is a simulation: the care rule run forward at 60 ticks a second for a thirsty goat and a hydrated goat with the path clear. It is not a recording of the browser trial.

<!-- /form:data -->

## References

[1] [Care rule and tests](../../src/lib.rs)

[2] [Make targets](../../Makefile) and [WebAssembly build](../../wasm.sh)

[3] [Scene and interaction code](../../game.js)

[4] [Playtest excerpts](../transcript.md)

[5] [Transfer experiment](../care.md) and [priority backlog](../../BACKLOG.md)
