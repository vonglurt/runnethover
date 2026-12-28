# The Phone View: A Walker behind the Controls, and a Panel Made Narrow

*Paul Richeson · Lab Report — IEEE Format · 15 December 2026*

Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair for this edition: its form, diagrams and film. God Mode laboratory notebook, entry 40. AI record from Chrome touch simulation and game screenshots. MIT License, Copyright (c) 2026 Paul Richeson.

**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “Can phone players see the walker while choosing a trail?”; baseline 74265c8.

## Abstract: TL;DR, Question, Summary

<!-- form:front -->

!html(god-mode-40-phone-view/form/seal.html)

**TL;DR.** Yes, in six simulated phone views. With the phone on its side, the trail panel now keeps to the left and the camera moves the walker into the open space beside it. No real phone was used.

**Question.** Can phone players see the walker while choosing a trail?

**Summary.** In God Mode a player can send a walker along the island's trails and pick the next stop from a panel of buttons. On a phone turned on its side, 844 by 390 pixels, that panel covered the walker from the hat down. The panel is now 36% of the screen's width and sits at the left, ending at x = 312. The camera shifts the picture by 116 pixels, so the walker stands near x = 538, in the open. A second fault, an interface that shrank after the phone was turned, was also fixed. Two places on the island were each checked at three screen sizes, and in all six views the walker could be seen and the map of 17 stops opened and closed. This was Chrome imitating a phone, and a full walk around the shore on real hardware is still to be done.

!html(god-mode-40-phone-view/form/films.html)

<!-- /form:front -->

**Abstract.** Landscape controls covered the walker at Caldera rim. A narrower panel and shifted camera restored visibility. Six simulated views retained their requested dimensions after rotation.

**Index Terms.** trail map, touch controls, orthographic camera

<!-- form:passes -->

## Three Passes: for a Five-Year-Old, for Everyone, for the Engineer

**Like you are five.** You are playing a game on a phone. A little person in a yellow hat is walking on a mountain. You turn the phone on its side. Now the box with the buttons is in front of the person, and you can see only the hat. That is no good, because you want to see where the person is. So two things were changed. The box was made thin and put on the left. Then the picture was slid to the right, so the person stands in the empty part. Now you can see the person and the buttons at the same time. (Figs. P1 and P2.)

!html(god-mode-40-phone-view/form/pass1.html)

**For everyone.** The game keeps the walker in the middle of the screen. Held upright, a phone has plenty of height, and the panel fits below the walker. Turned on its side, the screen is only 390 pixels high, and the panel began 170 pixels from the top. The middle is at 195, so the panel covered it. A narrower panel would clear the walker, but the walker would then stand to one side of the open space. The right edge is needed too, for the zoom and orbit buttons. So the camera now aims a little to one side, and the walker lands halfway between the two sets of controls. Only the walking view changes, and only on a short screen held sideways. The rest of the game looks as it did. (Figs. P3 and P4.)

!html(god-mode-40-phone-view/form/pass2.html)

**For the engineer.** Let W and H be the width and height of the screen in pixels. The camera has no perspective: it shows a world height of 2 × h units, so one unit covers H / (2 × h) pixels. The panel starts 8 pixels from the left and is 0.36 × W wide, so on an 844-pixel screen its right edge is 8 + 303.84, about 312. The camera's left and right limits are both moved by d = (0.36 × W − 72) × h / H world units. In pixels that is s = (0.36 × W − 72) / 2, since h and H cancel, so the shift is the same at every zoom. Here s = (303.84 − 72) / 2 = 115.92, and the walker moves from 422 to about 538. That is halfway between the panel's edge at 312 and a line 80 pixels in from the right, at 764. (Figs. P5 and P6.)

!html(god-mode-40-phone-view/form/pass3.html)

<!-- /form:passes -->

## I. Objective

<!-- form:map1 -->

!html(god-mode-40-phone-view/form/map1.html)

<!-- /form:map1 -->

Keep the walker clear of controls at the rim and on the South pier approach while preserving map access.

<!-- form:s1 -->

!html(god-mode-40-phone-view/form/s1.html)

<!-- /form:s1 -->

## II. Equipment and materials

<!-- form:map2 -->

!html(god-mode-40-phone-view/form/map2.html)

<!-- /form:map2 -->

| Item | Role | Configuration |
|---|---|---|
| Chrome and Playwright Core | Mobile emulation | Touch enabled at three sizes |
| Vite 7.3.8 | Local game | Port 4173 |

## III. Procedure

<!-- form:map3 -->

!html(god-mode-40-phone-view/form/map3.html)

<!-- /form:map3 -->

### A. Establish the baseline

1. From the repository root start command 1.

<!-- form:s2 -->

!html(god-mode-40-phone-view/form/s2.html)

<!-- /form:s2 -->

2. In the initial rim-only version of [1], run command 2. At 844 × 390 the panel began at y=170, covering the centered walker below the hat.

```sh
# command 1
node_modules/.bin/vite --host 127.0.0.1 --port 4173
# command 2
CAPTURE=/tmp/base- node phone.browser.mjs
```

### B. Change one condition

3. Change walking layout only. Reserve a left column on short landscape screens and shift the camera projection toward the open area [2].

<!-- form:s3 -->

!html(god-mode-40-phone-view/form/s3.html)

<!-- /form:s3 -->

<!-- form:b1 -->

!html(god-mode-40-phone-view/form/b1.html)

<!-- /form:b1 -->

4. Rotation still shrank the interface at 320 pixels. Clip root overflow during walking and check actual viewport dimensions.

<!-- form:s4 -->

!html(god-mode-40-phone-view/form/s4.html)

<!-- /form:s4 -->

### C. Verify

5. Run command 3, inspect the captures, then run command 4, `make test` and command 5.

<!-- form:s5 -->

!html(god-mode-40-phone-view/form/s5.html)

<!-- /form:s5 -->

<!-- form:g2 -->

!html(god-mode-40-phone-view/form/g2.html)

<!-- /form:g2 -->

<!-- form:b2 -->

!html(god-mode-40-phone-view/form/b2.html)

<!-- /form:b2 -->

```sh
# command 3
CAPTURE=/tmp/phone- node phone.browser.mjs
# command 4
node walks.browser.mjs
# command 5
node_modules/.bin/vite build
```

## IV. Results

<!-- form:map4 -->

!html(god-mode-40-phone-view/form/map4.html)

<!-- /form:map4 -->

**TABLE I. Caldera rim and paused walk from Sail club**

<!-- form:s6 -->

!html(god-mode-40-phone-view/form/s6.html)

<!-- /form:s6 -->

| Viewport | Walker visible | Map opened with 17 stops and closed |
|---|---|---|
| 390 × 844 | Both | Both |
| 320 × 568 | Both | Both |
| 844 × 390 | Both | Both |

![Walker between the trail panel and orbit controls at Caldera rim](../40-rim.png)

*Fig. 1. The landscape panel ends at x=312 and the walker stands near x=538.*

<!-- form:g1 -->

!html(god-mode-40-phone-view/form/g1.html)

<!-- /form:g1 -->

## V. Discussion and limitations

<!-- form:map5 -->

!html(god-mode-40-phone-view/form/map5.html)

<!-- /form:map5 -->

The sampled views showed no scenery obstruction. They cover two positions in emulation. A full shoreline traversal on hardware remains open. Desktop stable entry and automated tests passed.

<!-- form:s7 -->

!html(god-mode-40-phone-view/form/s7.html)

<!-- /form:s7 -->

## VI. Conclusion and next experiment

<!-- form:map6 -->

!html(god-mode-40-phone-view/form/map6.html)

<!-- /form:map6 -->

Keep the walking layout. Next measure seasonal lake storage and overflow before routing spill to irrigation.

<!-- form:g3 -->

!html(god-mode-40-phone-view/form/g3.html)

<!-- /form:g3 -->

<!-- form:data -->

## Test Data and Simulations

Two places were checked: Caldera rim, and a paused walk from Sail club to South pier. At each place the simulated phone was set to three sizes in turn. The test measured the panel, checked that every button was on the screen and that the screen had the size asked for, then opened and closed the map. It also required the sideways panel to end more than 40 pixels left of the middle of the screen, and the upright panel to begin more than 40 pixels below it. Whether the walker could be seen was judged from the captures.

| Screen | Walker visible, both places | Map with 17 stops |
|---|---|---|
| Upright, 390 by 844 | Yes | Opened and closed |
| Small upright, 320 by 568 | Yes | Opened and closed |
| Sideways, 844 by 390 | Yes | Opened and closed |

!html(god-mode-40-phone-view/form/data.html)

The chart is worked out from the layout rules for an 844-pixel screen, and it agrees with the positions given in the report's Figure 1. The views themselves come from Chrome imitating a phone.

<!-- /form:data -->

## References

[1] [Touch checks](../../phone.browser.mjs)

[2] [Camera projection](../../game.js)
