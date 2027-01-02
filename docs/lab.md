# Runneth Over · Development laboratory notebook

[Reporting directives](lab-directives.md) · [Blank template](lab-template.md) · [Session excerpts](transcript.md)

# 01 · Can a shared harvest change how Sol spends the week?

14 December 2026 · God Mode · Orchard  
*AI-written development record based on Paul’s design brief, implementation notes and replay data.*

**Abstract—** We varied access to four pears over eight simulated days. Sharing initially produced the same three lanterns as waiting. A follow-up experiment showed why. Sol needed both recognition of a meal on day three and permission to practice at a neutral score. With both conditions present, the village made five lanterns and ended with an empty pantry.

**Index Terms—** Agent behavior, resource allocation, deterministic replay.

## I. Objective

Paul wanted the player to influence a resident’s vocation while leaving the decision to the resident. For a first test, we asked whether a single change in food access could lead Sol to practice a craft without a job assignment. The observable criterion was a higher final craft count for Sol after sharing than after waiting.

## II. Equipment and materials

| Item | Use |
|---|---|
| Apple silicon Mac, macOS 26.7.3, Terminal | Local development and replay |
| Rust and Cargo 1.100.1, Make | Compile the native model and run tests offline |
| Two residents, one orchard, eight days | Fixed starting conditions for each run |
| JSON Lines, grep, cmp, sed | Inspect individual decisions, compare replays and vary two rules |

## III. Procedure

### A. Establish the control

1. Start in the project root. Run `make test` and `make -s run MODE=wait`. The current suite includes the later goat tests. The original orchard suite contained five tests. The waiting condition leaves four pears on the tree and the pantry empty. Ira starts with three energy units and Sol with five.

2. Follow the residents in the output. Each loses one energy unit per day. At two or below, eating takes precedence over craft. A meal restores four units. Every third day the tree regrows up to two pears, capped at four. Each second craft action completes a lantern [1].

The control established that Ira could create without help. A higher village total alone would leave the maker’s identity uncertain. We therefore tracked Sol’s own craft count alongside the lantern total.

### B. Change access to fruit

3. Run `make -s compare > target/replay.jsonl` after the build. Each scenario starts fresh. Offer transfers all four pears to the pantry. Take moves them into an inaccessible reserve. Compare the file with `cmp target/replay.jsonl docs/traces.jsonl`. A successful match produces no output.

4. Read the two records for each day. They contain individual actions and repeated village totals. Count shared resources once. In the first implementation, both Wait and Offer produced three lanterns. Sol’s energy fell from five to two on day three, one day after eligibility for gratitude expired.

Extending recognition through day three gave Sol one trust point. With curiosity at minus one, the resulting score was zero. The original rule required a positive score, so the extra trust still could not change Sol’s job.

### C. Isolate the two changes

5. During development we changed both rules together. For this report we reconstructed the four combinations separately. Run `sh docs/rule-check.sh`. The script copies the current model into a temporary directory, changes only the meal cutoff and practice comparison, compiles each variant and prints Sol’s final Offer record [3].

6. Inspect the current Offer trace with `grep '"resident":"Sol"' target/replay.jsonl | grep Offer`. Sol eats on day three, starts practicing on day four and hangs the first lantern on day five. The sequence ties the final count to an individual choice [2].

## IV. Results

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

## V. Discussion and limitations

Only the combined change enabled Sol to craft in this fixture. Sharing also changed where the food ended up. Four pears remained on the tree and none in storage. A player deciding whether to encourage craft might care about that distinction if a storm could destroy the crop. Weather remains a proposal.

The model demonstrated a behavior change, but the player would have to read several records to understand it. That gap motivated a simpler visual test with an observable obstacle and a visible response.

## VI. Conclusion and next experiment

The intervention changed Sol’s week. It did not establish a lasting career. The next experiment holds a player gesture constant and varies a goat’s thirst to see whether a player recognizes why the animal acts.

## References

[1] [Rust decision rules](../src/lib.rs)  
[2] [Three recorded runs](traces.jsonl)  
[3] [Four-condition reproduction script](rule-check.sh)

---

# 02 · Can a player see why Billy chooses to drink?

14 December 2026 · God Mode · The Spring  
*AI-written development record based on build results, browser observations and Paul’s playtest.*

**Abstract—** A player cleared the same path for a thirsty goat and a hydrated goat. Billy approached the trough only when thirsty. Paul noticed the difference. The scene demonstrates a conditional response, while the explicit interface labels leave open whether animation alone would communicate it.

**Index Terms—** Human–computer interaction, game simulation, WebAssembly, playtesting.

## I. Objective

The orchard showed that a resource can change behavior. Here the question was whether the player could observe that relationship directly. Success required a blocked goat to wait, a thirsty goat to drink after clearance and a hydrated goat to stay put after the same gesture.

## II. Equipment and materials

| Item | Use |
|---|---|
| Apple silicon Mac, macOS 26.7.3, pointer and keyboard | Build, drag and reset |
| Native Rust 1.100.1 and rustup stable 1.93.1 | Native regression tests and WebAssembly compilation respectively |
| Node.js 26.15.0, npm, Vite 7.3.8, Three.js 0.180.0 | Bundle, serve and render the scene |
| In-app browser and one human playtester | Observe the interaction and compare outcomes |

## III. Procedure

### A. Preserve the baseline

1. Move orchard rules from the command-line entry point into the Rust library. Retain the original terminal commands. Run `make test` and repeat the byte comparison in Report 01. Add checks for blocked access, a satisfied animal and a completed drink that cannot repeat [1].

2. Expose the care rule as a direct WebAssembly function. At each simulated tick the browser supplies elapsed progress, path access and thirst. The rule advances only when access and need coincide. At 60 ticks per second the first 150 ticks cover approach and the remaining 90 cover drinking [3].

The native checks established what the goat should do. They could not establish whether a player could pick up the rock, read the feedback or recognize completion. That required the full browser interaction.

### B. Build and open the scene

3. From the project root run `make play`. On a clean checkout the first build requires network access. Make installs the locked browser dependencies. The build script checks the stable Rust target and, if absent, downloads the standard library, verifies its checksum and extracts it under the project’s build directory [2]. The original default Rust installation stays unchanged.

4. Vite serves the built scene locally. The initial automated Chrome launch failed in the sandbox, so we verified the scene interactively in the in-app browser. Locate the blue drop above Billy, the stone in the fence opening and the water beyond it.

The drop signals a need, while the stone explains why Billy has yet to act. Moving the stone tests whether removing an obstacle is sufficient. The second run removes the need itself.

### C. Compare the two conditions

5. Leave the path blocked long enough to observe the initial state. Drag the highlighted stone onto grass above or below the opening. Release and watch for approach, drinking and disappearance of the drop. The completion message shows one trust point. Reset starts another trial.

6. Select **Try a hydrated goat** and clear the same path. Observe Billy’s position and the status text. Select **Try a thirsty goat** to restore the original condition. Stop the preview server with Control-C when finished.

## IV. Results

**TABLE I. Browser observations**

| Initial state | Intervention | Observed response |
|---|---|---|
| Thirsty | Leave stone | Billy waits |
| Thirsty | Clear path | Billy approaches, drinks and receives relief |
| Hydrated | Clear path | Billy stays in place |

All eight native tests passed, and the 48 orchard records remained unchanged. During his own trial Paul remarked, “If it's a hydrated goat, the goat just sits there.” [4]

![Billy standing in the pasture during the hydrated trial](01-spring.jpg)

*Fig. 1. The Spring during the hydrated trial. The status identifies the satisfied state. The stationary behavior was observed during play.*

## V. Discussion and limitations

Paul distinguished the two outcomes. The interface explicitly named the goat’s condition and explained the action. One informed player recognizing that difference gives us a working demonstration, but leaves open whether a new player can infer the rule unaided.

The stone snaps to one of four positions. The model advances a fixed sequence and the trust indicator lasts one encounter. These constraints isolate the decision to drink. They also limit what we can infer about navigation, physical simulation and long-term relationships.

## VI. Conclusion and next experiment

Keep the same visual cue and change who needs help. Let a shepherd demonstrate the blocked trough, then show a potter beside a blocked cistern without a written hint. The proposed criterion is four of five new players clearing the route within 30 seconds and explaining why another click earns nothing [5]. That test remains open.

## References

[1] [Care rule and tests](../src/lib.rs)  
[2] [Make targets](../Makefile) and [WebAssembly build](../wasm.sh)  
[3] [Scene and interaction code](../game.js)  
[4] [Playtest excerpts](transcript.md)  
[5] [Transfer experiment](care.md) and [priority backlog](../BACKLOG.md)

---

# 03 · Can one harvest connect an island?

14 December 2026 · Pearlight Isle  
*AI-written development record from Paul’s brief, Rust tests and browser observations.*

**Abstract—** We connected five destinations in one scene. Three pears produced three meals through two routes. Serving one meal left two in storage and earned one thanks. The fish farm works, but processing fruit through fish currently offers no yield advantage.

**Index Terms—** Resource accounting, simulation, navigation, frame timing.

## I. Objective

Test whether a player can leave the orchard, raise and harvest fish, feed a villager and help both Billy and the potter without resetting the world. Require two fish to remain after harvest.

## II. Equipment and materials

| Equipment | Role |
|---|---|
| Apple silicon Mac, macOS 26.7.3 | Development host |
| Rust 1.100.1 native, 1.93.1 WebAssembly | Tests and browser rules |
| Node 26.15.0, Vite 7.3.8, Three.js 0.180.0 | Build and render the island |
| In-app browser, 1449 × 1098 capture | Pointer trials and frame interval readings |

## III. Procedure

### A. Establish a common world

1. From the project root run `make test`. Run `make -s compare | cmp - docs/traces.jsonl` to verify the independent orchard experiment. The browser uses a separate resource model [1].
2. Build with `make play`. For this trial we rebuilt with `make web` and reloaded the running preview. Reset to six ripe trees, two fish and empty stores. The coast uses irregular concentric bands. Static repeated meshes share batches to reduce drawing work [2].

A shared scene lets the camera move between encounters. The stronger test is whether a decision made at one destination changes what the player can do at another.

### B. Follow three pears

3. Choose Orchard, pick three pears and share one. Confirm two pears and one meal. Travel to Fish farm. Harvest should be unavailable with two fish.
4. Feed one pear twice. The school grows to four. Harvest one pair, travel to Village and serve one meal. Check the final balance in Table I. A tree ripens every 12 simulated seconds up to six, so tree stock depends on timing.

An early rapid sequence missed a harvest click. A nearby roof also hid the potter. We retained action buttons across refreshes, stabilized the text area and moved the house. Repeating the whole sequence produced the expected totals.

### C. Reuse the care gesture

5. Drag the stone away from the cistern path. Wait for the potter to drink and make a vessel. Visit Billy’s pasture and clear the gate. Check for thirst relief without spending a meal. Exercise orbit, zoom and ground drag. Reset to the overview.
6. Read the frame display after warmup. Each window covers 120 animation callbacks. The display divides 1,000 by mean interval in milliseconds for fps and reports the 114th sorted interval for p95.

## IV. Results

**TABLE I. Browser inventory**

| Checkpoint | Pears held | Fish | Meals | Thanks |
|---|---:|---:|---:|---:|
| Reset | 0 | 2 | 0 | 0 |
| Share one of three | 2 | 2 | 1 | 0 |
| Feed twice | 0 | 4 | 1 | 0 |
| Harvest | 0 | 2 | 3 | 0 |
| Serve | 0 | 2 | 2 | 1 |

Ten tests passed and all 48 CLI records matched. Both water encounters completed. Warm browser samples showed about 60 fps with p95 intervals of 17.3–17.6 ms. This exceeds the proposed 16.7 ms frame budget. These samples describe one machine and scene, without a population stress test.

![Pearlight Isle with the orchard, spring, pasture, village and fish pond](02-island.jpg)

*Fig. 1. The reset island. The pond occupies the southeast shore and the shared inventory remains visible across destinations.*

## V. Discussion and limitations

The fish route and direct sharing both yield one meal per pear. The farm adds an interaction without a material reason to wait. A later trial could give growth a delay and compare how players use the two routes. Fish currently appear immediately. Water is decorative, stones snap to positions and refresh clears progress.

## VI. Conclusion and next experiment

The island supports the full route. For the next care experiment, test whether a horse voluntarily approaches again after a player pauses grooming. The shepherd demonstration and independent transfer study remain open [3].

## References

[1] [Rust ledger](../src/lib.rs)  
[2] [Island scene](../game.js)  
[3] [Backlog](../BACKLOG.md)

---

# 04 · Can a school of fish turn naturally in two connected ovals?

14 December 2026 · Pearlight Isle  
*AI-written development record based on Paul’s motion brief, simulation runs and browser inspection.*

**Abstract—** A flexing body and flat forked tail replaced the rigid fish and cone. The pond now joins two ovals. All tested fish centers remained inside a buffered swimming region for 120 simulated seconds per trial. Close passes still produce occasional visual overlap.

**Index Terms—** Procedural animation, steering, shoreline geometry.

## I. Objective

Keep the feeding and harvest rules while making the direction of travel visible in the fins and body. Require bounded turns, continuous movement and tail oscillation at two, four and eight fish.

## II. Equipment and materials

Apple silicon Mac running macOS 26.7.3, Node 26.15.0 for fixed-step motion tests, Rust 1.100.1 for the inventory tests, Three.js 0.180.0 and the in-app browser for visual inspection.

## III. Procedure

1. Start in the project root. Define two overlapping ellipses with radii 3.85 and 3.6 world units and centers 4.84 units apart. Use the outer intersection of each radial ray for the shoreline. Sample 360 directions just inside and outside the boundary [1].
2. Replace uniform circular travel with a varying target. Slow into turns, cap heading change at 2.95 radians per second and steer away from neighbors. During feeding, redirect the school toward the inlet for 2.6 seconds.

A fish could follow this route while still looking rigid. The next step coupled the stroke rate to the fish’s speed and delayed the wave toward the tail.

3. Build nine cross sections per body. Offset the rear rings more strongly than those near the eyes. Attach a thin forked fin at the last ring and oscillate the paired side fins. Bank the body during turns [2].
4. Run `make test`. The motion test advances 7,200 steps per school at 60 Hz with periodic feeding. It checks center containment, turn rate, step length, minimum travel and positive and negative beat extremes [3].

These checks establish movement bounds. To judge the silhouette and confirm food still reaches the village, repeat the interaction in the rendered scene.

5. Run `make play`, pick six pears and feed all six at the fish farm. Observe the inlet ripples and changes in heading. Harvest a pair and inspect the meal and fish totals.

## IV. Results

**TABLE I. Minimum individual distance traveled in 120 simulated seconds**

| School size | World units | Center containment |
|---|---:|---|
| 2 | 143.3 | Passed |
| 4 | 137.3 | Passed |
| 8 | 117.7 | Passed |

All ten Rust tests passed. Feeding raised the stock from two to eight. Harvest left six fish and delivered two meals. A warm browser sample with eight fish showed 60 fps and a 17.7 ms p95 frame interval.

![The connected pond with eight fish, a dock and water lilies](03-koi.jpg)

*Fig. 1. The two lobes share a narrow inlet. Different body bends and fin orientations are visible within the same frame.*

## V. Discussion and limitations

The model animates swimming without simulating fluid forces. The center test cannot prove full fin clearance. Fish can overlap during tight turns, and growth still occurs immediately on feeding.

## VI. Conclusion and next experiment

The school now changes course and visibly flexes in a shared pond. Next, apply the same attention to visibility in the village. Center the well and check that the potter and every inward-facing entrance remain visible from the main approach.

## References

[1] [Pond and steering](../swimming.js)  
[2] [Animated fish mesh](../koi.js)  
[3] [Motion test](../swimming.test.mjs)

---

# 05 · Can five houses share a well without blocking the potter?

14 December 2026 · Pearlight Isle  
*AI-written development record based on Paul’s brief, layout tests and browser inspection.*

**Abstract—** Five buildings face a common well. A frontage tour makes each doorway visible, including the boathouse entrance hidden from the main camera. Clearing the stone still allowed the potter to reach water and make a vessel.

**Index Terms—** Radial layout, camera placement, visibility.

## I. Objective

Replace the scattered houses with a common green. Vary the silhouettes, align every entrance to the well and keep the western approach playable.

## II. Equipment

Apple silicon Mac, macOS 26.7.3, Node 26.15.0, Rust and Cargo 1.100.1, Make, Three.js 0.180.0, Vite 7.3.8 and the in-app browser.

## III. Procedure

1. Place the well at ground coordinates (10, −3). Arrange five houses on an open arc at radii from 6.85 to 7.10 world units. Rotate each local front axis toward the center [1].
2. Run `make test`. Extend each front axis by the home radius and check that it reaches the well. Transform 101 samples along the potter’s route into each house’s local coordinates. Check each against the main footprint plus a 0.52-unit allowance [2].

A clear footprint does not guarantee a clear view. The first render hid the boathouse door behind its own side wall. We kept the radial arrangement and changed the viewpoint.

3. Add a camera stop along each front axis. Build with `make play`, or rebuild a running preview with `make web` and reload. Choose Village and Tour homes. Advance through the pottery, bakehouse, weaver’s loft, pear cottage and boathouse. Inspect doors beneath the different rooflines.
4. Return with Back to well. Drag the stone beside the western path onto the grass. Wait for the potter to reach the well and complete the vessel.

## IV. Results

**TABLE I. Verification**

| Check | Result |
|---|---|
| Door axes intersect well | 5 of 5 |
| Sampled main footprint conflicts | 0 of 505 |
| Doorways visible on individual tour stops | 5 of 5 |
| Potter completed vessel | Yes |
| Regression checks | Ten Rust tests and three school sizes passed |

![Houses grouped around a well, with the potter to the west](04-square.jpg)

*Fig. 1. The main approach leaves the well and the blocked route visible. The blue boathouse is best viewed from its tour stop.*

## V. Discussion and limitations

The visual check covers the default approach and five selected camera stops. The numerical check excludes roof overhangs, extensions and landscaping. Interiors remain outside this milestone.

## VI. Conclusion and next experiment

The square preserves the original water encounter. The bakehouse is the next candidate for household inspection. Test whether a meal can move from pantry to table exactly once across repeated visits.

## References

[1] [House dimensions and orientation](../village.js)  
[2] [Layout tests](../village.test.mjs)

---

# 06 · Can a larger island support repeat farm deliveries?

14 December 2026 · Regional development  
*AI-written development record from Paul’s brief, implementation tests and browser trials.*

**Abstract—** Eighty new homes and 160 animated residents expanded the settlement. Three carts can independently collect and deliver meals. A full depot holds each loaded cart until capacity returns.

**Index Terms—** Agent tasks, transport, procedural layout.

## I. Objective

Preserve the five original homes while growing the city. Test independent assignments, repeat travel and cargo retention. Replace the first rectangular layout with water-centered neighborhoods.

## II. Equipment

Apple silicon Mac, macOS 26.7.3, Node 26.15.0, Rust 1.100.1, Vite 7.3.8, Three.js 0.180.0 and in-app browser.

## III. Procedure

1. Run `make test`. In the route tests, advance each cart at 60 ticks per second. Hold the delivery callback closed, confirm the loaded cart waits at the depot, reopen it and check repeat delivery [1].
2. Run `make play`. Choose Routes, Beans, Assign Sol and Follow cart. Watch the crop stock fall by one. The cart travels 36 units at six units per simulated second. Inspect the meal counter before and after arrival.

This test made it possible to distinguish loading from delivery. A cart still on the road must not feed the village. We next paused one assignment and checked the other carts independently.

3. Assign the wheat and squash workers. Pause Sol and compare delivery counters. Use Village to consume a meal when storage reaches its twelve-meal limit.
4. The first city placed homes in rows. Following Paul’s feedback, we replaced the grid with five irregular loops. Each surrounds a public building and a well. Walkers follow the curves. Select East city and inspect the five landmarks, branching approaches and central estate [2].

## IV. Results

| Trial | Observation |
|---|---|
| Three independent routes | Pause, capacity and repeated trips passed in the model |
| Bean delivery in browser | One meal credited and Sol returned |
| Settlement layout | Five groups of sixteen new homes, plus five original homes |

![Island overview with farms and highlands](05-districts.jpg)

*Fig. 1. Southern farms feed the depot at the edge of East City.*

![Five neighborhoods and the hilltop estate](07-wards.jpg)

*Fig. 2. Each new neighborhood has a well and a civic building.*

## V. Discussion and limitations

The transport trials preceded the final neighborhood revision. Subsequent automated route tests passed. Routes have fixed endpoints and a designated worker. The 160 pedestrians animate along streets without individual household economies. The civic buildings are exterior landmarks.

## VI. Conclusion and next experiment

The depot receives food without repeated player commands. A useful next test is whether custom stops can handle one blocked destination without starving the others.

## References

[1] [Cart tasks](../freight.js) and [tests](../freight.test.mjs)  
[2] [Neighborhood geometry](../districts.js)

---

# 07 · Can terrain, road cuts and the map share one elevation model?

14 December 2026 · Voxel edition  
*AI-written development record from Paul’s terrain brief and browser and model tests.*

**Abstract—** A 352 × 272 column grid drives the terrain mesh, survey map and CSV. The summit reaches 57.75 units. Two edits followed by two undos restored the complete height array in a model test.

**Index Terms—** Voxels, height fields, terrain editing, contour mapping.

## I. Objective

Replace individual mountain props with connected slopes. Verify that a map selection reaches a known elevation and that sculpting preserves the mountain road.

## II. Equipment

Same Mac and browser as Report 06. Node executes deterministic terrain tests. Three.js displays 32 × 32 cell chunks. The grid stores heights in quarter-unit increments [1].

## III. Procedure

1. Generate an irregular coastline, a ridge from sixty overlapping peak influences, a western summit and lower rolling ground. Carve alternating arcs into the western slope to reach an elevation of 53 units. Protect the road mask.
2. Run `node terrain.test.mjs`. Verify that all 80 added home centers rest at zero and every trail sample falls within the road mask. Record the peak and number of road cells.

The mask confirms where the road was drawn. It cannot establish whether a loaded cart can negotiate each turn. We therefore kept the existing delivery routes in the lowlands.

3. Open Map. The first preview overlapped two labels and had dim controls. Remove the duplicate label and increase button contrast. Hover near the summit and select land. The survey camera reported 57.50 at the selected point. Compare a neighboring cell with the maximum before interpreting a difference as an error.
4. Select Sculpt. Click a slope, switch to Lower, click again and choose Undo twice. Compare the complete initial and restored arrays in the test. The browser rebuilds affected chunks and refreshes map and export data after each operation [2].

## IV. Results

| Measurement | Result |
|---|---:|
| Stored cells | 95,744 |
| Maximum elevation | 57.75 |
| Mountain road cells | 933 |
| Columns changed on each browser test click | 24 |
| Undo operations to restore baseline | 2 |

![North-up island contour map](06-map.jpg)

*Fig. 1. Five-unit contour intervals and the highlighted switchbacks.*

![Editing the summit](08-sculpt.jpg)

*Fig. 2. The brush modifies exposed columns around the summit.*

## V. Discussion and limitations

One top height per column permits stepped cuts and fills. Caves and overhangs require additional volume data. The brush covers the northern and southern undeveloped bands. The model protects the settled middle and mountain road. The waterfall and paddy water remain decorative. Reopening the game resets terrain. The CSV captures ground heights only.

## VI. Conclusion and next experiment

The geometry and export share one editable array. Next measure maximum grade between adjacent road cells and minimum turning radius before allowing carts onto the climb.

## References

[1] [Elevation model](../terrain.js) and [baseline CSV](caldera-keep-heights.csv)  
[2] [Terrain renderer and contour map](../atlas.js) and [tests](../terrain.test.mjs)

# 08 · Can a meal survive a visit to the bakehouse?

God Mode · 2026-12-14  
*Written by AI from the game source and browser tests. Paul requested the next backlog experiment.*

**Abstract—** One orchard meal stayed in shared stock across a kitchen exit and return. Serving consumed it once and earned one Thanks. The trial used idle carts.

**Index Terms—** Household inspection, meal provenance, inventory

## I. Objective

Follow a delivery to a visible plate. Check that crossing the doorway preserves all four displayed counters.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Host | Vite 7.3.8 |
| Chrome, Playwright Core 1.56.1 | Browser trial | 1280 × 800, fresh page |

## III. Procedure

### A. Establish the baseline

1. From the project root run `npm ci`, `make web` and `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. This trial reused the installed dependencies and care.wasm.
2. Run `node smoke.mjs` for the existing mixed harvest control. The packed meal count alone cannot identify origins [1].

### B. Change one condition

3. Keep a delivery-order queue alongside the shared count. Move its first meal between shelf, counter and table. Both serving controls use the same ledger action [1].
4. Run `node bakehouse.test.mjs`. Pick and share one pear, tour the second house, prepare, leave, return, plate and serve. Reload to reset [2].

### C. Verify

5. The sandbox blocked local serving and Chrome launch. With local access, the browser trial ran with `CAPTURE=docs/09-bakehouse.png node bakehouse.test.mjs`, followed by the control. Both passed. `node_modules/.bin/vite build` passed with a chunk size warning.

## IV. Results

**TABLE I. Displayed units [2]**

| State | Pears | Fish | Meals | Thanks |
|---|---:|---:|---:|---:|
| Mixed harvest control after serving | 0 | 2 | 2 | 1 |
| First entry | 0 | 2 | 1 | 0 |
| Return and plate | 0 | 2 | 1 | 0 |
| Serve and revisit | 0 | 2 | 0 | 1 |

![Pear meal on the bakehouse table with its orchard history](09-bakehouse.png)

*Fig. 1. The pantry is empty while the plated pear still counts as one shared meal.*

## V. Discussion and limitations

The queue records delivery order for this session. The village can still serve the first meal. Active carts can change stock independently. The interior trial covered one pear and left mixed delivery order untested.

## VI. Conclusion and next experiment

Doorway travel preserved the prepared meal. For P0 item 4, inspect one walker through a full stride and check that each planted foot stays fixed against the ground.

## References

[1] [Ledger integration](../game.js) and [room](../bakehouse.js)  
[2] [Interior test](../bakehouse.test.mjs) and [control](../smoke.mjs)

# 09 · Can two residents plant their feet and fit a saddle?

God Mode · 2026-12-14  
*Written by AI from the source, test logs and Chrome captures. Paul requested continued work along the backlog.*

**Abstract—** Two articulated adults completed a simulated 4.25-unit approach with zero measured planted-foot drift. A fixed saddle supported both builds at the same stirrup height. Live riding remains untested.

**Index Terms—** Inverse kinematics, gait, foot contact, saddle fit

## I. Objective

Replace the potter’s rigid legs. Preserve the approach to the well, maintain limb lengths and inspect walking, bending and seated poses on two builds [1].

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Numeric tests | Three.js 0.180.0 |
| Chrome, Playwright Core 1.56.1 | Visual checks | 1280 × 800 |
| Two adult rigs | Pose comparison | 0.49 or 0.46 units per leg segment |

## III. Procedure

### A. Establish the baseline

1. The earlier potter moved two rigid boxes with the body. In the project root, use `npm ci` and `make web` for a clean build. This run reused installed packages and care.wasm.
2. Model the planted ankle in world coordinates and solve the knee from the two equal segment lengths. Sample 1,201 positions per build per pose with `node residents.test.mjs` [2].

### B. Change one condition

3. The first endpoint assertion found a trailing ankle 0.265625 units behind the body. Add a half beat at each end so both boots can settle within the existing 150 ticks.
4. Run `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. In another terminal run `CAPTURE=/tmp/resident- node residents.browser.mjs`, then `node bakehouse.test.mjs` and `node smoke.mjs`. Each opens a fresh page. Inspect the three PNGs [3].

### C. Verify

5. After the browser trial, match pelvis height at the approach endpoints to standing height. Rerun `make test` and `node_modules/.bin/vite build`. Both passed with a bundle size warning during build. The final approach adjustment was checked numerically only.

## IV. Results

**TABLE I. Measured outcomes for both builds**

| Check | Result | Evidence |
|---|---|---|
| Maximum sampled stance drift | 0 world units | [2] |
| Segment length error | Below 1e-10 units | [2] |
| Boot sole and stirrup top | Both 0.45 units above ground | [2] |
| Walk, bend, saddle, pause, turn, return | Browser sequence passed | [3] |

![Two residents seated on practice saddles with boots on stirrups](10-residents-saddle.png)

*Fig. 1. The turned view exposes the bent knees and boot placement on the stationary stands.*

## V. Discussion and limitations

The sampled poses showed no obvious clipping. The numeric checks cover leg lengths, lateral knee clearance and sole height. They do not detect every mesh intersection. The comparison view uses moving ground marks. Only the potter uses the new rig in the village.

## VI. Conclusion and next experiment

The fixed stand supports both builds. Start P0 item 5 by offering grooming, pausing input and recording whether a horse returns voluntarily and retains familiarity on a repeat visit.

## References

[1] [Resident rig](../residents.js) and [village integration](../game.js)  
[2] [Motion checks](../residents.test.mjs)  
[3] [Browser sequence](../residents.browser.mjs)

# 10 · Will Fern return after grooming and carry both riders?

God Mode · 2026-12-15  
*Written by AI from the implementation, numeric checks and Chrome trials. Paul requested continued implementation.*

**Abstract—** Grooming triggered a timed return without another command. Familiarity stayed at 3/3 on re-entry. Both residents rode the ring and dismounted after a halt. The trial measured a scripted interaction in one browser session.

**Index Terms—** Horse care, familiarity, riding, stirrup alignment

## I. Objective

Keep tack unavailable until a return, preserve familiarity across village visits and check boots and knees on a walking mount [1].

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Simulation | 60 updates per second in test |
| Three.js 0.180.0, Vite 7.3.8 | Ring | Two resident builds |
| Playwright Core 1.56.1, Chrome | UI trial | Fresh 1280 × 800 page |

## III. Procedure

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. This trial reused installed packages and care.wasm.
2. Run `make test`. Attempt early grooming, tack and riding. Wait ten simulated seconds. Then pet and wait five seconds [2].

### B. Change one condition

3. Groom once. Sample at two, five and seven seconds. Check that an early bridle attempt fails and that walking prevents dismounting.
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/fern-track- node stable.browser.mjs` in another terminal [3]. Revisit through Village, fit tack, ride, halt and dismount twice with different riders. Reset and re-enter.

### C. Verify

5. The original outside camera put trees between rider and viewer. Move inside the ring and push trees back. Repeat with `node residents.browser.mjs`, `node bakehouse.test.mjs` and `node smoke.mjs` for regressions. The second framing clipped the track foreground. Reduce the near distance from 5.55 to 4.65. A narrow strip remained. Repeat at 3.4 with the capture prefix `/tmp/fern-edge-`.

## IV. Results

**TABLE I. Care and riding observations**

| Condition | Observation | Evidence |
|---|---|---|
| Wait alone, then pet alone | Familiarity 0, then 1 | [2] |
| Seconds after grooming command, 2 / 5 / 7 | Away / returning / familiar | [2] |
| Revisit, then reset | 3/3, then 0/3 | [3] |
| Both builds | Sole and stirrup top at local height 1.04 | [2] |
| Controls | Two rides and dismounts passed | [3] |

![Fern walking the ring with a mounted resident](11-fern-ring.png)

*Fig. 1. The moving saddle, reins and near stirrup are visible after the camera correction.*

## V. Discussion and limitations

The return follows a timer after care. It demonstrates an unprompted transition, with no independent preference model. Leaving pauses the ring. Reload and reset clear progress. Mount and dismount switch poses immediately. The stirrup and rider share a moving parent. Numeric checks cover local reference points and the screenshots sample two poses, leaving full collision and hoof-slip testing open.

## VI. Conclusion and next experiment

The ring provides a controlled setting for both riders. For P1 item 6, reserve a lake, infield and connected trail space on the island. Compare existing settlement elevations and camera destinations before and after the change.

## References

[1] [Stable and care sequence](../stable.js) and [resident rig](../residents.js)  
[2] [Care and stirrup checks](../stable.test.mjs)  
[3] [Browser trial](../stable.browser.mjs)

# 11 · Can the island grow without moving the settlements?

God Mode · 2026-12-15  
*Written by AI from terrain comparisons and browser trials. Paul requested continued implementation.*

**Abstract—** South Cape added 4,769 non-ocean cells within the existing grid. All 67,232 elevations north of the change matched the saved terrain. The lake and oval have level corridors. Riding still takes place in the separate ring.

**Index Terms—** Terrain generation, coastline, regression testing, camera travel

## I. Objective

Reserve space for mounted travel while preserving settled terrain, the graded mountain road and existing navigation [1].

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Terrain checks | 352 × 272 cells, quarter-unit heights |
| Chrome, Playwright Core 1.56.1 | Travel trial | Fresh 1280 × 800 page |
| Original elevation CSV [1] | Control | 95,744 samples |

## III. Procedure

### A. Establish the baseline

1. In the project root use `npm ci` and `make web` for a clean build. This run reused dependencies and care.wasm. Before editing, compare the saved CSV with the generated heights divided by four. There were zero mismatches.
2. Keep the grid and all terrain north of Z = 55 fixed. Extend the southern coast around two level loops [2].

### B. Change one condition

3. Run `make test`. The first blend submerged 11 existing coastal cells. Keep the higher elevation in the outer transition band and repeat. Sample three radii at 720 angles for each loop. Attempt sculpting in the lake, infield and central lane [3].
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `node smoke.mjs` and `CAPTURE=/tmp/cape-view.png node cape.browser.mjs`. Reload for a fresh world.

### C. Verify

5. Widen the overview after the first capture cropped the oval. Repeat the cape browser trial, checking the four stops, stable, village and old town [4].

## IV. Results

**TABLE I. Terrain comparison [3]**

| Measure | Cells |
|---|---:|
| Unchanged north of expansion | 67,232 |
| Ocean converted to non-ocean | 4,769 |
| Non-ocean lost after correction | 0 |
| Lake surface | 1,045 |

![South Cape with Willow Lake, the central lane, stable and grass oval](12-south-cape.png)

*Fig. 1. The overview shows the reserved paths and striped infield south of the farms.*

## V. Discussion and limitations

The lake is a colored surface in the elevation grid. The sampled lanes were level, but the checks omit hoof placement, obstacles and rider turning clearance. The travel trial covers selected destinations. The baseline CSV remains unchanged for future comparisons.

## VI. Conclusion and next experiment

For P1 item 7, place Fern on the cape and walk from the stable to a lookout and shore. Check the path for terrain gaps and collisions before increasing speed.

## References

[1] [Baseline CSV](caldera-keep-heights.csv)  
[2] [Cape layout](../cape.js) and [terrain](../terrain.js)  
[3] [Terrain tests](../terrain.test.mjs)  
[4] [Travel test](../cape.browser.mjs)

# 12 · Can Fern reach the shore and return on level ground?

God Mode · 2026-12-15 · Baseline 743517b
*Written by AI from numeric and browser trials. Paul requested a local commit and continued implementation.*

**Abstract—** Fern completed a guided 63.675-unit trail to Willow Lake and back. Four simulated traversals kept hoof targets on level terrain. The browser trial included one speed change and a return to the ring.

**Index Terms—** Gait, stance, terrain, trail riding

## I. Objective

Connect the stable, lookout and dock. Test level footing and clearance on turns before starting the racecourse.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | Motion checks | 60 samples per simulated second |
| Three.js 0.180.0, Playwright Core 1.56.1 | Chrome trial | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. The project had no local Git history. Save the working game as 743517b. At that point Fern rode only in the ring.
2. From the project root use `npm ci` and `make web` on a clean checkout. This run reused installed packages and care.wasm.

### B. Change one condition

3. Put the existing horse on a distance-sampled curve. Anchor planted hooves in world coordinates. Run `make test` to traverse both ways at 1.65 and 4.6 units per second [1].
4. Run `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately `CAPTURE=/tmp/ride- node riding.browser.mjs`. The fresh page starts with no familiarity [2].

### C. Verify

5. Walk, halt, canter past the lookout, stop at shore, reverse, return and dismount. Inspect the two captures. Reload to reset.

## IV. Results

**TABLE I. Four simulated traversals [1]**

| Measure | Observation |
|---|---:|
| Ground elevation under sampled hooves | 0 |
| Maximum stance drift per sample | Below 2 × 10⁻¹² units |
| Maximum heading change per sample | 0.0397 radians |
| Minimum distance to tested tree or lookout center | 4.11 units |

![Mounted rider passing the timber lookout](13-willow-trail.png)

*Fig. 1. Fern canters past the lookout at 39 displayed units from the stable.*

## V. Discussion and limitations

The browser completed the return and dismount. The numeric tests measure targets during steady movement and center distances. They omit mesh intersections, instant reversals and transitions between speeds. The player controls pace and direction along a fixed line.

## VI. Conclusion and next experiment

The approach supports a guided ride. For P1 item 8, time one complete circuit and reject a finish with a missing gate.

## References

[1] [Trail geometry](../riding.js) and [motion checks](../riding.test.mjs)
[2] [Browser trial](../riding.browser.mjs)

# 13 · Can the grass oval reject a skipped checkpoint?

God Mode · 2026-12-15 · Trail revision f6953a9
*Written by AI from the timing tests and Chrome run. Paul requested continued backlog work.*

**Abstract—** Five invalid crossing sequences failed. Two valid simulated laps matched calculated times including a deliberate halt. A guided line controls the route, so the negative cases were injected into the gate logic.

**Index Terms—** Race timing, gate order, regression testing

## I. Objective

Start timing on movement, include stationary time after the start and require three ordered gates before the finish.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Numeric trials | 60 Hz during travel |
| Playwright Core 1.56.1 | Chrome trial | 1280 × 800 |
| Oval [1] | Control distance | Two 20-unit straights and two radius-16 semicircles |

## III. Procedure

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. This run used existing packages and care.wasm. The previous trail stopped at its endpoints without timing.
2. Run `node oval.test.mjs`. Wait five seconds before moving, travel for a quarter second, halt for two seconds and resume at the same speed. Compare with (40 + 32π) / speed + 2 [2].

### B. Change one condition

3. Feed the gate checker sequences 2, 1–3, 1–2–4, 1–1 and 4 on fresh laps. Gate 4 denotes the finish.
4. Run `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately `CAPTURE=/tmp/oval-final.png node oval.browser.mjs` for the uninterrupted canter [3].

### C. Verify

5. Check gate counts, lap time, restart at zero and return to ring. Run `make test` and `node_modules/.bin/vite build`. Both passed. Vite retained its bundle size warning.

## IV. Results

**TABLE I. Lap checks [2]**

| Condition | Result |
|---|---:|
| Walk with halt | 87.1703 s |
| Canter with halt | 32.5502 s |
| Invalid sequences rejected | 5 of 5 |
| Maximum adjacent planted hoof target drift | Below 8 × 10⁻¹⁴ units |

![Mounted finish on the grass oval](14-oval-finish.png)

*Fig. 1. The finish display records 30.55 seconds for the uninterrupted canter after all three gates.*

## V. Discussion and limitations

The timer uses simulation time. A slower browser can take longer in real time. Players choose speed along a fixed path. Free steering, competitors and physical gate collisions remain outside this trial.

## VI. Conclusion and next experiment

For P1 item 9, mark lake landmarks and run one complete lap each way before adding competitors.

## References

[1] [Oval model](../oval.js)
[2] [Timing checks](../oval.test.mjs)
[3] [Browser trial](../oval.browser.mjs)

# 14 · Does reversing the Willow Lake course reverse the landmark order?

God Mode · 2026-12-15 · Baseline c4487ab
*Written by AI from simulation and Chrome trials. Paul requested the two-way lake race and a local commit.*

**Abstract—** Two simulated laps of the 162.259-unit lake course reached the same pier in 35.27 seconds at a constant canter. The landmarks reversed order and eight invalid crossing sequences failed. The trial used a guided path without competitors.

**Index Terms—** Arc length, checkpoint validation, route reversal

## I. Objective

Keep the start at South pier, reverse the physical order of the gates and require all three before accepting a finish.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Simulation | 60 steps per second |
| Three.js 0.180.0, Playwright Core 1.56.1 | Browser trial | Chrome at 1280 × 800 |
| Lake trail [1] | Distance model | Ellipse with 4,096 arc samples |

## III. Procedure

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` for a clean checkout. This run reused installed packages and care.wasm. The earlier oval supported one direction.
2. Keep the oval timer and vary route length and crossing order. Run `make test`. Compare each crossing position with the three fixed landmarks [2].

### B. Change one condition

3. Repeat at 4.6 units per second in reverse. In each direction try a skipped first gate, duplicate first gate, early finish after two gates and immediate finish.
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. In another terminal run `CAPTURE=/tmp/willow- node lake.browser.mjs` and `node oval.browser.mjs` [3].

### C. Verify

5. Check the HUD for each landmark and both finishes, restart and dismount. Reload for another trial. Run `node_modules/.bin/vite build`. The build passed with a chunk size warning.

## IV. Results

**TABLE I. Observed gate order and simulated elapsed time**

| Direction | Gate order | Time |
|---|---|---:|
| Clockwise | Beacon tower, Sail club, Market stalls | 35.27 s |
| Counterclockwise | Market stalls, Sail club, Beacon tower | 35.27 s |

![Fern at the red and white beacon on Willow Lake](15-willow-beacon.png)

*Fig. 1. The clockwise rider has passed gate 1 and the HUD names Sail club as the next stop.*

## V. Discussion and limitations

Matching times follow from using the same distance and speed in both directions. The tests independently identify physical gates by position. Invalid orders are injected into the gate logic because guided steering keeps the rider on course.

## VI. Conclusion and next experiment

Chrome completed both directions at 35.27 s each. The oval control finished at 30.55 s. Next animate mounting and dismounting, measure gait changes and check rider clearance over a lap.

## References

[1] [Lake geometry and scenery](../lake.js)
[2] [Motion and gate checks](../lake.test.mjs)
[3] [Browser trial](../lake.browser.mjs)

# 15 · Can both riders step into the saddle and change pace smoothly?

God Mode · 2026-12-15 · Baseline adec2f4
*Written by AI from pose samples and Chrome captures. Paul requested continued backlog work.*

**Abstract—** Each rider completed a lake simulation with 16 gait changes. The initial instantaneous switch displaced some planted targets by up to 0.807 units. Staggered swings reduced measured drift between consecutive planted samples below 10⁻¹² units. Browser captures show the new mounting block and leg swing.

**Index Terms—** Mounting, inverse kinematics, hoof contact

## I. Objective

Replace the immediate rider swap with a reversible step from a mounting block. Keep boot and knee targets clear during timed travel.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0, macOS arm64 | Pose sampling | 1,001 poses per build |
| Chrome and Playwright Core 1.56.1 | UI checks | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. This run reused dependencies and care.wasm.
2. Before editing, compare walking and cantering targets at each tenth of a unit from 0 to below 162 on the clockwise course. The maximum difference for a foot planted in both poses was 0.80652 units.

### B. Change one condition

3. Interpolate the moving feet through staggered swings. Animate the rider over 2.2 seconds in each direction. Early knee projection flipped abruptly during the swing. Bias the bend toward the outside of the horse and check adjacent samples [1].
4. Run `make test`. Alternate pace every ten units starting at five. Compare adjacent planted samples, boot height and knee clearance on one lap per rider [2].

### C. Verify

5. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Separately run `CAPTURE=/tmp/fern-step- node stable.browser.mjs` and `node lake.browser.mjs`. Reload for a fresh care sequence.

## IV. Results

**TABLE I. Sampled lap measurements**

| Build | Changes | Maximum planted drift | Minimum lateral knee margin |
|---|---:|---:|---:|
| 1 | 16 | 7.82 × 10⁻¹⁴ | 0.009 units |
| 2 | 16 | 7.82 × 10⁻¹⁴ | 0.009 units |

![Rider swinging a boot over Fern above the block](16-mount.png)

*Fig. 1. The left boot is supported by the stirrup while the other leg clears the saddle.*

## V. Discussion and limitations

The initial comparison sampled two independent poses at identical positions. The final test samples moving trajectories and excludes feet in swing. The knee margin uses a cylindrical barrel approximation. These checks do not establish full mesh clearance or cover every abrupt halt.

## VI. Conclusion and next experiment

Both Chrome mounting sequences passed and each lake direction again finished in 35.27 seconds. Next use the care event format to distinguish opening a route from drinking, then test the shepherd demonstration and unprompted potter encounter.

## References

[1] [Mount trajectory](../mount.js) and [gait changes](../riding.js)
[2] [Pose and lap checks](../mount.test.mjs) and [stable trial](../stable.browser.mjs)

# 16 · Can we distinguish a cleared path from relief?

God Mode · 2026-12-15 · Baseline 8b35b2b
*Written by AI from the care proposal, event tests and Chrome trial. Paul requested continued backlog implementation.*

**Abstract—** A shepherd opened a path and Billy drank. Chrome then moved the potter’s obstacle without an on-screen instruction. Five ordered records separated the interventions and outcomes. Human understanding remains untested.

**Index Terms—** Care, attribution, inspection, transfer study

## I. Objective

Implement the demonstration and trial in [1]. Prevent duplicate relief credit and preserve the first interaction.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Logging checks | JSON Lines |
| Chrome, Playwright Core 1.56.1 | Scripted drag | 1280 × 800, 60 simulation ticks/s |

## III. Procedure

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` on a clean checkout. The experiment reused packages and care.wasm.
2. Run `make test` with blocked and hydrated controls. Attempt to finish a single opportunity twice. Check first-action retention [2].

### B. Change one condition

3. Run `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately `CAPTURE=/tmp/shepherd-final.png node care.browser.mjs`. Use a fresh page.
4. The first demonstration rolled the stone into the fence. Move it sideways before rolling it down the pasture. The initial drag missed the target and timed out. Recalculate the village projection and drag from (499, 425) to (505, 546).

### C. Verify

5. Confirm that the instruction area is empty on arrival. Check relief, helper and downloaded action order. Run `node smoke.mjs` to check the harvest path [3].

## IV. Results

**TABLE I. Scripted sequence**

| Records | Observed actions |
|---|---|
| 1–2 | Shepherd opens route, Billy drinks |
| 3 | First canvas action hits the stone |
| 4–5 | Player opens route, potter drinks |

![Billy at the trough with the shepherd and the cleared stone](17-shepherd.png)

*Fig. 1. Billy has finished drinking. The stone rests beside the fence.*

## V. Discussion and limitations

The script cleared the route in 2.5 simulation seconds including its initial wait. Coordinates were supplied. This cannot measure unprompted human performance or explanations. The log stays in memory until export, reset or reload.

## VI. Conclusion and next experiment

The mechanics and export passed. Keep the five-player study open. Next trace one blocked supply through home, workplace and village inspection.

## References

[1] [Study design](care.md)
[2] [Event model](../care.js) and [tests](../care.test.mjs)
[3] [Browser trial](../care.browser.mjs)

# 17 · Does a village shortage trace back to the blocked well?

God Mode · 2026-12-15 · Baseline 0609391
*Written by AI from the inspection model and Chrome trial. Paul requested continued backlog work.*

**Abstract—** The panel linked the potter’s household to a full but inaccessible well. The count stayed at one while drinking and reached zero on relief. Water tracking covers one resident.

**Index Terms—** Village inspection, water access, shared stock

## I. Objective

Trace the same need through village totals, a household and its workplace. Preserve shared meal totals during preparation.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node 26.15.0 | State checks | Five homes, three cart routes |
| Playwright Core 1.56.1 | UI test | Chrome, 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Use `npm ci` and `make web` in a clean checkout. This run reused the installed dependencies and care.wasm.
2. Run `make test`. Compare blocked, drinking and relieved fixtures. In the meal fixture one plated meal should leave zero in the pantry [1].

### B. Change one condition

3. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. In another terminal run `CAPTURE=/tmp/god-village.png node inspection.browser.mjs`.
4. On a fresh page inspect Village totals, select Trace water and drag the stone clear. Wait for drinking to finish and reopen the panel. Check Pottery on the house tour [2].

### C. Verify

5. Run `node bakehouse.test.mjs` and `node care.browser.mjs` on fresh pages. Both passed. The production build passed with a bundle size warning.

## IV. Results

**TABLE I. One tracked resident [1], [2]**

| Condition | Unmet needs | Work |
|---|---:|---|
| Blocked path | 1 | Waiting for water |
| Drinking fixture | 1 | Waiting for completion |
| Drink complete | 0 | One vessel made |

![Village totals beside the potter’s blocked route](18-village-totals.png)

*Fig. 1. The panel identifies the Pottery shortage and shows current shared stock before intervention.*

## V. Discussion and limitations

The summary reads the same supply and movement state as the game. The five homes are associated with workplaces for inspection. The loft has no production record and the other households have no simulated thirst. The water result cannot be extrapolated to the whole population.

## VI. Conclusion and next experiment

The inspection traced a single shortage through resolution. Next compare grass recovery and reachable water in a shared pasture before and after grazing rotation.

## References

[1] [Village summary](../inspection.js) and [fixtures](../inspection.test.mjs)
[2] [Browser test](../inspection.browser.mjs)

# 18 · What information makes a racing decision possible?

God Mode · 2026-12-15 · Baseline 60254b5
*Written by AI from game manuals, design guidance and local trials. Paul requested racing research, implementation and recurring updates.*

**Abstract—** A finite sprint and race display reduced one simulated lake lap from 35.27 to 33.21 seconds. The design exposes energy, remaining distance and split comparisons. This establishes a performance effect. Player enjoyment remains an open question.

**Index Terms—** Racing, pacing, interface design, accessibility

## I. Objective

Give the rider a reason to decide when to increase pace and enough information to review that choice. The earlier fastest strategy was simply to select Canter.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Rival Stars Horse Racing guide [1] | Distinct horse attributes | Speed, sprint energy, acceleration and position preferences |
| Pocket Card Jockey manual [2] | Finish decisions | Progress, position and finite stamina shown together |
| Xbox Accessibility Guideline 103 [3] | Visual cues | Give color a second signifier |
| Node 26.15.0, Chrome and Playwright Core 1.56.1 | Local comparison | 60 simulation steps per second and 1280 × 800 capture |

## III. Procedure

### A. Establish the baseline

1. Use the project root. For a fresh install run `npm ci` and `make web`. The local run reused dependencies and care.wasm. Run `node pace.test.mjs` for the canter control, opening sprint and slower repeat.
2. Keep the route and gate order fixed. Separating reserve from speed [1] lets Fern accelerate briefly. Showing reserve beside distance [2] lets the player compare that cost with the remaining course.

### B. Change one condition

3. Start at 100 energy. Increase speed from 4.6 to 6.5 units per second for five seconds, then return to canter. Require 40 points to sprint again. These are prototype settings. Replace the farm counts during races with labeled progress bars and text [3].
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Separately run `CAPTURE=/tmp/pace-hud.png node pace.browser.mjs` [4].

### C. Verify

5. Verify exhaustion, disabled sprint, three gates, best time, restart and dismount. Check that the two lake directions and oval keep separate records. Reload to clear them.

## IV. Results

**TABLE I. Simulated seconds per lap [4]**

| Route | Canter | One opening sprint |
|---|---:|---:|
| Grass oval | 30.55 | 28.48 |
| Lake clockwise | 35.27 | 33.21 |
| Lake counterclockwise | 35.27 | 33.21 |

![Fern passing the beacon with energy recovering and distance remaining](19-race-pace.png)

*Fig. 1. Chrome shows 121 units left, 8% energy and the 40% recovery target. The clockwise browser finish was 33.21 seconds.*

## V. Discussion and limitations

A good race should let a player anticipate a tradeoff, feel a consequence and see where a retry could improve. Energy and remaining distance support anticipation. Gate comparisons locate time gained or lost. This is a design hypothesis based on documentation, not player research. No rival position exists in these solo trials.

An isolated sprint of fixed duration saves the same time anywhere it fits. Early use also earns more recovery. That bias limits strategy. A useful next comparison is whether different corner and straight demands make saving energy worthwhile. Keep controls legible with one glance and leave the horse unobstructed.

## VI. Conclusion and next experiment

Ask first-time riders to predict when Sprint will return and identify the split they could improve. Compare an early burst with a saved finish before introducing a rival.

## References

[1] [PikPok, Rival Stars Horse Racing breeding guide](https://www.rivalstarshorseracing.com/breeding-guide)
[2] [Nintendo, Pocket Card Jockey manual, Homestretch](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF_MIN/manual-3DS-pocket-card-jockey-en?_a=DATAg1AAZAA0#page=47)
[3] [Microsoft, Xbox Accessibility Guideline 103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103)
[4] [Pacing rules](../pace.js), [numeric comparisons](../pace.test.mjs) and [browser test](../pace.browser.mjs)

# 19 · Can resting grass prevent a feed shortage?

God Mode · 2026-12-15 · Baseline 576a16f
*Written by AI from deterministic grazing tests and a Chrome trial. Paul requested implementation and lab reports.*

**Abstract—** Billy and two sheep ran short by 44 feed points over six days in one paddock. Alternating paddocks removed the deficit over the same interval. With five sheep, two animals lacked water even with an open trough.

**Index Terms—** Pasture rotation, regrowth, crowding, water access

## I. Objective

Separate the effects of available grass and trough capacity while preserving Billy’s original care demonstration.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Calculation | Two 100-point paddocks |
| Playwright Core 1.56.1 | Chrome trial | Fresh 1280 × 800 page |
| Prototype rules [1] | Daily demand | 8 points per animal, 16 restored on resting side, 4 drinking places |

## III. Procedure

### A. Establish the baseline

1. Use the project root. For a fresh checkout run `npm ci` and `make web`. This run reused installed dependencies and care.wasm.
2. Run `make test`. Graze three animals on the west side for six days [2].

### B. Change one condition

3. Repeat with daily rotation. In a separate fixture add three sheep. Compare open and closed water access.
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately run `CAPTURE=/tmp/billy-graze.png node grazing.browser.mjs`. The UI trial uses six animals for three days and closes the trough on day two.

### C. Verify

5. Revisit the pasture and check the preserved counts. Select Start over to restore both fields. Run `node care.browser.mjs` to check the original transfer trial [3].

## IV. Results

**TABLE I. Simulation results [2]**

| Six-day condition | West remaining | East remaining | Unmet feed |
|---|---:|---:|---:|
| Fixed west | 0 | 100 | 44 |
| Daily rotation | 76 | 60 | 0 |

![Billy and five sheep in the east paddock after rotation](20-shared-pasture.png)

*Fig. 1. At the start of day four the resting west side has recovered to 20 points. The east side holds 52. Two of six animals exceed the open trough capacity.*

## V. Discussion and limitations

This is a separate, day-stepped experiment. Water access is counted in aggregate. No individual queues or persistent dehydration are modeled. Six days of rotation do not prove sustainability. Daily consumption exceeds daily regrowth.

## VI. Conclusion and next experiment

The short trial supports rotation under these settings. Compare early and late race sprints next, then return to land shaping and conservation.

## References

[1] [Pasture rules and rendering](../grazing.js)
[2] [Six-day comparison](../grazing.test.mjs)
[3] [Browser checks](../grazing.browser.mjs)

# 20 · Where should Fern sprint?

God Mode · 2026-12-15 · Baseline 7a2c259
*Written by AI from pacing simulations and browser checks. Paul requested continued implementation and racing interface research.*

**Abstract—** A single sprint on the oval’s long straight beat a sprint into a tight bend by 0.64 seconds. On Willow Lake the difference was 1.03 seconds in both directions. Saving a burst for the finish tied the opening burst on these symmetric courses.

**Index Terms—** Energy cost, timing, course geometry, racing interface

## I. Objective

Test whether sprint placement changes a lap time without changing speed or total starting energy. Tell riders where the next cost change occurs.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Simulation | 30, 60 and 120 steps/s |
| Chrome and Playwright Core 1.56.1 | Browser checks | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Use the project root. On a fresh checkout run `npm ci` and `make web`. This trial reused installed dependencies and care.wasm.
2. At baseline, canter at 4.6 units/s and switch to Sprint once at distances 0, 12, 60.27 or 108. Each oval time was 28.485 seconds at 60 steps/s.

### B. Change one condition

3. Increase energy use from 20 to 40 points/s on the oval semicircles and the two tighter lake quarters. Split the time step at boundaries. The HUD names the section and distance to its end [1].
4. Run `node pace.test.mjs`. Sprint once at the start, first tight turn, opposite straight or gentle arc, or a point calculated to exhaust energy at the finish. Repeat at three step rates [2].

### C. Verify

5. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately run `CAPTURE=/tmp/pace-turn.png node pace.browser.mjs`. Reload to clear records.

## IV. Results

**TABLE I. One-sprint lap times in simulation seconds**

| Course | Opening | Tight turn | Opposite straight or gentle arc | Finish |
|---|---:|---:|---:|---:|
| Oval | 29.20 | 29.52 | 28.88 | 29.20 |
| Lake clockwise | 33.60 | 34.24 | 33.21 | 33.60 |
| Lake counterclockwise | 33.60 | 34.24 | 33.21 | 33.60 |

![Fern leaving the beacon gate with the course and recovery indicators](21-turn-cost.png)

*Fig. 1. The display separates remaining lap distance from distance until the bend ends.*

## V. Discussion and limitations

Chrome verified the double-cost cue, automatic recovery, 33.60-second lake finish and restart. The build passed with a bundle size warning. Times matched within 10⁻⁸ seconds across the tested rates. A longer low-cost section makes a burst last longer. Timing at the finish alone gave no advantage. The rule is a game design choice, and the trial did not test repeated bursts or human preferences.

## VI. Conclusion and next experiment

Keep the rider comprehension test open. Next implement a terrain fixture with conserved stones and water and compare runoff before and after tilling.

## References

[1] [Pacing rules](../pace.js)
[2] [Timing fixtures](../pace.test.mjs) and [browser trial](../pace.browser.mjs)

# 21 · Does a furrow improve water delivery to the whole bed?

God Mode · 2026-12-15 · Baseline bae4e31
*Written by AI from conservation checks and browser trials. Paul requested continued implementation and lab reports.*

**Abstract—** After moving three stones, tilling increased the center cell’s water from 4.45 to 8.37 units but reduced the total for the three-cell bed from 13.22 to 8.54. The closed plot retained all 120 water units, 924 soil units and three stones.

**Index Terms—** Runoff, conservation, fixed-point simulation

## I. Objective

Test whether the same water supply can be redirected by moving solid material. Compare the intended target with its two neighbors.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 on macOS arm64 | Numeric trial | 11 × 7 sealed grid, 256 subdivisions per water unit |
| Chrome and Playwright Core 1.56.1 | UI trial | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the project root use `npm ci` and `make web` for a fresh checkout. This run reused installed packages and care.wasm. Run `make test` [1].
2. Supply the three rear cells with 40 units each. Compute downhill transfers from the previous surface and cap combined outflow at the available water. An early whole-unit trial gave unequal edge readings on a symmetric slope. Use proportional fixed-point transfers so equally low neighbors receive equal shares.

### B. Change one condition

3. Repeat 40 steps after moving each stone to the upper corner. Then lower six center cells by six units each and put three units on each neighboring bank. Reset water between runs and check totals at every step [2].
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Separately run `CAPTURE=/tmp/water-plot.png node runoff.browser.mjs` followed by `node smoke.mjs`.

### C. Verify

5. Compare the displayed front bed after each run. New plot restores the original configuration. Run `node_modules/.bin/vite build` for the production check.

## IV. Results

**TABLE I. Water after 40 transfers, in plot units [2]**

| Condition | Center | Three-cell bed including center |
|---|---:|---:|
| Original | 3.71 | 11.23 |
| Stones stacked | 4.45 | 13.22 |
| Stacked and tilled | 8.37 | 8.54 |

![Tilled plot with the stones stacked and three front crop markers](22-runoff.png)

*Fig. 1. The white center marker identifies the crop aligned with the furrow. A single water color initially obscured depth differences, so the final view darkens deeper water.*

## V. Discussion and limitations

Chrome matched all three displayed bed totals. The harvest regression and test suite passed. Vite reported a bundle size warning. The raised banks concentrate water in one cell at the expense of the adjacent crops. The result describes a fixed time in a separate sealed plot. No roots, infiltration, evaporation or crop yield are modeled. Island terrain remains unchanged.

## VI. Conclusion and next experiment

Use both target and neighboring readings when judging drainage. Next return to the orchard and trace a delivered meal to a specific source before varying worker proficiency.

## References

[1] [Flow rules](../runoff.js) and [plot rendering](../field-view.js)
[2] [Conservation checks](../runoff.test.mjs) and [browser trial](../runoff.browser.mjs)

# 22 · Can we identify the harvest behind a meal without changing the replay?

God Mode · 2026-12-15 · Baseline 4e0e4cc
*Written by AI from orchard traces and the browser trial. Paul requested continued implementation and lab reports.*

**Abstract—** The Wait run linked Ira’s day-five meal to a pear Sol picked on day two. All 48 original records matched byte for byte. A separate island test tracked a pear to the plate and excluded a pear used as fish feed.

**Index Terms—** Provenance, replay testing, food storage

## I. Objective

Preserve the eight-day control across three choices. Identify who picked each meal and when, including direct foraging and stored food.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Rust 1.100.1 on macOS arm64 | Native replay | Wait, Offer and Take |
| Chrome, Playwright Core 1.56.1 | Island UI | Fresh 1280 × 800 page |

## III. Procedure

### A. Establish the baseline

1. In the project root run `make -s compare > /tmp/pear-control.jsonl` then `cmp docs/traces.jsonl /tmp/pear-control.jsonl`. The original fixture matched [1].
2. Replace counts with ordered stores. A pear retains its identity through harvest, reserve, pantry and consumption. Preserve the existing trust and action rules.

### B. Change one condition

3. Run `make test` and `target/debug/god-mode wait --meals`. The optional trace exposes picker and eater. The default command still emits the original schema [2].
4. Run `make web` then `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Separately run `CAPTURE=/tmp/orchard-origin.png node bakehouse.test.mjs` and `node smoke.mjs`. Reset between the single and mixed harvests [3].

### C. Verify

5. Check all fruit IDs after every native day for duplication or loss. Compare all 48 records automatically. In Chrome compare the plate after leaving and returning, then feed one of two picks to fish and inspect the next delivery.

## IV. Results

**TABLE I. Wait mode meal trace**

| Pear | Picker and day | Eater and day | Via pantry |
|---|---|---|---|
| 1 | Ira, 1 | Ira, 1 | No |
| 2 | Sol, 1 | Sol, 3 | Yes |
| 3 | Sol, 2 | Ira, 5 | Yes |
| 4 | Sol, 4 | Sol, 7 | Yes |

![Tree 6 and pear 1 shown on the bakehouse plate trace](23-pear-origin.png)

*Fig. 1. The browser records the tree and pick number through plating. After reset the mixed-use trial delivered pear 2 from tree 5.*

## V. Discussion and limitations

The native and island experiments have separate clocks and identifiers. The island removes the highest visible bunch and uses the oldest basket item first. It does not propagate feed identity through later fish harvests. Tests and production build passed with the existing bundle size warning.

## VI. Conclusion and next experiment

Tracing preserved the control. Next compare one-day and two-day lantern completion at skill four with unchanged hunger rules.

## References

[1] [Baseline replay](traces.jsonl)
[2] [Native simulation](../src/lib.rs) and [replay check](../tests/orchard_replay.rs)
[3] [Bakehouse browser trial](../bakehouse.test.mjs)

# 23 · What does skill four change at the lantern bench?

God Mode · 2026-12-15 · Baseline 4335785
*Written by AI from Rust, WebAssembly and Chrome trials. Paul requested continued implementation and lab reports.*

**Abstract—** After four workdays, reducing the next lantern to one workday added a lantern in Wait and Offer. Take stayed at one. The original replay matched exactly. All 48 workshop snapshots agreed with native runs.

**Index Terms—** Craft proficiency, replay, simulation comparison

## I. Objective

Test the skill-four idea in [1] while preserving food priorities. Present both rules side by side without spending island inventory.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Rust 1.100.1 on macOS arm64 | Native and WebAssembly runs | Three choices, two rules, eight days |
| Node 26.15.0 and Playwright Core 1.56.1 | Verification | Chrome at 1280 × 800 and 375 × 720 |

## III. Procedure

### A. Establish the baseline

1. In the project root use `npm ci` for a fresh checkout. This run reused installed packages. Run `make test` to verify the unchanged 48 resident records [2].
2. Compare `target/debug/god-mode offer` with `target/debug/god-mode offer --skilled` after `make orchard-parity`. In the new rule the fifth workday is the first eligible for faster completion.

### B. Change one condition

3. Keep the initial fruit, decision order and hunger tests fixed. Compare each resident’s energy, craft, trust and meal records daily [2]. The parity target compares lantern count, both craft values and pantry stock [3].
4. Run `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately `CAPTURE=/tmp/skill-workshop.png node orchard.browser.mjs`. Pick one pear, open the workshop and change days and choices. Reload for a fresh game.

### C. Verify

5. Confirm the basket still holds one pear, verify narrow layout and run `node bakehouse.test.mjs`. Both browser trials passed. The Vite build passed with a bundle size warning.

## IV. Results

**TABLE I. Lanterns at the end of day eight**

| Mode | Original | Skilled | Ira and Sol craft |
|---|---:|---:|---|
| Wait | 3 | 4 | 6 and 0 |
| Offer | 5 | 6 | 6 and 4 |
| Take | 1 | 1 | 3 and 0 |

![Offer comparison showing five original and six skilled lanterns](23-lantern-workshop.png)

*Fig. 1. Offer on day eight. Ira has crossed the threshold and Sol has just reached it.*

## V. Discussion and limitations

Ira completes an extra lantern on day seven in Offer. Sol has no further workday after reaching four. Take gives neither resident enough practice. The comparison measures four shared readings per day across builds, not all game state. No mentor or diminishing returns were applied.

## VI. Conclusion and next experiment

The faster rule preserves the default replay. Next test whether spending two thanks on an invited mentor changes the pupil’s progress without displacing a necessary meal.

## References

[1] [Orchard design](design.md)
[2] [Rules and tests](../src/lib.rs) and [default replay](../tests/orchard_replay.rs)
[3] [Parity test](../orchard.test.mjs) and [workshop UI](../orchard.js)

# 24 · Can Sol take a lesson without giving up a meal?

God Mode · 2026-12-15 · Baseline e208ed5
*Written by AI from Rust, WebAssembly and Chrome trials. Paul requested ongoing implementation and lab reports.*

**Abstract—** In Offer, Sol ate on day three and received a lesson on day four. Spending two thanks raised Sol’s final skill from four to five and the village’s output from six to seven lanterns. The same invitation had no effect in Wait or Take.

**Index Terms—** Mentorship, resource accounting, work selection

## I. Objective

Compare skilled crafting with and without the two-thanks invitation proposed in [1]. Preserve the original replay and allow the lesson only when Sol already chooses craft work.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Rust 1.100.1 on macOS arm64 | Native simulation | Eight days, three choices, three rules |
| Node 26.15.0 and Playwright Core 1.56.1 | WebAssembly and Chrome | 1280 × 800 and 375 × 720 |

## III. Procedure

### A. Establish the baseline

1. From the project root run `npm ci` on a fresh installation. This run reused installed packages. Run `make orchard-parity` to build the native program and WebAssembly, then check 72 snapshots [2].
2. Compare `target/debug/god-mode offer --skilled` with `target/debug/god-mode offer --mentor`. Both enable the faster rule at skill four.

### B. Change one condition

3. Enable a single lesson granting one additional point. Require two earned thanks and an eligible workday. Run `make test` to compare meals, energy, trust, pantry contents, skill and costs each day [3].
4. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Separately run `CAPTURE=/tmp/sol-lesson.png node orchard.browser.mjs`. Compare days three, four and eight and both unfunded choices. Reopen the workshop to reset the invitation.

### C. Verify

5. The original replay, full suite and Chrome checks passed. The Vite build passed with a chunk size warning. Chrome retained the one pear in the island basket.

## IV. Results

**TABLE I. Day eight with skill-based work speed**

| Choice | Lesson cost | Sol skill, solo → invited | Lanterns, solo → invited |
|---|---:|---:|---:|
| Wait | 0 | 0 → 0 | 4 → 4 |
| Offer | 2 | 4 → 5 | 6 → 7 |
| Take | 0 | 0 → 0 | 1 → 1 |

![Offer workshop comparing original, skilled and mentored lantern counts](24-mentor.png)

*Fig. 1. Offer on day eight shows five, six and seven lanterns respectively. The mentor replay has spent both thanks.*

## V. Discussion and limitations

In Offer the balance reached two on day three and fell to zero on day four. No meal changed. The additional point is a prototype assumption. The model does not charge a teacher’s time or test competing uses of thanks. The parity check compares five native readings and separately checks the expected lesson flag.

## VI. Conclusion and next experiment

A single paid lesson is feasible under Offer. Next isolate the resistance threshold and account for fruit kept in local storage after blocked access.

## References

[1] [Orchard proposal](design.md)
[2] [Workshop comparison](../orchard.test.mjs) and [browser trial](../orchard.browser.mjs)
[3] [Native rules and tests](../src/lib.rs)

# 25 · Does repeated denial change who stores the next harvest?

God Mode · 2026-12-15 · Baseline 1f373ad
*Written by AI from native and browser trials. Paul requested continued implementation.*

**Abstract—** Counting a second missed meal moved pear 8 to local storage without changing the number of meals consumed.

**Index Terms—** Resistance, provenance, food access

## I. Objective

Keep the original Take replay and compare a second refusal without a repeated trust penalty.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Rust and WebAssembly | Replay | Eight days, two rules |
| Playwright Core 1.56.1 | Chrome | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the project root run `make orchard-parity` and `target/debug/god-mode take`. Ira seeks food on days one and two.

### B. Change one condition

2. Run `target/debug/god-mode take --local --meals`. At two resistance, divert only gathered surplus to local storage [1].
3. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and separately run `STORE_CAPTURE=/tmp/god-mode-local.png node orchard.browser.mjs`. Reload to reset.

### C. Verify

4. Run `make test`. Verify fruit identity, energy and trust daily. The default replay and 16 storage snapshots passed [2].

## IV. Results

**TABLE I. Take on day six**

| Rule | Resistance | Pantry | Local |
|---|---:|---:|---:|
| Original | 1 | 1 | 0 |
| Local | 2 | 0 | 1 |

![Storage comparison on day six](25-local-store.png)

*Fig. 1. Sol stores pear 8 locally while four pears remain reserved.*

## V. Discussion and limitations

Sol ate pear 8 on day seven. Both residents can use the local store. The trial changes custody without excluding either resident or increasing meals.

## VI. Conclusion and next experiment

The comparison passed. Paul prioritized independent island trails. A day-nine storm remains open.

## References

[1] [Simulation](../src/lib.rs)
[2] [Comparison tests](../orchard.test.mjs)

# 26 · Can a resident explore the island without visiting the stable?

God Mode · 2026-12-15 · Baseline 6147361
*AI development record from code, test runs and a Chrome capture. Paul requested island trails alongside the horse area.*

**Abstract—** A network of guided footpaths reached 12 stops from Old town. All 24 directed trips passed sampled movement checks. Chrome verified a return to town, a map pause and access to the stable. Scenery clearance still needs visual review along the longer paths.

**Index Terms—** walking, route graph, terrain, navigation

## I. Objective

Reach the summit, lake and village on foot, reverse course and retain access to Fern.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route checks | Original island terrain |
| Vite 7.3.8 and Chrome | Interactive check | Playwright, 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `git show 6147361:game.js | grep "South cape"`. The island menu offered the cape. There was no walking network.

### B. Change one condition

2. Link signposts on existing terrain and follow a resident with the island camera [1]. Sampling the summit at 0.05 world unit intervals revealed a 1.75 unit jump. A short local smoothing window still left a 0.65 unit change during one tick. Apply forward and backward grade limits to the whole climb.
3. In Chrome a goat animation variable shadowed the journey state. Rename it and target the visible title separately from the hidden town marker. The bridge capture then showed disconnected path ends. Add sloped planks and repeat.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. From another shell run `CAPTURE=/tmp/walk.png node walks.browser.mjs && node smoke.mjs`. Each browser script opens a fresh page [2], [3].

## IV. Results

**TABLE I. Route and browser checks**

| Condition | Observation | Evidence |
|---|---|---|
| Walk at 0.04 s ticks | 24 trips completed with successive elevation changes below 0.35 world units | [1] |
| Browser navigation | Six stops counted including skipped legs. Distance display held while the map was open | [2] |
| Return to other activities | Stable opened and village delivery passed | [2], [3] |

![Resident beside the Spring bridge sign with two destinations and map controls](26-spring-walk.png)

*Fig. 1. The second visited stop offers Old town and Rice terraces. Planks connect the crossing to both banks.*

## V. Discussion and limitations

The route checks cover position and arrival. They do not measure foot contact, camera occlusion or every tree along the route. The build passed with a chunk size warning.

## VI. Conclusion and next experiment

Guided travel works independently of horse care. The P1 visual check will follow the summit and lakeshore on a narrow screen and record any point where scenery hides the walker.

## References

[1] [Route model](../walks.js) and [movement checks](../walks.test.mjs)
[2] [Browser journey](../walks.browser.mjs)
[3] [Village smoke test](../smoke.mjs)

# 27 · Can local geology determine what repairs a rice terrace?

God Mode · 2026-12-15 · Baseline 8186ca2
*AI development record from source comparisons, USGS and FAO literature, automated checks and Chrome captures. Paul proposed the caldera, mineral constraints and curving farm roads.*

**Abstract—** A volcanic basin replaced the western peak. Three finite deposits supplied three sluice repairs through a foundry and tin trade. All 24 guided walks still passed. The restored fields indicate repair state, with water transport left for a separate experiment.

**Index Terms—** caldera, skarn, porphyry, Bézier curves, rice irrigation

## I. Objective

Test whether host-specific mines can sustain a visible island task while preserving village and riding access. Require three repairs from finite stocks, no free crafting and a traversable climb.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 and Vite 7.3.8 | Terrain and build | 352 × 272 columns |
| Chrome and Playwright | Interaction | 1280 × 800, fresh game |
| Geological references [1] | Select deposit associations | Fictional eroded arc with carbonate basement |

## III. Procedure

### A. Establish the baseline

1. In the repository run `git show 8186ca2:terrain.js | grep -E 'summit|2400'`. The old trail converged on a central peak. Retain the historical CSV for comparison outside the volcanic district and cape.

### B. Change one condition

2. Replace the peak with an uneven rim and lower floor. Carve seven cubic segments and separate their grades from the three level beds. Map a porphyry stock, carbonate contact and fracture [1, 2].
3. The walking check found a negative elevation. The terrain carver expected horizontal coordinates before elevation. Reorder the arguments explicitly. A first capture showed trees in a paddy, so exclude the approach from pine placement.
4. Start with empty stores. Exchange one electrum lot for one tin shipment per repair. Two copper lots supply each casting. Smelt an iron lot for each gate. These are abstract batches.

### C. Verify

5. Run `make test` and `node_modules/.bin/vite build`. Serve with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/caldera.png node geology.browser.mjs && node walks.browser.mjs && node smoke.mjs`. Repeat after the tree fix. Reset restores stocks and dry beds.

## IV. Results

**TABLE I. Terrain and repair outcomes**

| Condition | Observation | Evidence |
|---|---|---|
| Rim endpoint and basin center | 21 and 7.25 world units | [2] |
| Paddy surfaces | 4.5, 10.5 and 16.5 world units | [3] |
| Baseline outside the two change regions | 59,676 matching columns | [3] |
| Three repairs | Six copper, three iron and three electrum lots used. Copper exhausted and reset passed | [3, 4] |
| Access | 24 directed walks, stable entry and village delivery passed | [5] |

![All three restored rice plots along the caldera switchbacks with the foundry panel open](27-rice.png)

*Fig. 1. The three irrigated plots sit between successive bends. The older lowland fields remain below.*

## V. Discussion and limitations

The host checks confirm the authored geology. They do not predict real deposits. Tin arrives by trade. The visible crop change is immediate. The simulation omits water volume, harvest delay and hauling. Most changes are in the western district. The build retained its large chunk warning.

## VI. Conclusion and next experiment

The mines supply enough material to restore the three plots. Next, compare a blocked gate with the restored cascade and reconcile inflow, retained water and spill at each level.

## References

[1] [Geological sources and assumptions](geology.md)
[2] [Geological model](../geology.js) and [terrain](../terrain.js)
[3] [Terrain and material checks](../terrain.test.mjs)
[4] [Browser repair sequence](../geology.browser.mjs)
[5] [Walking checks](../walks.test.mjs), [stable entry](../walks.browser.mjs) and [delivery](../smoke.mjs)

# 28 · Can a blocked gate starve lower rice beds?

God Mode · 2026-12-15 · Baseline 233cb6e
*AI record of controlled water releases and a browser harvest.*

**Abstract—** Three equal releases retained nine units with open gates and three with the middle gate closed. A separate browser run reopened the gate and supplied three meals. Release volumes are abstract.

**Index Terms—** irrigation, water balance, rice, pantry

## I. Objective

Conserve released water and keep the meal ledger synchronized with harvested rice.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Budget | Three empty beds of capacity three |
| Chrome and Vite 7.3.8 | Meal trace | Fresh 1280 × 800 game |

## III. Procedure

### A. Establish the baseline

1. Run `git show 233cb6e:mines.js` in the project root. Repairs alone made crops visible.

### B. Change one condition

2. Start two repaired cascades. Close the middle gate in one. Release four units three times in each and check stored, used and spilled water after each release [1].

### C. Verify

3. Run `make test` and `node_modules/.bin/vite build`. On a fresh Vite server at port 4173 run `CAPTURE=/tmp/cascade.png node geology.browser.mjs && node walks.browser.mjs && node smoke.mjs`. In this separate run reopen after one pulse [2].

## IV. Results

**TABLE I. Twelve units supplied**

| Condition | Upper, middle, lower | Spill |
|---|---|---|
| Open | 3, 3, 3 | 3 |
| Blocked | 3, 0, 0 | 9 |
| Reopened after one release | 3, 3, 3 | 3 |

![Filled terraces and the spring water budget before harvesting](28-cascade.png)

*Fig. 1. Nine units are held before harvest. Chrome verified three meals and two remaining after serving the first rice plate.*

## V. Discussion and limitations

Partial delivery leaves unharvested beds intact. The spring is manually supplied and growth is immediate. Tests and build passed with the existing chunk warning.

## VI. Conclusion and next experiment

The gates now control production. Next measure mountain lake storage and southern outflow under changing rain.

## References

[1] [Balance tests](../irrigation.test.mjs)
[2] [Browser checks](../geology.browser.mjs)

# 29 · Can a larger range retain water and drain mostly south?

God Mode · 2026-12-15 · Baseline ff7ece0
*AI record from terrain sampling, simulations and browser captures. Paul proposed the range, windward weather, hillside city and flooded caldera.*

**Abstract—** Northern land at least 15 units above town increased from 5,211 to 20,864 cells. In 120 simulated seconds the two southbound rivers carried 92.4% of outflow. Terrain constrains the weather and lake outlines. Channels are authored.

**Index Terms—** orographic rain, caldera, runoff, hillside

## I. Objective

Measure the requested fourfold expansion by highland area. Preserve roads and homes while adding weather, lake storage and a dry caldera rim.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and water balances | 352 × 272 cells |
| Chrome and Vite 7.3.8 | Interaction | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the project root on ff7ece0 count quarter-height samples at least 60 in rows north of z = −26. The original range had 5,211 qualifying cells. Use the same bounds for both trials [1].

### B. Change one condition

2. Extend the northern uplift. Let moist air move north and measure rise across eight cells [2, 3]. Fill three lake stores and release a fraction each tick. A centerline check missed disconnected diagonal rows. Widen each tight bend to overlap its neighbor.
3. Separately lift the city, level its building footprints and adjust streets and residents. Flood the connected crater from its center. An 18-unit trial escaped the rim. Select 16.5 and protect banks [4].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/ node mountains.browser.mjs && node geology.browser.mjs && node walks.browser.mjs && node smoke.mjs`. Test 1,200 automatic steps of 0.1 seconds, then six dry seconds. Inspect the lake and city views separately [5].

## IV. Results

**TABLE I. Geographic checks**

| Condition | Observation | Evidence |
|---|---|---|
| Northern footprint | 4.004 times baseline | [1] |
| Outflow | 92.4% south, all three channels connected, discharge declined after clearing | [1] |
| Caldera | 1,257 cells, no road or mine overlap | [1, 4] |
| City | 80 home centers matched pads. Courthouse 10 units, library 3.5 | [1] |

![Windward mist and rivers on the new northern range](29-range.png)

*Fig. 1. The rain control exposes mist along rising terrain. The enclosed blue basin west of center is Crater Lake.*

## V. Discussion and limitations

The percentage is specific to this weather cycle and the selected channels. Condensation and storage are simplified. Crater Lake has a fixed level and the irrigation spring remains independent. The build passed with the existing size warning.

## VI. Conclusion and next experiment

The expanded range preserves the tested walking and farm routes. Test the new perpendicular divide for continuous crossings and freight access.

## References

[1] [Geographic checks](../terrain.test.mjs)
[2] [Weather and channel model](../highlands.js)
[3] [National Weather Service on orographic precipitation](https://www.weather.gov/media/owp/oh/hdsc/docs/TM7.pdf#page=66)
[4] [Crater Lake capture](crater-lake.png)
[5] [Browser sequence](../mountains.browser.mjs)

# 30 · Can a transverse range separate three districts and preserve travel?

God Mode · 2026-12-15 · Baseline 1fe9e3c
*AI record from the terrain model, route tests and Chrome. Paul proposed a T-shaped chain separating town, city and farm.*

**Abstract—** An axial ridge now extends south from the northern range. East City moved 34 units east and the depot and squash fields moved west. Thirty directed walks completed and Mae delivered from the new farm. The relief is authored. Catchment behavior on the new divide remains untested.

**Index Terms—** transverse ridge, mountain pass, farm freight, terrain camera

## I. Objective

Give each district a distinct setting and keep the two crossings, three freight routes and riding loops usable.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Elevation and transport | Quarter-height voxels |
| Chrome and Vite 7.3.8 | Player check | 1280 × 800 fresh session |
| Existing terrain | Control | Northern range and cape retained |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `git show 1fe9e3c:freight.js`. The eastern squash fields and depot would overlap the proposed spine.

### B. Change one condition

2. Add the perpendicular ridge and a shorter spur. Move the five neighborhoods together and reconnect their roads. Move squash to x = −84 and the depot to x = −32. Leave Willow Lake and the racing oval in place [1].
3. Reroute pedestrians over Wind Pass and through Mill Gap. Initial sampling found a one-unit step. Apply the climbing route’s grade limits. The first camera view hid the walker behind a peak. Sample foreground elevations and shorten the horizontal camera offset. Round the southern headland.
4. The first freight browser assertion looked for the delivery count after the label. Correct the test to match the rendered order and repeat.

### C. Verify

5. Run `make test` and `node_modules/.bin/vite build`. With Vite running on port 4173, run `CAPTURE=/tmp/final- node divide.browser.mjs`. Compare the overview, walker and farm captures. Check the cargo counter after assigning Mae [2].

## IV. Results

**TABLE I. Post-relocation checks**

| Condition | Observation | Evidence |
|---|---|---|
| Walking graph | 14 stops and 30 directed traversals | [3] |
| Freight | Every sampled cart position at grade zero. All three routes delivered and repeated | [4] |
| Browser | Both passes visited. Squash delivery registered | [2] |
| Northern highland | 21,101 qualifying cells including the junction | [4] |

![Whole island showing the northern peaks, southward ridge, eastern neighborhoods, lowland farms and riding cape](30-divide.png)

*Fig. 1. The Divide overview looks north. A low saddle connects town and city above the smaller spur enclosing the farms.*

## V. Discussion and limitations

The footprint rose to 4.05 times the original northern count as the spine joined the range. This is a rearrangement within the existing grid. The three northern rivers still use their original catchments. Freight travel stops at the depot and pantry delivery is immediate. The production build retained the bundle size warning.

## VI. Conclusion and next experiment

The new relief preserves walking and delivery access. Release equal rain pulses on opposite sides of the divide and compare outlet volumes before linking river spill to the rice gates.

## References

[1] [Divide model](../divide.js) and [freight routes](../freight.js)
[2] [Chrome crossing and delivery test](../divide.browser.mjs)
[3] [Walking checks](../walks.test.mjs)
[4] [Terrain checks](../terrain.test.mjs) and [freight checks](../freight.test.mjs)

# 31 · How much rain reaches each side of the divide?

God Mode · 2026-12-15 · Baseline 8f84d90
*AI development record from terrain traces, balance checks and a Chrome run.*

**Abstract—** Equal rain produced three units of spill on each flank. A west wind sent seven units of spill to the farm valley and none to the eastern plain. The result depends on an illustrative rainfall rule and two fixed outlet boundaries.

**Index Terms—** rain shadow, catchment, storage, runoff

## I. Objective

Trace connected paths on opposite slopes and reconcile incoming water with soil uptake, retained water and spill.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and budgets | Sources at x = 30 and 42, z = 26 |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, dry start |

## III. Procedure

### A. Establish the baseline

1. In the project root run `git show 8f84d90:highlands.js`. The northern simulation uses three river channels. Isolate the new transect from those stores to compare identical starting conditions.

### B. Change one condition

2. Trace the steepest adjacent descent and search across flats for an outlet. Initial traces stopped on flat ground at x = 20 and 51. Add boundary gauges at x = 15 and 72. Check that no step climbs or crosses the crest [1].
3. Supply 16 units per pulse. Hold two units in soil and three in local storage per side. For crosswinds, move a share toward the windward slope based on the elevation rise over eight cells. Reset before changing wind.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/drainage.png node drainage.browser.mjs && node smoke.mjs`. Check both resets, return to the divide and village delivery [2, 3].

## IV. Results

**TABLE I. First pulse on dry ground, abstract units**

| Wind | Farm input | Farm spill | East input | East spill |
|---|---:|---:|---:|---:|
| Equal rain | 8 | 3 | 8 | 3 |
| From west | 12 | 7 | 4 | 0 |
| From east | 5 | 0 | 11 | 6 |

![West wind with green farm and blue eastern runoff traces and storage totals](31-rain-test.png)

*Fig. 1. The western store filled. The eastern store retained two units after soil uptake.*

## V. Discussion and limitations

All 30 pulse balances passed. The gauges measure one transect. The traces show possible routes across level ground and the markers indicate direction. The rule does not model travel time, evaporation or flow to sea. The production build retained its size warning.

## VI. Conclusion and next experiment

The western outlet produced seven usable spill units in the dry west-wind trial. Test a lowland cistern at the bean field and verify that drawdown plus overflow and remaining water equal supply.

## References

[1] [Slope and storage model](../drainage.js)
[2] [Budget checks](../drainage.test.mjs)
[3] [Chrome checks](../drainage.browser.mjs)

### Follow-up · Reset timing

A repeat timed out after Reset on both Vite development and preview. Both the rain panel and home menu offer Divide. Reset changed the area while leaving the previous controls until the next frame. Refresh immediately on keyboard and button reset and wait for the island title before navigating. Rebuild, start `node_modules/.bin/vite preview --host 127.0.0.1 --port 4191 --strictPort` and repeat [3] and the smoke test with `GAME_URL=http://127.0.0.1:4191`. Both passed.

# 32 · Can western runoff sustain more bean deliveries?

God Mode · 2026-12-15 · Baseline 62ff455
*AI record from simulated freight trials, Chrome controls and a game capture.*

**Abstract—** Starting from three crates, Sol delivered three with an empty cistern and six after one west-wind pulse. The pulse supplied seven spill units, six consumed and one lost to overflow. This optional rule uses a fixed crop yield.

**Index Terms—** irrigation, cistern, runoff, freight

## I. Objective

Check that only western spill supplies the lowland tank, that a full store stops water use and that an irrigated field supports additional deliveries.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Delivery model | 7,200 ticks per run, depot accepting cargo |
| Vite 7.3.8 and Chrome | Interactive controls | Fresh game at 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the repository run `git show 62ff455:freight.js`. Timed production adds a crate every ten seconds up to six. Preserve that default and opt into the same irrigated rule for both trials.

### B. Change one condition

2. Start Sol with three bean crates in each run. Keep one tank dry and apply one west-wind pulse to the other. Each ten-second production opportunity requires two units and one free slot. Check captured, consumed and overflowing water against total western spill at every tick [1].
3. Separately apply an east-wind pulse on dry ground and verify zero tank inflow. Fill the tank and set the store to six. Check that a production opportunity costs no water [2].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/cistern.png node cistern.browser.mjs && node drainage.browser.mjs && node smoke.mjs`. Check one delivery, drawdown, dry reset, mode switching and village service [3].

## IV. Results

**TABLE I. Two-minute irrigation trials**

| Initial condition | Delivered crates | Water used | Overflow | Remaining |
|---|---:|---:|---:|---:|
| Dry | 3 | 0 | 0 | 0 |
| West pulse | 6 | 6 | 1 | 0 |

![Full cistern feeding the bean field with Sol assigned and one unit of overflow](32-cistern.png)

*Fig. 1. The tank holds six units before the first draw. Sol has loaded one of the initial three crates.*

## V. Discussion and limitations

The additional three shipments match three successful draws. The simulation assumes immediate capture from above the tank and a gravity outlet to the field. It omits hydraulic losses, crop growth stages and autonomous seasonal recharge. The build passed with the existing chunk warning.

## VI. Conclusion and next experiment

Western runoff supports three extra shipments in this fixture. Next curve the freight roads and verify that every cart remains on the road and reaches the relocated depot.

## References

[1] [Water accounting](../drainage.js) and [crop refill](../freight.js)
[2] [Dry and full trials](../drainage.test.mjs)
[3] [Chrome checks](../cistern.browser.mjs)

# 33 · Can the farm carts follow curved roads without clipping barns?

God Mode · 2026-12-15 · Baseline 8cb572a
*AI development record from route sampling, automated deliveries and a Chrome capture. Paul requested curved island roads.*

**Abstract—** Cubic curves replaced right-angle freight turns. The narrowest sampled distance from a cart center to a field or structure was 1.58 units against a 1.5-unit vehicle envelope. All three routes delivered in one browser session. Moving vehicles were outside the clearance check.

**Index Terms—** Bézier curves, freight, clearance, arc length

## I. Objective

Match the visible roads and the cart trajectories in both directions. Preserve deliveries, blocked depot behavior and water-limited production.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry checks | Sample every 0.025 world unit |
| Vite 7.3.8 and Chrome | Delivery trial | 1280 × 800, fresh game |
| Freight geometry | Control | Three fields, depot and six units of travel per second |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `git show 8cb572a:freight.js`. The original route comprised three straight legs. Compute original distances from the field positions and depot.

### B. Change one condition

2. Sample the cubic turns and store cumulative chord lengths. Use the same points for road rendering, map lines and wagon movement [1].
3. The first centerlines passed at zero elevation. Sampling the road width found a 0.25-unit rise on the squash shoulder and a western barn clearance of 1.26. Shift the western bends, move barns and offset the depot building. Adjust the bean approach after the field check measured 1.27 units.
4. Repeat against rectangular bounds for fields, barns and depot. At each station compare return coordinates and test 16 directions at a radius of 1.25 [2].

### C. Verify

5. Run `make test` and `node_modules/.bin/vite build`. Start Vite on port 4173 and run `CAPTURE=/tmp/freight.png node freight.browser.mjs`. Assign all three drivers and wait for at least one delivery apiece [3].

## IV. Results

**TABLE I. One-way path lengths and minimum center clearance in world units**

| Crop | Original | Curved | Clearance |
|---|---:|---:|---:|
| Wheat | 26 | 23.08 | 1.60 |
| Beans | 48 | 45.26 | 1.58 |
| Squash | 68 | 65.73 | 1.60 |

![Three assigned carts on curved roads across the farm valley](33-farm-roads.png)

*Fig. 1. The first outbound trip. When the delivery check completed, Ira had delivered twice and Sol and Mae once each.*

## V. Discussion and limitations

Each route stayed at grade zero in the shoulder samples. The largest heading change between successive road chords rounded to eight degrees. The two-minute bean comparison still produced three dry and six irrigated deliveries. The production build passed with its existing bundle size warning. This test excludes traffic conflicts and turning at the endpoints.

## VI. Conclusion and next experiment

The shared curves preserved freight service. Next verify the walking grades from the caldera rim to the copper and iron portals without flooding crater banks.

## References

[1] [Route geometry](../freight.js)
[2] [Clearance and timing checks](../freight.test.mjs)
[3] [Browser deliveries](../freight.browser.mjs)

# 34 · Can a walker supply the foundry from the western rim?

God Mode · 2026-12-15 · Baseline 38a80a6
*AI record from route samples, stock checks and a Chrome capture.*

**Abstract—** Two graded ledges extended the network to 16 stops. Both ores arrived at the foundry in separate trips, and all 34 directed walks passed. Crater Lake retained 1,257 wet cells. The eastern quartz vein still requires menu access.

**Index Terms—** mine access, terrain grading, ore inventory, walking

## I. Objective

Reach both western portals on dry ground, debit each packed lot once and credit it only when unloaded at the rim.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and inventory tests | 0.025-unit sample interval |
| Vite 7.3.8 and Chrome | Walking and delivery | 1280 × 800, empty pack |
| Western deposits | Shared stock | Six copper and four iron lots |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect `git show 38a80a6:walks.js`. The mountain path ended at the rim. Both western deposits already had level entrance pads.

### B. Change one condition

2. Extend the route west from the rim to iron and around the outside of the iron entrance to copper. Grade cubic paths after marking the crater banks, preserving the existing roads and pads [1].
3. Pack one lot and try a second pickup. Return to the rim and attempt two unloads. Verify stock, capacity and rejection of duplicate credit [2].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/mine-walk.png node mine-walk.browser.mjs && node walks.browser.mjs && node geology.browser.mjs`. The browser uses the signpost skip control for travel. The movement tests step through every route [2, 3].

## IV. Results

**TABLE I. Western visits**

| Observation | Result | Evidence |
|---|---|---|
| Rim to iron, iron to copper | 31.18 and 13.13 world units | [1] |
| Route samples | Both directions passed. No wet sample within the tested half-unit offsets | [2] |
| Two trips | One copper and one iron credited. Five copper and three iron remained | [2, 3] |
| Regression checks | Stable entry, three sluices and reset passed | [3] |

![Walker carrying copper at the upper western mine with five lots remaining](34-copper-trail.png)

*Fig. 1. Packing a copper lot changes the stock shown at the portal. The footer directs the walker back to the rim.*

## V. Discussion and limitations

The sampled checks cover terrain and portal centers. They cannot establish clearance against every rendered prop. The menu still provides direct mining. The production build passed with its existing bundle size warning.

## VI. Conclusion and next experiment

The western route supplies the foundry. Add an eastern quartz approach, then use carried electrum to trade for tin and verify a repair supplied entirely by walking trips.

## References

[1] [Terrain and approach curves](../terrain.js)
[2] [Walking and inventory checks](../walks.test.mjs)
[3] [Browser ore delivery](../mine-walk.browser.mjs), [trail regression](../walks.browser.mjs) and [irrigation](../geology.browser.mjs)

# 35 · Can a walker supply a complete sluice repair?

God Mode · 2026-12-15 · Baseline 5b5ffdf
*AI record from terrain samples, inventory tests and a Chrome visit.*

**Abstract—** A 36.49-unit eastern trail connected the quartz vein to the rim. Four carried lots supplied one repair and left two electrum lots underground. All 36 directed walks passed. The browser trial skipped travel time between stops.

**Index Terms—** quartz, electrum, walking, inventory

## I. Objective

Supply the tin trade and a single repair using trail pickups. Preserve dry footing and reject a second repair with no materials left.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry and stock | 0.025-unit route samples |
| Chrome and Vite 7.3.8 | Interaction | Fresh 1280 × 800 game |
| Foundry | Initial inventory | Six copper, four iron and three electrum lots underground |

## III. Procedure

### A. Establish the baseline

1. In the repository root inspect `git show 5b5ffdf:walks.js`. The two western portals were connected. The quartz vein had no footpath.

### B. Change one condition

2. Grade a cubic approach from the rim to the front of the eastern portal. Exclude wet cells, banks and protected pads. Extend the existing single-lot pack to electrum [1].
3. Return with copper, iron, copper and electrum, unloading each lot. Exchange electrum for tin, cast bronze, smelt iron and repair a sluice [2].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/quartz.png node mine-walk.browser.mjs && node walks.browser.mjs && node geology.browser.mjs`. Compare the foundry ledger with the independent inventory test [2, 3].

## IV. Results

**TABLE I. Supply and access checks**

| Condition | Observation | Evidence |
|---|---|---|
| Trail samples | 17 stops, 36 directed walks, 1,257 lake cells preserved | [2] |
| Before processing | Two copper, one iron and one electrum in the foundry | [3] |
| After processing | One repair, zero processed stock, second repair unavailable | [2, 3] |
| Remaining deposits | Four copper, three iron and two electrum | [2] |

![Walker with a loaded pack at the eastern quartz portal above Crater Lake](35-quartz.png)

*Fig. 1. Two electrum lots remain at the portal. The pack holds the third.*

## V. Discussion and limitations

The step tests covered travel in both directions. Chrome exercised inventory transitions using Skip to stop. The tests do not measure player travel time. The production build passed with the existing bundle size warning.

## VI. Conclusion and next experiment

The walker can supply all three ingredients. Next measure cart separation at the shared depot and test whether all drivers resume after a blockage.

## References

[1] [Approach geometry](../terrain.js)
[2] [Walking and inventory tests](../walks.test.mjs)
[3] [Browser repair](../mine-walk.browser.mjs)

# 36 · Can three carts share one depot approach?

God Mode · 2026-12-15 · Baseline 4447557
*AI record from freight simulation and a Chrome queue trial.*

**Abstract—** Reserving the shared lane for one round trip at a time raised the smallest observed center separation from zero to 3.91 world units under blockage. All drivers delivered after reopening. Open-depot throughput fell from 27 to 21 deliveries in 120 seconds.

**Index Terms—** depot, right of way, freight, throughput

## I. Objective

Keep cart centers at least three units apart and resume every route after a full depot reopens.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Matched trials | 7,200 ticks at 60 Hz, three drivers |
| Vite 7.3.8 and Chrome | Interface check | 1280 × 800, empty pantry |

## III. Procedure

### A. Establish the baseline

1. In the project root run `node traffic.test.mjs`. The control calls the original independent step for each cart. Count each pair below three units once per tick. Test continuous acceptance and rejection for the first 30 seconds [1].

### B. Change one condition

2. Replace independent movement with shared lane control. Drivers stop 17 path units before the depot. The longest waiting active driver enters first. A returning driver retains access until clear. Repeat both schedules [2].
3. Pause Ira inside the lane and let Sol and Mae queue. Separately pause a waiting driver, then resume both. Check position, deliveries and queue recovery [1].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/depot.png node traffic.browser.mjs && node freight.browser.mjs`. Verify the displayed order and delivery counters [3].

## IV. Results

**TABLE I. Matched 120-second trials**

| Lane rule and closure | Closest centers | Pair samples below 3 | Deliveries by Ira, Sol, Mae |
|---|---:|---:|---|
| Independent, open | 0.034 | 256 | 14, 8, 5 |
| Queued, open | 3.908 | 0 | 10, 6, 5 |
| Independent, 30 seconds closed | 0 | 4,421 | 12, 6, 5 |
| Queued, 30 seconds closed | 3.908 | 0 | 8, 4, 4 |

![Paused Ira beside the depot approach with amber markers above Sol and Mae](36-depot.png)

*Fig. 1. The panel lists Sol before Mae. Chrome verified both entrances after Ira resumed.*

## V. Discussion and limitations

The exclusion rule trades six open-depot deliveries for clear spacing. Simulation acceptance is unlimited outside the closure. The actual pantry holds twelve meals. The tests cover fixed starts and selected pauses, not all schedules. A driver paused in the lane deliberately blocks traffic. The build passed with the existing chunk warning.

## VI. Conclusion and next experiment

The shared lane met the clearance and recovery criteria. Use its delivery counts as a baseline for a future passing bay. Next compare seasonal cistern recharge against manual pulses while keeping the queue rule fixed.

## References

[1] [Matched trials](../traffic.test.mjs)
[2] [Lane controller](../freight.js)
[3] [Queue interface](../traffic.browser.mjs) and [delivery regression](../freight.browser.mjs)

# 37 · Does clustered rain reduce bean deliveries?

God Mode · 2026-12-15 · Baseline e7d9ca1
*AI record from fixed-step irrigation trials and a Chrome capture.*

**Abstract—** Equal total rainfall produced eight bean deliveries under either schedule in two minutes. Clustering storms increased overflow by eight units and left four production opportunities without water. A full cistern covers three successive draws.

**Index Terms—** seasonal rainfall, cistern, beans, freight

## I. Objective

Compare optional automatic storms with equally spaced manual pulses while holding cart movement, rainfall quantity and tank capacity constant.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Water and delivery checks | 7,200 ticks at 60 Hz, Sol assigned |
| Vite 7.3.8 and Chrome | Controls | Fresh game at 1280 × 800 |
| Six-unit cistern | Storage | Initially empty, three crates ready |

## III. Procedure

### A. Establish the baseline

1. In the project root run `node season.test.mjs`. With irrigation enabled and no pulses, Sol delivered the three starting crates. The control uses the existing fleet controller and an accepting depot [1].

### B. Change one condition

2. Compare west pulses at 0, 30, 60 and 90 seconds against 0, 15, 60 and 75. Recreate soil, tank and freight state before each run. Check western spill against stored, used and overflow totals every tick [1, 2].
3. Separately start with six water units, no stock and no new rain. Check four ten-second opportunities. Pause the seasonal clock before the second storm and resume to check that it fires once.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/season.png node season.browser.mjs && node cistern.browser.mjs && node drainage.browser.mjs`. Check start, pause, resume, second storm, reset and the original manual controls [3].

## IV. Results

**TABLE I. Two-minute results in abstract water units and crates**

| Schedule | West input | Used | Overflow | Stored | Deliveries |
|---|---:|---:|---:|---:|---:|
| Dry | 0 | 0 | 0 | 0 | 3 |
| Even | 48 | 22 | 19 | 2 | 8 |
| Clustered | 48 | 16 | 27 | 0 | 8 |

![Rain over the full bean cistern with the wet season countdown](37-season.png)

*Fig. 1. The first storm filled the tank and spilled one unit. Sol is unassigned in this separate control check.*

## V. Discussion and limitations

Soil and local storage retained five units in each wet run. Clustered rain missed draws at seconds 50, 60, 110 and 120. Initial stock and cart timing masked the effect on deliveries. Three draws provide 30 seconds of coverage when the tank fills just after a draw. These fixed weather events are independent of northern lake weather. The build passed with the existing chunk warning.

## VI. Conclusion and next experiment

The tank cannot sustain every draw through a 45-second dry spell. A second tank remains a follow-up. Next test a depot passing bay against the 21-delivery baseline with three drivers.

## References

[1] [Matched trials](../season.test.mjs)
[2] [Rain clock and storage](../drainage.js)
[3] [Browser controls](../season.browser.mjs)

# 38 · Can an eastern passing bay improve depot throughput?

God Mode · 2026-12-15 · Baseline 2fa41cd
*AI record from matched fleet runs and a browser traffic trial.*

**Abstract—** An optional bay raised open-depot deliveries from 21 to 24 in two minutes. With a 30-second blockage, deliveries rose from 16 to 19. The smallest measured separation stayed at 3.91 units in both comparisons.

**Index Terms—** freight, passing bay, clearance, throughput

## I. Objective

Beat the single-lane result while maintaining three units of separation and preserving service for every driver after closure.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Matched schedules | 7,200 ticks at 60 Hz |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, three assigned carts |
| Existing depot | Control | Single lane, 17-unit approach |

## III. Procedure

### A. Establish the baseline

1. In the project root run `node traffic.test.mjs`. With the bay closed, compare immediate acceptance with a depot that rejects every delivery for 30 seconds [1].

### B. Change one condition

2. Enable an eight-unit staging point on the eastern road. Leave the western gate at 17 units because two drivers share that branch. Admit a waiting driver when the opposite cart has returned eight units from the depot [2].
3. Repeat each schedule. Separately stagger assignments, pause drivers and switch modes in transit. Check that no vehicle jumps backward and measure pairwise spacing on every tick.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/bay.png node bay.browser.mjs`. Pause Ira, inspect the queue, resume and close the bay while Sol enters. Check all three delivery counters [3].

## IV. Results

**TABLE I. Deliveries over 120 seconds**

| Schedule | Ira | Sol | Mae | Total |
|---|---:|---:|---:|---:|
| Single lane | 10 | 6 | 5 | 21 |
| Bay | 12 | 7 | 5 | 24 |
| Single lane, blocked | 8 | 4 | 4 | 16 |
| Bay, blocked | 9 | 6 | 4 | 19 |

![Sol waiting between marked posts east of the depot while Ira is paused and Mae waits west](38-bay.png)

*Fig. 1. Amber markers identify the waiting carts. Sol is first in the displayed queue.*

## V. Discussion and limitations

The bay improves traffic by allowing two carts to occupy separate branches at once. The staggered run delivered 8, 4 and 3 crates with no spacing violation. These are selected schedules with an accepting depot after reopening. The village pantry still has a twelve-meal limit. The build passed with its existing chunk warning.

## VI. Conclusion and next experiment

The optional bay met the throughput and clearance targets. Keep single-lane operation as the control. Next compare one and two cisterns against the same clustered rain schedule.

## References

[1] [Traffic trials](../traffic.test.mjs)
[2] [Approach controller](../freight.js)
[3] [Browser trial](../bay.browser.mjs)

### Follow-up · Default controls

The original `node traffic.browser.mjs` check passed on the development server and on a local production preview at port 4191. Both runs verified the queue, restart and all deliveries with the bay closed.

# 39 · Can linked tanks cover the seasonal dry spell?

God Mode · 2026-12-15 · Baseline 0625e25
*AI record from matched seasonal trials and Chrome checks.*

**Abstract—** Doubling storage prevented all four missed bean refills and reduced overflow by ten units in two minutes. Sol delivered eight crates in each trial. Four units remained in the linked tanks.

**Index Terms—** cisterns, runoff, bean production, overflow

## I. Objective

Keep storm timing and freight fixed while changing available storage. Prevent water loss when unlinking a tank.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Matched trials | 7,200 ticks at 60 Hz, three initial crates |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, manual rain at startup |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node season.test.mjs`. Use the six-unit tank with storms at 0, 15, 60 and 75 seconds. Count missed production opportunities when storage for crates is available [1].

### B. Change one condition

2. Repeat with linked tanks holding twelve units total. Compare western spill with used, stored and overflowing water on every tick. Test unlinking above and at the six-unit limit [2].

### C. Verify

3. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `CAPTURE=/tmp/tanks.png node tanks.browser.mjs && node cistern.browser.mjs && node season.browser.mjs`. Verify that dry reset retains capacity and game reset restores a single tank [3].

## IV. Results

**TABLE I. Same 43 units of western spill over 120 seconds**

| Capacity | Used | Overflow | Remaining | Missed refills | Deliveries |
|---|---:|---:|---:|---:|---:|
| 6 | 16 | 27 | 0 | 4 | 8 |
| 12 | 22 | 17 | 4 | 0 | 8 |

![Two filled tanks beside the bean field with unlinking disabled above six units](39-tanks.png)

*Fig. 1. Two manual west pulses filled both tanks and spilled seven units in the separate interface check.*

## V. Discussion and limitations

The second tank supplied three additional crates. One further opportunity had no room for production. The matched delivery count limits claims about village supply. The model assumes immediate equalization between the tanks. The build retained its existing size warning.

## VI. Conclusion and next experiment

Linked storage covered the tested dry intervals. Next check the caldera and lakeshore controls at a phone-sized viewport, including places where terrain could hide the walker.

## References

[1] [Seasonal trials](../season.test.mjs)
[2] [Capacity and runoff](../drainage.js)
[3] [Linked tank controls](../tanks.browser.mjs)

# 40 · Can phone players see the walker while choosing a trail?

God Mode · 2026-12-15 · Baseline 74265c8
*AI record from Chrome touch simulation and game screenshots.*

**Abstract—** Landscape controls covered the walker at Caldera rim. A narrower panel and shifted camera restored visibility. Six simulated views retained their requested dimensions after rotation.

**Index Terms—** trail map, touch controls, orthographic camera

## I. Objective

Keep the walker clear of controls at the rim and on the South pier approach while preserving map access.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Chrome and Playwright Core | Mobile emulation | Touch enabled at three sizes |
| Vite 7.3.8 | Local game | Port 4173 |

## III. Procedure

### A. Establish the baseline

1. From the repository root start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`.
2. In the initial rim-only version of [1], run `CAPTURE=/tmp/base- node phone.browser.mjs`. At 844 × 390 the panel began at y=170, covering the centered walker below the hat.

### B. Change one condition

3. Change walking layout only. Reserve a left column on short landscape screens and shift the camera projection toward the open area [2].
4. Rotation still shrank the interface at 320 pixels. Clip root overflow during walking and check actual viewport dimensions.

### C. Verify

5. Run `CAPTURE=/tmp/phone- node phone.browser.mjs`, inspect the captures, then run `node walks.browser.mjs`, `make test` and `node_modules/.bin/vite build`.

## IV. Results

**TABLE I. Caldera rim and paused walk from Sail club**

| Viewport | Walker visible | Map opened with 17 stops and closed |
|---|---|---|
| 390 × 844 | Both | Both |
| 320 × 568 | Both | Both |
| 844 × 390 | Both | Both |

![Walker between the trail panel and orbit controls at Caldera rim](40-rim.png)

*Fig. 1. The landscape panel ends at x=312 and the walker stands near x=538.*

## V. Discussion and limitations

The sampled views showed no scenery obstruction. They cover two positions in emulation. A full shoreline traversal on hardware remains open. Desktop stable entry and automated tests passed.

## VI. Conclusion and next experiment

Keep the walking layout. Next measure seasonal lake storage and overflow before routing spill to irrigation.

## References

[1] [Touch checks](../phone.browser.mjs)
[2] [Camera projection](../game.js)

# 41 · Can Crater Lake overflow supply rice after a dry spell?

God Mode · 2026-12-15 · Baseline 82560ad
*AI record from simulation traces and Chrome gameplay.*

**Abstract—** A local catchment retained four storm units above the permanent lake and spilled 22.18 during 15 seconds of rain. The channel retained 12 through 45 clear seconds, enough for three meals. The surface elevation remains fixed.

**Index Terms—** caldera, irrigation, runoff, rice terraces

## I. Objective

Supply all three repaired terraces from stored overflow alone and preserve the existing spring controls.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Water balance | 10 and 60 steps per second |
| Chrome and Vite 7.3.8 | Game controls | 1280 × 800, three repaired sluices |

## III. Procedure

### A. Establish the baseline

1. At the repository root inspect the spring in [3]. Each press supplied four units independently of rainfall. Northern lake outflow followed separate river channels.

### B. Change one condition

2. Add an optional second source. Sample windward lift within 22 units of the caldera center. Apply mountain humidity and drain up to 0.18 storm units per second. Store the first four units in the lake and the next 12 in a channel [1].
3. Start empty at both test frequencies. Force Rain for 15 seconds and Clear for 45. Divert four units at a time with all gates open [2].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `LAKE_CAPTURE=/tmp/terrace.png node geology.browser.mjs` and `node mountains.browser.mjs`.

## IV. Results

**TABLE I. Cumulative water balance in game units, identical to two decimals at both rates**

| Seconds | Lake storm storage | Spill | Channel | Bypass |
|---|---:|---:|---:|---:|
| 15 | 4 | 22.18 | 12 | 10.18 |
| 60 | 0 | 22.18 | 12 | 10.18 |

Both balances closed within 0.00000001 units per check. Nine diverted units yielded three meals and three spilled past the beds. Tests, build and browser checks passed.

![Three flooded rice terraces below Crater Lake and the disabled diversion button](41-spill.png)

*Fig. 1. In the separate browser check, lake water refilled all three beds after a spring harvest. The panel records 12 lake units out of 24 total.*

## V. Discussion and limitations

The catchment is a radial terrain sample. Channel capacity and loss are design choices. Water transfers instantly and the channel retains water without evaporation. The test measures storm storage above the permanent lake. It does not establish a downhill channel path.

## VI. Conclusion and next experiment

The new source can fund one full harvest after the tested dry interval. Next show the storage change on the water surface and check the shoreline.

## References

[1] [Crater storage](../crater.js)
[2] [Matched weather trials](../crater.test.mjs)
[3] [Terrace controls](../mines.js)

# 42 · How far can Crater Lake rise inside its banks?

God Mode · 2026-12-15 · Baseline 0a6a298
*AI record from terrain samples and Chrome gameplay.*

**Abstract—** The lowest bank constrained high water to 16.50. A one-unit drawdown exposed 56 shallow cells. Chrome verified the changing center depth, refill and reset. The terrace transfer still lacks a physical path.

**Index Terms—** caldera, storm storage, shoreline, bathymetry

## I. Objective

Make the storage measured in experiment 41 visible without flooding rim trails. Keep survey depths consistent with the rendered lake.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain check | 1,257 connected cells |
| Three 0.180.0 and Chrome | Rendering | 1280 × 800, local Vite 7.3.8 |

## III. Procedure

### A. Establish the baseline

1. In the repository root inspect [1]. The previous surface stayed at 16.50. Sample the four neighbors of every lake cell outside the flooded set. The lowest bank also measured 16.50.

### B. Change one condition

2. Retain the original bed and move the water surface by 0.25 per stored unit from 15.50 to 16.50. Sample the higher of bed and water at each cell. Update the map readout and highlights from that same waterline [2].
3. Run Rain, Clear and Rain again. Read the map at (−50, −57) above the 7.25 bed and reset after refill.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/low-water.png node waterline.browser.mjs` and `node mountains.browser.mjs` [3].

## IV. Results

**TABLE I. Lake elevations and measured center depths**

| State | Elevation | Map depth |
|---|---:|---:|
| Full | 16.50 | 9.25 |
| Falling sample | 16.28 | 9.03 |
| Low | 15.50 | 8.25 |

![Exposed brown shoreline around the low lake between the mines](42-low-water.png)

*Fig. 1. Clear weather drained storm storage while the permanent lake remained visible.*

## V. Discussion and limitations

All tests and the build passed. The intermediate reading depends on pointer timing. The map background shows the full footprint and the pointer reports current depth. The linear storage scale is a gameplay choice. The upper bed at 16.50 has no gravity head at full lake level. The rim rises above 20 on the central crossing.

## VI. Conclusion and next experiment

Keep the high-water limit. Test a covered crossing and a mechanical lift to reach the upper rice bed without cutting through the walking trail.

## References

[1] [Terrain and waterline](../terrain.js)
[2] [Lake rendering](../mountain-view.js)
[3] [Browser checks](../waterline.browser.mjs)

# 43 · Can a covered outlet feed the upper terrace without cutting the trail?

God Mode · 2026-12-15 · Baseline 0df933e
*AI record from voxel surveys, transfer tests and Chrome gameplay.*

**Abstract—** A descending route crosses beneath two trail cells with more than five units of cover. A timed lift raises four water units per cycle. Three cycles filled all beds with the middle gate open. The conduit is modeled by its grade and endpoints.

**Index Terms—** rice terraces, covered channel, water lift, trail clearance

## I. Objective

Preserve the rim trail, provide enough elevation to reach the upper bed and account for withdrawals during movement.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain and transfer checks | Eight samples along x = −47.5 |
| Chrome and Vite 7.3.8 | Controls and capture | 1280 × 800, three repaired gates |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect the full lake and upper bed in [1]. Both sit at 16.50. Experiment 42 transferred spill instantly.

### B. Change one condition

2. Replace instant diversion with a two-second lift [2]. Descend from 16.40 to 15.70 beneath the rim. Raise the bucket to 17.80. Keep the separate spring available.
3. Start with 12 stored units. Attempt a second withdrawal during each stroke and check the balance before and after discharge. Repeat with the middle gate closed. Angle the inspection camera sideways because the trough hid the bucket head-on.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`, then run `LIFT_CAPTURE=/tmp/lift-side.png node geology.browser.mjs` and `node mine-walk.browser.mjs`.

## IV. Results

**TABLE I. Twelve diverted units after three strokes**

| Middle gate | Upper | Middle | Lower | Spill |
|---|---:|---:|---:|---:|
| Open | 3 | 3 | 3 | 3 |
| Closed | 3 | 0 | 0 | 9 |

Both crossings retained over five units of cover. Repeated withdrawals during a stroke were rejected. Tests, build and both browser scenarios passed.

![Water running down the wooden trough into the upper rice bed](43-lift.png)

*Fig. 1. Inspect lift during the second diversion after a spring harvest. Four units are still in transit.*

## V. Discussion and limitations

The inlet grate and lift mark the ends of the surveyed underground route. No tunnel is excavated in the height field. The channel stores water without transit delay. The lift has no energy cost and the spring remains unlimited.

## VI. Conclusion and next experiment

Keep the trail and covered alignment. Next survey the mountain approach for cart grades, turning radii and clearance.

## References

[1] [Terrain and water accounting tests](../crater.test.mjs)
[2] [Lift and conduit](../water-lift.js)
[3] [Gameplay check](../geology.browser.mjs)

# 44 · Can farm carts climb the caldera walking trail?

God Mode · 2026-12-15 · Baseline 8101592
*AI record from bidirectional terrain sampling and Chrome inspection.*

**Abstract—** Three traverses met the provisional cart limits. All three hairpins failed, and the rim approach left opposing wheels four units apart vertically. The game now displays the seven sections for inspection. Mountain deliveries remain disabled.

**Index Terms—** Bézier switchbacks, cart clearance, road grade, voxel terrain

## I. Objective

Locate the places where freight needs a different alignment while preserving the existing footpath.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain sampling | 2,521 points per direction |
| Chrome and Vite 7.3.8 | Inspection | 1280 × 800, farm cart copy |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect wheel centers in game.js and the farm bends in freight.js. Use offsets of ±0.71 across and ±0.60 along the route. Adopt 3.4 as the target radius. Choose provisional limits of 25% grade over three units and one voxel (0.25) between opposing wheel contacts.

### B. Change one condition

2. Apply this footprint to the walking trail. Estimate the circumradius using samples 0.6 units ahead and behind. Record the worst grade, smallest radius, largest axle gap and samples with a wheel outside the road [1].
3. Reverse the trail and repeat. A radius fixture returned 3.000000000000001 for a circle of radius three. Use a tolerance of 1e−10 in that assertion.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and run `CAPTURE=/tmp/cart- node mountain-freight.browser.mjs`. Open Caldera → Cart survey to inspect each section.

## IV. Results

**TABLE I. Uphill section extrema and counts**

| Section | Grade | Radius | Axle gap | Off-road samples |
|---|---:|---:|---:|---:|
| 1 | 25% | 20.85 | 0.25 | 0 |
| 2 | 33% | 1.56 | 0.75 | 13 |
| 3 | 17% | 11.35 | 0.25 | 0 |
| 4 | 33% | 1.94 | 0.50 | 12 |
| 5 | 17% | 14.63 | 0.25 | 0 |
| 6 | 33% | 2.21 | 0.50 | 0 |
| 7 | 33% | 3.03 | 4.00 | 16 |

![Survey cart near the drop above the rice lift at the caldera rim](44-rim-cart.png)

*Fig. 1. The inspection cart marks the largest relative failure on section seven. The panel reports extrema across the section.*

## V. Discussion and limitations

Both directions identified the same four failing sections. The static preview holds the cart level. Wheel samples cannot establish body clearance, suspension travel or passing room. Counts reflect Bézier sampling density. Tests and browser navigation passed. The build retained its bundle size warning.

## VI. Conclusion and next experiment

Keep freight off the walking route. Try wider curves outside the beds and a supported approach to the rim before enabling jobs.

## References

[1] [Geometry checks](../mountain-freight.js)
[2] [Reverse survey](../mountain-freight.test.mjs)
[3] [Section navigation](../mountain-freight.browser.mjs)

# 45 · Can wider turns clear the rice beds?

God Mode · 2026-12-15 · Baseline e262826
*AI record from route comparisons and Chrome inspection.*

**Abstract—** A proposed 1.92-unit deck passed the seven wheel surveys in both directions. Sampled overlap with paddy cells fell from 17 to zero during design. Existing roads share 232 cells with the proposal. The preview leaves terrain and active routes unchanged.

**Index Terms—** Bézier curves, switchbacks, rice terraces, wheel clearance

## I. Objective

Keep the approach endpoints and meet experiment 44’s cart limits without crossing lake or paddy cells.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Survey | 2,521 stations, four wheel contacts |
| Chrome and Vite 7.3.8 | Preview | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the project root run `node mountain-freight.test.mjs`. The original path fails sections 2, 4, 6 and 7.

### B. Change one condition

2. Replace the surveyed surface with a virtual deck [1]. Join contour runs with paired quarter-circle cubics and distribute elevation by distance within each section.
3. The initial two-unit strip touched 17 paddy borders. Narrow it to 1.92 and bring the eastern return toward z = −26.6 before reaching the fields. Sample 21 offsets across the deck per station. Compare the same cart in both directions [2].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and run `CAPTURE=/tmp/deck2- node mountain-freight.browser.mjs`. Cycle through both sets of sections and return to walking.

## IV. Results

**TABLE I. Extremes over the uphill route**

| Measurement | Trail | Proposal |
|---|---:|---:|
| Passing sections | 3/7 | 7/7 |
| Minimum radius | 1.56 | 3.67 |
| Maximum grade | 33.3% | 23.0% |
| Largest axle height gap | 4.00 | 0.053 |
| Stations with wheels off route | 41 | 0 |

![Gold eastern turn and turquoise road preview below Crater Lake](45-road.png)

*Fig. 1. Caldera → Cart survey → Preview road. Section four is highlighted through the terrain.*

## V. Discussion and limitations

Tests, browser checks and build passed. Of 338 sampled cells, 232 already carry roads. No samples touched a paddy or lake cell. Maximum terrain differences indicate up to 6.44 units of cutting and 1.69 of fill. The overlay draws through hills and assumes short end aprons. Sampled wheels cannot establish body or pedestrian clearance.

## VI. Conclusion and next experiment

Keep the proposal in survey mode. Sweep the loaded cart and driver against terrain and walking paths before placing supports or enabling deliveries.

## References

[1] [Proposed deck](../mountain-deck.js)
[2] [Comparison tests](../mountain-freight.test.mjs)
[3] [Preview navigation](../mountain-freight.browser.mjs)

# 46 · Where would a loaded mountain cart meet terrain or walkers?

God Mode · 2026-12-15 · Baseline bc33f97
*AI record from geometry tests and Chrome survey views.*

**Abstract—** A loaded cart on the proposed deck could encounter terrain at 499 uphill and 484 downhill stations. The walking corridor overlaps more than 1,870 stations in each direction. These results apply to the unmodified hillside.

**Index Terms—** clearance, pedestrian routes, voxel terrain, mountain freight

## I. Objective

Locate potential body, cargo and driver conflicts missed by the wheel check in experiment 45. Keep the survey separate from live deliveries.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry checks | 2,521 cart stations per direction |
| Chrome and Vite 7.3.8 | Direction and overlay checks | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the project root run `node mountain-freight.test.mjs`. The proposed deck supports all wheel samples in both directions. Use the wagon, crate and driver dimensions from game.js.

### B. Change one condition

2. Project each component along the local slope. Test its enclosing rectangle against terrain columns using separating axes [1]. Include the driver's hat and the wagon's 0.05 vertical offset.
3. Sample the walking profiles every 0.1 unit. Allow a 0.4 radius and 2.2 height for a walker. Compare vertically overlapping samples with the component footprints. Repeat in reverse and align the results to the uphill preview.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/scan- node mountain-freight.browser.mjs`. Compare both directions via Caldera → Cart survey → Preview road → Check uphill.

## IV. Results

**TABLE I. Station counts before excavation**

| Direction | Body | Crate | Driver | Any terrain | Walking corridor | Both |
|---|---:|---:|---:|---:|---:|---:|
| Uphill | 471 | 100 | 167 | 499 | 1,877 | 342 |
| Downhill | 471 | 100 | 144 | 484 | 1,880 | 353 |

![Uphill preview with shared traverses in gold and terrain conflicts near the bends](46-clearance.png)

*Fig. 1. Red marks terrain, gold marks walking paths and purple marks segments with both warnings. Teal segments have no sampled warning.*

## V. Discussion and limitations

Flat ground, raised terrain, walker overlap and a vertically separated walker passed the fixture checks. Browser navigation, tests and build passed. Component counts overlap. Station spacing varies. The conservative bounds can flag near misses. Walking routes describe possible occupancy, independent of timing. Each displayed segment combines neighboring samples.

## VI. Conclusion and next experiment

Leave freight disabled. Simulate excavation and supports on a terrain copy, then compare conflicts and protected cells. Shared traverses also need an access plan.

## References

[1] [Clearance model](../cart-clearance.js)
[2] [Simulation checks](../mountain-freight.test.mjs)
[3] [Browser checks](../mountain-freight.browser.mjs)

# 47 · Can the proposed cart deck fit without cutting rice terraces?

God Mode · 2026-12-15 · Baseline 475deab
*AI record from isolated terrain trials and Chrome gameplay.*

**Abstract—** The original rim apron reached two protected cells. A straighter exit avoided both. Grading a terrain copy cleared all sampled cart body contacts. Trail overlap increased, so live freight remains disabled.

**Index Terms—** earthworks, mountain road, clearance, irrigation

## I. Objective

Clear the loaded cart in both directions while preserving the live terrain, lake banks, rice beds and water lift.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry trials | Quarter-unit voxels, 2,521 stations per direction |
| Chrome and Vite 7.3.8 | Survey preview | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the repository root run `node mountain-freight.test.mjs`. Experiment 46 found 499 uphill and 484 downhill terrain warnings. Extend both ends by 1.6 units for stopped carts. The original exit reached a paddy lip and growing bed.

### B. Change one condition

2. Move the final Bézier handle from (−54, −34) to (−54, −33). Repeat the apron check. Grade a fresh height copy to the lowest sampled deck underside in each cell. Exclude the lake, adjacent banks, reserved cells, rice and conduit [1].
3. Fit paired support points at the wheel offsets. A 1.9 centerline spacing produced an outside gap of 2.30. Reduce the spacing threshold to 1.55 and check each track against a two-unit game limit.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/cuts- node mountain-freight.browser.mjs` and inspect Caldera → Cart survey → Preview road → Trial earthworks.

## IV. Results

**TABLE I. Proposed route on existing ground versus revised route on graded copy**

| Sample warnings | Existing uphill | Trial uphill | Existing downhill | Trial downhill |
|---|---:|---:|---:|---:|
| Terrain | 499 | 0 | 484 | 0 |
| Walking corridor | 1,877 | 1,988 | 1,880 | 1,991 |

Of 344 sampled cells, 169 required cuts and 87 required fill. Removal totaled 82.75 cubic units and fill totaled 32. The 85 support pairs had a maximum gap of 1.88 and maximum rise of 0.51 rounded up. The original height array stayed identical.

![Trial road through the caldera with orange cuts and blue fill around the rice terraces](47-earthworks.png)

*Fig. 1. The revised rim exit ends above the upper paddy. Cream cells need no height change.*

## V. Discussion and limitations

Tests, build and Chrome navigation passed. The trial combines grading with an exit adjustment. Support points describe geometry only. Walker checks use existing profiles and cannot establish access on rebuilt terrain. The live game retains its original trails.

## VI. Conclusion and next experiment

Keep the straight exit for comparison. Test timed access against a separated walking path before integrating the deck.

## References

[1] [Trial grading and supports](../mountain-works.js)
[2] [Protection and clearance tests](../mountain-freight.test.mjs)
[3] [Browser survey](../mountain-freight.browser.mjs)

# 48 · How much waiting could an eastern walking route avoid?

God Mode · 2026-12-15 · Baseline 0cf0d0a
*AI record from paired simulations and Chrome survey inspection.*

**Abstract—** Across 328 departure pairs per route, average delay fell from 24.95 seconds under exclusive use to 0.14 seconds with two terminal crossings. The eastern stairs require up to 9.57 units of support, so the proposal remains in preview.

**Index Terms—** pedestrian access, mountain freight, scheduling, contour trails

## I. Objective

Compare waiting and conflicts while keeping High pass, Caldera rim and both mine branches connected.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Departure trials | Cart 6, walker 1.85 or 4.5 units/s |
| Chrome and Vite 7.3.8 | Preview | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the project root run `node mountain-access.test.mjs`. Compare the revised cart centerline with the existing climb. Interior approaches within 2.6 units require exclusive use of the full route in this trial.

### B. Change one condition

2. Route walkers east to the quartz path, then back to the rim. Keep the same endpoints. Pad each shared crossing by one unit and reserve a half-second gap. Give the earlier departure priority, with carts first on ties.
3. Test both directions independently, both walking speeds and integer departure offsets from −20 to 20 seconds. Replay at 20 Hz. Limit the proposed stair gradient to 0.75 by raising low stations above terrain.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/path- node mountain-freight.browser.mjs`. Select Caldera → Cart survey → Preview road → Compare access.

## IV. Results

**TABLE I. Delay per departure pair and overlapping reservation windows**

| Route | Horizontal length | Initial conflicts | Scheduled conflicts | Mean wait | Maximum wait |
|---|---:|---:|---:|---:|---:|
| Shared | 126.77 | 328 | 0 | 24.95 s | 68.03 s |
| East | 58.34 | 35 | 0 | 0.14 s | 3.18 s |

During simultaneous east-route travel, the minimum sampled horizontal separation was 4.44 units. The shared trial serialized all trips. The stairs meet the quartz path and both endpoints at ground height. Tests, browser checks and build passed.

![Gold eastern walking proposal and red high-support spans alongside the teal cart route](48-access.png)

*Fig. 1. Red spans exceed two units of support. The highest reaches 9.57 units.*

## V. Discussion and limitations

The comparison changes route length and access rules together. It assumes uninterrupted travel, one pair at a time and no traffic entering from mine branches. The preview checks centerlines. It does not reserve physical waiting areas or change live movement.

## VI. Conclusion and next experiment

Test longer contour bends to reduce support height. Repeat the paired trial and check the mine junctions before considering integration.

## References

[1] [Route and reservation model](../mountain-access.js)
[2] [Independent replay](../mountain-access.test.mjs)
[3] [Browser survey](../mountain-freight.browser.mjs)

# 49 · Can the eastern path follow the hillside?

God Mode · 2026-12-15 · Baseline 8946f93
*AI record from curve trials, terrain sampling and Chrome inspection.*

**Abstract—** Eight curved traverses reduced peak center support from 9.57 to 1.67 units. An outer edge along the existing quartz path still spans five units. The route remains a preview.

**Index Terms—** contour trails, quartz mine, switchbacks, access scheduling

## I. Objective

Reduce support heights while preserving the 0.75 grade cap and access to the rim and quartz branch. Repeat the 328 paired departures from experiment 48.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Curve sampling | 991 points, 0.85 path width |
| Chrome and Vite 7.3.8 | Route comparison | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-access.test.mjs` from the project root. Compare the direct approach joining quartz sample 150 with a longer traverse joining sample 270.

### B. Change one condition

2. Vary cubic handles to reduce raised spans. A lower centerline solution brought distant path segments within 0.32 units. Widen the bends and require more than 0.85 separation at stations over two path units apart.
3. Sample both edges at offsets of 0.425. Shift the western return away from the ledge after finding a 5.50 cut. Preserve timed terminal crossings and replay at 20 Hz.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/east2- node mountain-freight.browser.mjs`. Toggle Contour walk and Direct stairs under Compare access.

## IV. Results

**TABLE I. Paired route simulations**

| Route | Length | Peak center support | Peak edge support | Mean delay | Scheduled conflicts |
|---|---:|---:|---:|---:|---:|
| Direct | 58.34 | 9.57 | 9.57 | 0.14 s | 0 |
| Contour | 123.82 | 1.67 | 5.00 | 0.09 s | 0 |

The new approach alone needed up to 2.55 edge support. The full route required a maximum sampled cut of 1.95. Minimum simultaneous traveler separation was 4.32 units. Both endpoints and the quartz junction met ground level. Tests, build and browser checks passed.

![Gold contour walk east of the teal cart route with red support warnings](49-contour.png)

*Fig. 1. The contour preview highlights raised spans above two units.*

## V. Discussion and limitations

The longer walk adds travel time even though scheduled waits fall. Three lateral samples cannot establish full-width clearance. The five-unit gap occurs on the reused quartz segment. Movement still assumes uninterrupted paired journeys.

## VI. Conclusion and next experiment

Retain both previews. Check the full width at the quartz ledge and reduce the unsupported edge before enabling walking.

## References

[1] [Curves and edge survey](../mountain-access.js)
[2] [Geometry and replay](../mountain-access.test.mjs)
[3] [Browser comparison](../mountain-freight.browser.mjs)

# 50 · Can the quartz ledge support the full stair width?

God Mode · 2026-12-15 · Baseline f22e168
*AI record from terrain intersections and Chrome gameplay.*

**Abstract—** A wider quartz shelf reduced the largest measured gap on the mine approach to 0.277 units. The survey now clips the entire sloping tread against each terrain cell. The separate eastern proposal still requires support of up to 2.58 units.

**Index Terms—** voxel terrain, polygon clipping, mine roads, trail width

## I. Objective

Resolve the ledge drop without moving the mine junction or changing lake banks. Confirm that ore still reaches the foundry.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Terrain tests | 0.85 tread width, 0.03 overlap per end |
| Chrome and Vite 7.3.8 | Navigation and capture | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. In the project root inspect the quartz route from experiment 49. The earlier edge test found a five-unit drop. A denser diagnostic sampling each segment at ten intervals across 35 lateral offsets found an additional 5.5-unit gap at (−33, −41).

### B. Change one condition

2. Increase the quartz grading radius from 1.05 to 1.14, covering half a tread plus a voxel half diagonal. Retain the curve and existing exclusions. The road count rose from 470 to 475 cells.
3. Clip each projected tread against every overlapping unit square and evaluate elevation gaps at the resulting vertices [1]. Check the complete quartz path in both directions and the proposed eastern route separately.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/width- node mountain-freight.browser.mjs` and `node mine-walk.browser.mjs`.

## IV. Results

**TABLE I. Full tread after widening**

| Segment | Cells touched | Maximum gap | Maximum cut |
|---|---:|---:|---:|
| Entire quartz path | 83 | 0.277 | 0.277 |
| Reused quartz segment in contour trial | 75 | 0.268 | 0.266 |
| Complete contour proposal | 262 | 2.581 | 2.005 |

All quartz cells were road or reserved ground. Neither route crossed rice or lake cells. Four ore trips supplied one sluice repair. Tests, browser checks and build passed.

![Contour trial with full-width support figures and red warnings east of the lake](50-width.png)

*Fig. 1. The reused quartz ledge clears the two-unit warning threshold. Red marks remaining elevation differences on the proposed approach.*

## V. Discussion and limitations

The initial diagnostic was a sampled estimate. The new method covers planar tread surfaces and excludes side rails, headroom and moving limbs. Only the existing quartz shelf changed in the live terrain.

## VI. Conclusion and next experiment

Keep the widened shelf. Simulate foundations for the eastern stairs before introducing the route to walkers.

## References

[1] [Tread clipping](../stair-width.js)
[2] [Route tests](../mountain-access.test.mjs)
[3] [Ore delivery check](../mine-walk.browser.mjs)

# 51 · Can the eastern stair foundations clear a walker at the turns?

God Mode · 2026-12-15 · Baseline 332da36
*AI record from copied terrain, simulated clearance and Chrome inspection.*

**Abstract—** Local adjustments across tight turns cleared 3,383 sampled positions in each direction. The isolated stair trial uses 226 posts and leaves all live heights unchanged. Animated travel remains untested.

**Index Terms—** stair foundations, switchbacks, walker clearance, quartz junction

## I. Objective

Test the approach from High pass to the existing quartz path. Preserve roads, water, beds and endpoints while clearing the tread and standing walker.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Clearance | 721 stations, 0.85 tread width |
| Chrome and Three 0.180.0 | Isolated model | 1280 × 800, three viewpoints |

## III. Procedure

### A. Establish the baseline

1. In the repository root inspect the contour approach from experiment 50. Stop at quartz path sample 270. The ungraded approach intersected terrain. A short landing left part of the walker footprint inside the shelf.

### B. Change one condition

2. Extend the level landing to 16 stations. A global slope adjustment lifted High pass by 4.67 units. Restrict the slope constraint to pairs within 1.1 horizontal units and propagate changes until stable. Use a maximum rise of 0.55 per unit across neighboring bends.
3. Copy the voxel array. Grade eligible columns to a quarter unit below their lowest tread contact, rounded down. Seat posts beneath the deck. Sample a 0.4-radius footprint at intervals up to 0.04, checking terrain, posts above lower-leg height and elevated path stations [1].

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/landing- node mountain-freight.browser.mjs`. In Contour walk choose Foundations and cycle through Next landing.

## IV. Results

**TABLE I. Trial walker checks**

| Direction | Samples | Terrain | Posts | Overhead |
|---|---:|---:|---:|---:|
| Toward quartz | 3,383 | 0 | 0 | 0 |
| Toward High pass | 3,383 | 0 | 0 | 0 |

The copy required 88 cuts and 82 fills. The tallest post measured 1.69 units. Both endpoints retained ground elevation. Tests detected an inserted obstruction and ungraded terrain. The live array matched its original values. Tests, browser navigation and build passed.

![Timber stairs on short posts wrapping around a copied upper hillside](51-foundations.png)

*Fig. 1. The upper bend in the isolated Foundations view.*

## V. Discussion and limitations

The clearance model approximates a standing walker. It excludes animated limbs, ore packs, live scenery and signposts. Headroom checks sample the elevated path centerline. The trial does not change live walking or freight.

## VI. Conclusion and next experiment

Test animated travel and ore collection on the new connection while retaining the existing rim route.

## References

[1] [Foundation and clearance model](../stair-foundation.js)
[2] [Preservation checks](../stair-foundation.test.mjs)
[3] [Trial scene](../stair-view.js)

# 52 · Can walkers carry ore on the eastern stairs?

God Mode · 2026-12-15 · Baseline 3e7ea97
*AI record from route tests and Chrome gameplay.*

**Abstract—** The new 95.63-unit link connects High pass to Quartz vein. Walkers can return with electrum and reach the rim foundry. All 38 directed walks passed. The smallest sampled clearance between pack and ground was 0.74 units.

**Index Terms—** eastern stairs, walking routes, ore delivery, terrain clearance

## I. Objective

Open the eastern approach while preserving the original switchbacks, mine links and full map. Keep the walker on the modeled deck through the quartz junction.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route replay | 19 links in both directions |
| Chrome and Three 0.180.0 | Gameplay | 1280 × 800 and simulated phone views |

## III. Procedure

### A. Establish the baseline

1. From the project root inspect experiment 51. The copied model ends at quartz sample 270. The existing trail map has 17 stops and 18 links.

### B. Change one condition

2. Install the graded footprint before terrain rendering. Reuse the trial mesh and join the remaining mine path at its original elevation. Protect the footprint from sculpting, move the High pass sign and exclude nearby pine crowns. Keep the preconstruction survey comparison.
3. Traverse all links with reversal and pause checks. Sample nine positions beneath the ore pack every 0.025 units on the new path in each direction. Verify deck elevations and sculpt protection.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/eastern.png node eastern.browser.mjs`, `node mountain-freight.browser.mjs`, `node phone.browser.mjs` and `node mine-walk.browser.mjs`.

## IV. Results

**TABLE I. Minimum sampled pack clearance**

| Destination | Ground clearance |
|---|---:|
| Quartz vein | 0.825 |
| High pass | 0.740 |

All route tests and browser checks passed. Chrome verified map access, an electrum delivery, restored ore after reset and the original four-trip sluice repair. The production build passed.

![Walker carrying electrum downhill on the wooden eastern stairs](52-eastern.png)

*Fig. 1. Paused on the eastern return with 67 units remaining to High pass.*

## V. Discussion and limitations

Browser checks exercised animated portions of both trips and used Skip to stop for the remaining distance. Simulation covered the full link. Pack sampling does not establish clearance for every limb or camera angle. Mountain freight remains disabled.

## VI. Conclusion and next experiment

Keep the eastern connection open. Test queued cart access when walkers pause or reverse near shared crossings.

## References

[1] [Stair installation](../stair-install.js)
[2] [Directed walks and clearance](../walks.test.mjs)
[3] [Eastern delivery replay](../eastern.browser.mjs)

# 53 · When should a waiting cart enter the rim crossing?

God Mode · 2026-12-15 · Baseline f9883aa
*AI record from queue simulations and Chrome inspection.*

**Abstract—** A timed reservation expired while a walker paused at the rim. Releasing on exit instead kept all 54 trials above the 2.6-unit separation target. The longest cart wait reached 50.8 seconds. Jobs remain in simulation.

**Index Terms—** mountain freight, queueing, trail crossings, pedestrian access

## I. Objective

Preserve arrival order through a pause or reversal, clear the queue after the walker leaves and measure the cost of exclusive access.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Queue replay | 20 Hz, walker 1.85 and cart 6 units/s |
| Chrome and Vite 7.3.8 | Closest approach | 1280 × 800, proposed road |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-dispatch.test.mjs` from the repository root. Trace each mine approach to its last point within 2.6 horizontal units of the road and add a one-unit margin. Predict crossing time at uninterrupted walking pace. Queue three alternating carts two seconds apart, first arrival at one second.

### B. Change one condition

2. Hold the reservation until the walker physically exits. Test uninterrupted travel, a six-second pause and a six-second pause followed by reversal. Start from iron and quartz. Vary first cart arrival over nine offsets from zero through twelve seconds.
3. Check the order and completion of all carts and the walker exit. Exercise duplicate requests and attempts to release another participant's reservation.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=/tmp/dispatch.png node dispatch.browser.mjs` and `node mountain-freight.browser.mjs`.

## IV. Results

**TABLE I. Samples below 2.6 units with the first cart arriving at one second**

| Walker action | Iron timer | Iron exit | Quartz timer | Quartz exit |
|---|---:|---:|---:|---:|
| Walk through | 0 | 0 | 0 | 0 |
| Pause | 9 | 0 | 9 | 0 |
| Pause and reverse | 9 | 0 | 9 | 0 |

Across the 54 exit-based runs all three carts finished in arrival order. Minimum center separation was 2.88 units. Tests, build and browser checks passed.

![A cart and returning iron trail walker at their closest approach by Crater Lake](53-dispatch.png)

*Fig. 1. Caldera → Cart survey → Preview road → Dispatch trial. The last cart waited 49.8 seconds in this example.*

## V. Discussion and limitations

The whole-road reservation increased waits. Counts represent sampled proximity, not distinct collisions. The static view places the cart on existing terrain. Waiting carts have no physical staging positions yet. Each run includes one walker. The longest observed wait was 50.8 seconds.

## VI. Conclusion and next experiment

Keep exit-based release for further tests. Locate waiting areas at both ends before introducing live traffic.

## References

[1] [Queue model](../mountain-dispatch.js)
[2] [Arrival and reversal checks](../mountain-dispatch.test.mjs)
[3] [Comparison UI](../dispatch.browser.mjs)

# 54 · Where can carts wait off the mountain trails?

God Mode · 2026-12-15 · Baseline 0098c2d
*AI record from site surveys and Chrome inspection.*

**Abstract—** Three stationary cart positions fit at each end of the proposed route. Five approaching paths have walker holds at least 3.6 units from the road centerline. Two signposts moved. The rim platforms require up to 1.75 units of support. Access curves remain untested.

**Index Terms—** cart parking, walker clearance, mountain staging, trail signs

## I. Objective

Keep the full parked fleet outside walking routes, the proposed freight road, stair foundations and protected ground.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Horizontal clearance | Three loaded carts, 2 × 3 pads |
| Chrome and Vite 7.3.8 | Parking inspection | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the project root review the queue model [1]. Waiting carts had no physical footprint. The rim sign stood 0.46 units from the proposed approach center. High pass measured 1.40.

### B. Change one condition

2. Search dry sites near each landing. Reject protected, stair or road cells. Check each candidate center against every path segment, sign and proposed road including end aprons. Require at least four units between parked centers.
3. Move both signs outside the approaches. Mark walker holds on the iron, quartz, pear, rice and eastern stair approaches. Steepen the parking camera after the hillside obscured the iron marker.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `PARK=/tmp/bays- node dispatch.browser.mjs` and `node mine-walk.browser.mjs`. Open Caldera → Cart survey → Preview road → Dispatch trial → Parking trial.

## IV. Results

**TABLE I. Horizontal distances and platform height differences in game units**

| Landing | Nearest parked center to trail | Sign to proposed road | Maximum rise | Walker holds |
|---|---:|---:|---:|---:|
| High pass | 2.96 | 2.50 | 0 | 3 |
| Rim | 3.67 | 3.50 | 1.75 | 2 |

The parking survey left terrain heights unchanged. Both browser checks, tests and build passed. Four walking trips still supplied one sluice repair.

![Three loaded carts east of the rim with teal markers on both mine approaches](54-parking.png)

*Fig. 1. Teal markers identify the iron and quartz waiting positions. Parking platforms appear only in the trial.*

## V. Discussion and limitations

This static test uses horizontal center distances. The two mine holds cover arrivals from the western and eastern mine branches. The original shared switchbacks still require exclusive access. The trial places carts directly onto the platforms. It does not establish driveable approaches.

## VI. Conclusion and next experiment

Test entry and exit curves with neighboring bays occupied before adopting the layout.

## References

[1] [Dispatch simulation](../mountain-dispatch.js)
[2] [Parking survey](../mountain-staging.js)
[3] [Clearance checks](../mountain-staging.test.mjs)

# 55 · Can loaded carts reach each parking bay?

God Mode · 2026-12-15 · Baseline 8e12982
*AI record from modeled approaches and browser inspection.*

**Abstract—** Revised bay positions allowed six curves to meet the game’s provisional turn and grade limits. The nearest parked center was 3.74 units away. Platform elevations and shared trail access still need integration.

**Index Terms—** parking approaches, Bézier curves, grade, clearance

## I. Objective

Test entry and reverse exit while both neighboring bays remain occupied. Identify nearby walking paths and protect the paddy channel.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Curve checks | 281 stations per approach, 21 lateral samples |
| Chrome and Vite 7.3.8 | Inspection | 1280 × 800, both landings |

## III. Procedure

### A. Establish the baseline

1. At the repository root inspect [1]. The western High pass bay lies behind the end of the apron, leaving no room for the proposed forward quarter turn. The original rim bays also sit at different distances along the arrival lane.

### B. Change one condition

2. Relocate the proposed bays in a second layout. Connect High pass using four-unit quarter turns. Branch east of the rim apron. The first outer bend measured 3.05 units in radius. Moving the split earlier reached a paddy cell. Shorten the terminal straight to 0.35 and place the split at x = −41.1.
3. Reverse each sampled path for exit. Measure center gaps to the other two carts. Flag walking routes within 2.6 units and move the five walker holds beyond 3.6 units from all approaches. Check protected cells and allow the modeled buried crossing only with over four units of cover.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `BAY=/tmp/curves- node dispatch.browser.mjs`. Choose Approaches under Parking trial.

## IV. Results

**TABLE I. Revised layout extrema**

| Landing | Minimum radius | Peak grade | Nearest parked center | Nearby trails per approach |
|---|---:|---:|---:|---:|
| High pass | 3.97 | 5.35% | 4.00 | 4 |
| Rim | 3.55 | 21.00% | 3.74 | 3 |

The modeled conduit crossing retained at least 4.93 units of cover. All twelve directional checks passed, as did browser navigation, automated tests and build.

![Gold curve to the third rim bay with cyan alternatives and pink walker stops](55-approaches.png)

*Fig. 1. The third rim approach had the tightest turn and closest parked neighbor.*

## V. Discussion and limitations

The overlay displays candidate centerlines and pad locations. The trial measures horizontal center spacing. It assumes reverse exit and does not test a turnaround. Nearby trail counts include shared approach zones. Platform heights, body clearance and dispatch timing require further checks. No live traffic was enabled.

## VI. Conclusion and next experiment

Fit the revised platform levels to their approaches, then sweep the full loaded cart through the resulting junctions.

## References

[1] [Original parking survey](../mountain-staging.js)
[2] [Approach geometry](../mountain-approach.js)
[3] [Bidirectional checks](../mountain-staging.test.mjs)

# 56 · Can parking decks share the hillside with stairs and irrigation?

God Mode · 2026-12-15 · Baseline b09760e
*AI record from terrain simulations and browser inspection.*

**Abstract—** Six parking pads passed loaded terrain checks on copied ground. The Rim requires grading. High pass shares a level stretch of eastern stairs.

**Index Terms—** parking, grading, irrigation, freight

## I. Objective

Can each approach reach a level pad without removing stair supports or exposing the buried channel?

## II. Equipment and materials

| Item | Configuration |
|---|---|
| Simulation | Node 26.15.0, quarter-unit terrain |
| Preview | Vite 7.3.8, Playwright Core 1.56.1, Chrome 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Compare the three Rim endpoints from experiment 55. They ended at 17.82, 17.82 and 17.61. Count shared stair cells before including the terminal connector (eight).

### B. Change one condition

2. Set a common deck profile per landing [1]. Flatten the Rim beyond x = −33.5 and match the High pass surface to the plank tops.
3. Clip the 1.92-wide lanes including terminal connectors against terrain cells. Grade a copy beneath the lanes and pads, leaving stair cells unchanged [2].

### C. Verify

4. Run `node mountain-staging.test.mjs`, `make test` and `node_modules/.bin/vite build` [3].
5. With Vite on port 4173 run `BAY=/tmp/platform- node dispatch.browser.mjs`. Inspect Deck fit and return to walking.

## IV. Results

**TABLE I. Modeled grading by landing**

| Landing | Pad elevation | Cut cells | Fill cells | Shared stair cells | Terrain hits |
|---|---:|---:|---:|---:|---:|
| Rim | 18.24 | 73 | 22 | 0 | 0 in 6 runs |
| High pass | 0.06 | 0 | 0 | 12 | 0 in 6 runs |

Minimum modeled channel cover was 5.10 units. No protected conflicts remained. Tests, build and Chrome checks passed.

![Rim deck overlay with the third bay selected](56-platform.png)

Fig. 1. Gold marks the selected full-width approach. Teal shows the other two bays.

## V. Discussion and limitations

The overlay shows candidate widths over live terrain. The sweeps check body, load and driver against copied terrain in both orientations. They exclude wheels and moving pedestrians. The High pass trial assumes a raised terminal while the main road still ends at zero.

## VI. Conclusion and next experiment

Join the terminal grade and earthworks to the main road and check the complete route before enabling traffic.

## References

[1] [Deck profiles](../mountain-approach.js)
[2] [Parking earthworks](../parking-deck.js)
[3] [Staging tests](../mountain-staging.test.mjs)

# 57 · Can loaded carts travel between all six bays?

God Mode · 2026-12-15 · Baseline a4d53ef
*AI development record from simulated routes and Chrome inspection.*

**Abstract—** A four-unit transition connected the High pass platform to the freight climb. All 18 directed trips cleared the combined terrain. Walking routes overlap every trip, so freight remains in preview.

**Index Terms—** freight, switchbacks, terrain clearance, pedestrian access

## I. Objective

Test every pair of bays in both directions with continuous grades at or below 25%, zero loaded terrain contacts and unchanged live terrain.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry tests | Darwin arm64 |
| Vite 7.3.8 and Playwright Core 1.56.1 | UI check | Chrome 1280 × 800 |
| Experiment 56 | Baseline | Three pads per landing |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-staging.test.mjs`. The separate decks required 73 cuts and 22 fills at the Rim and none at High pass [1]. The road still began 0.06 below the stair surface.

### B. Change one condition

2. Join the layouts with a cubic transition matching the first straight after four units. Merge each cell at the lowest required base, preserving stair cells. Divide each terminal connector into 20 intervals [2].
3. Sweep the loaded body, cargo and driver on fresh copied terrain for each direction of nine bay pairs. Record proximity to sampled walking routes separately.

### C. Verify

4. Repeat `node mountain-staging.test.mjs`, then run `make test` and `node_modules/.bin/vite build`. Verify sample spacing below 0.15, grade, channel cover and unchanged live heights [3].
5. With Vite on port 4173 run `THROUGH=/tmp/through.png node dispatch.browser.mjs`. Inspect Through route, return to the bay and finish the dispatch and walking checks [4].

## IV. Results

**TABLE I. Combined route trial**

| Measure | Observation | Evidence |
|---|---:|---|
| Directed trips clear of terrain | 18 of 18 | [3] |
| Cells surveyed / cut / filled | 516 / 231 / 106 | [2] |
| Shared stair cells / protected conflicts | 12 / 0 | [3] |
| Trips with potential walker overlap | 18 of 18 | [3] |

Tests, build and browser checks passed.

![Gold freight route and pink shared stretches beside the caldera](57-through.png)

*Fig. 1. The first High pass bay connects to the first Rim bay. Pink marks potential walker overlap along the switchbacks.*

## V. Discussion and limitations

The overlay shows one uphill pairing. The sweep measures static trail proximity. It cannot establish simultaneous contact or wheel support. Live terrain and dispatch remain unchanged.

## VI. Conclusion and next experiment

Test walker holds with pauses and reversals. Require eventual release and zero simultaneous contacts on the joined route.

## References

[1] [Separate deck trial](56-platform.png)
[2] [Combined grading and sweeps](../parking-deck.js)
[3] [Geometry checks](../mountain-staging.test.mjs)
[4] [Browser walkthrough](../dispatch.browser.mjs)

# 58 · Can a walker turn back without meeting a loaded cart?

God Mode · 2026-12-15 · Baseline 661d1cf
*AI development record from paired simulations and Chrome inspection.*

**Abstract—** Reserving the entire climb until exit kept all 1,296 traveler pairs above the 2.6-unit threshold. The worst wait reached 164.55 seconds, motivating a passing refuge before live use.

**Index Terms—** dispatch, switchbacks, pedestrian clearance, waiting time

## I. Objective

Require both travelers to finish and maintain at least 2.6 units between sampled centers during walking, pauses and reversals.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Preview | Chrome 1280 × 800 |
| Experiment 57 | Routes | 18 freight trips, five outer holds |

## III. Procedure

### A. Establish the baseline

1. In the repository root run `node mountain-dispatch.test.mjs`. The prior 54 Rim cases passed with minimum spacing 2.88. Those trips omitted the joined parking approaches [1].

### B. Change one condition

2. Pair each cart trip with six walker endpoint combinations in both directions. Walk through, pause six seconds or pause and reverse at the far junction. Use speeds of 1.85 and 6 units per second for walking and freight respectively [2].
3. Compare simultaneous unguarded starts against both priority orders with a shared reservation. Keep waiting and arrived travelers present. Defer release until the end of each step to prevent same-step handoff. The initial pear example had zero unguarded breaches, so use rice for the visible comparison.

### C. Verify

4. Repeat `node mountain-dispatch.test.mjs`, then run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `HOLDS=/tmp/holds58b.png node dispatch.browser.mjs`. Exercise both actions and return to walking [3].

## IV. Results

**TABLE I. Paired trips with any sampled separation below 2.6 units**

| Condition | Pairs below threshold | Evidence |
|---|---:|---|
| Simultaneous starts | 495 of 648 | [1] |
| Whole-route reservation | 0 of 1,296 | [1] |

All guarded pairs finished. Minimum measured spacing was 2.966 units. Maximum wait was 164.55 seconds. Suite, build and Chrome checks passed.

![Five teal waiting points beside the gold switchbacks](58-holds.png)

*Fig. 1. The rice trail reversal produced 19 samples below threshold without a hold and zero with one.*

## V. Discussion and limitations

The trial measures horizontal center spacing every 0.05 seconds with one cart and one walker. It omits crowds and continuous collision detection. Waiting for an entire round trip could leave freight idle for nearly three minutes.

## VI. Conclusion and next experiment

Keep freight in preview. Test a passing refuge against the same matrix and require a shorter maximum wait without clearance failures or stranded travelers.

## References

[1] [Dispatch matrix](../mountain-dispatch.test.mjs)
[2] [Traveler simulation](../mountain-dispatch.js)
[3] [Chrome checks](../dispatch.browser.mjs)

# 59 · Can a passing refuge shorten the switchback wait?

God Mode · 2026-12-15 · Baseline 39cae00
*AI development record from paired timing trials and Chrome inspection.*

**Abstract—** Releasing the road at a proposed eastern hairpin refuge reduced the longest combined wait from 164.55 to 82.35 seconds. All 1,296 staged pairs finished above the spacing threshold. The spur still needs a physical survey.

**Index Terms—** freight, passing refuge, dispatch, pedestrian access

## I. Objective

Reduce the worst combined wait while maintaining release and at least 2.6 units between sampled centers.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Preview | Chrome 1280 × 800 |
| Experiment 58 | Control | 18 cart trips, 36 walks, two priority orders |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-dispatch.test.mjs`. Whole-route reservations produced a 164.55-second maximum wait [1].
2. Sample the mountain trail every half unit against road and approach points. The greatest observed gap was 2.17 units, below the threshold. Inspect nearby terrain for an unprotected site.

### B. Change one condition

3. Add a proposed spur to (−37.5, −23.5). When a walker enters first, release the reservation at the refuge and wait there until the cart finishes. Preserve cart-first behavior [2].
4. Include the walk out and back in the simulation. Sum each traveler’s stationary queue time per pair. Check the centerline against protected cells.

### C. Verify

5. Repeat `node mountain-dispatch.test.mjs`, then run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `REFUGE=/tmp/refuge59.png node dispatch.browser.mjs`. Compare both modes and return to walking [3].

## IV. Results

**TABLE I. Matched simulations [1]**

| Reservation | Finished | Minimum spacing (units) | Maximum combined wait (s) |
|---|---:|---:|---:|
| Whole route | 1,296 | 2.966 | 164.55 |
| Refuge | 1,296 | 2.966 | 82.35 |

Maximum staged waits were 53.85 seconds for carts and 28.50 for walkers. Tests, build and Chrome checks passed.

![Pink spur inside the eastern hairpin, with waiting time comparison](59-refuge.png)

*Fig. 1. The rice trail reversal shows a cart wait of 45.4 seconds with the refuge. The walker waits 26.9 seconds.*

## V. Discussion and limitations

A walker arriving first now waits partway through the climb. Combined queue time excludes movement along the spur. The timing model assumes horizontal travel at walking speed. The preview leaves live terrain unchanged. Only the centerline was screened for protected cells.

## VI. Conclusion and next experiment

Survey the full spur and standing pad, model stair travel and repeat the clearance and wait checks before live use.

## References

[1] [Paired regression tests](../mountain-dispatch.test.mjs)
[2] [Reservation handoff](../mountain-dispatch.js)
[3] [Chrome checks](../dispatch.browser.mjs)

# 60 · Does the refuge fit the eastern hairpin?

God Mode · 2026-12-15 · Baseline ecd12fd
*AI development record from terrain, dispatch and Chrome trials.*

**Abstract—** A ten-section approach and square standing pad cleared walker and loaded-cart checks after merging two shared road cells. Including the slope increased maximum combined waiting by 0.40 seconds. The trial remains isolated from live terrain.

**Index Terms—** refuge, terrain grading, clearance, dispatch

## I. Objective

Fit the entire footprint without disturbing protected cells, then repeat the paired timing comparison.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | UI | Chrome 1280 × 800 |
| Experiment 59 | Control | Horizontal spur, 1,296 pairs |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-dispatch.test.mjs`. The horizontal trial reached 82.35 seconds of combined waiting [1].

### B. Change one condition

2. Raise ten 0.85-wide sections from 11.75 to 12.25 in 0.05 increments. Fit a one-unit square pad and eight posts. Round each sloped section’s travel time up to the simulation tick [2].
3. Clipping the width against copied ground exposed two shared road cells. Skipping them left 15 terrain intrusions. Use the lower base at each overlap and sweep against voxel columns extended to the tops of the treads and pad [3].

### C. Verify

4. Repeat the dispatch tests and run `make test` and `node_modules/.bin/vite build`. Remove a duplicated rendering block caught by the build and rerun both checks.
5. With Vite on port 4173 run `FOOTING=/tmp/foot60b.png node dispatch.browser.mjs`. Inspect Footing, return to the refuge and complete the walking checks [4].

## IV. Results

**TABLE I. Copied terrain and timing checks**

| Measure | Result | Evidence |
|---|---:|---|
| Cells cut / filled / protected conflicts | 5 / 1 / 0 | [3] |
| Walker samples clear per direction | 84 of 84 | [1] |
| Loaded body, cargo and driver runs clear | 18 of 18 | [1] |
| Guarded pairs finished without sampled breaches | 1,296 of 1,296 | [1] |
| Maximum combined wait | 82.75 s | [1] |

Tests, production build and Chrome checks passed.

![Pink standing pad and amber approach on the graded hillside](60-footing.png)

*Fig. 1. Isolated footing view in the refuge trial.*

## V. Discussion and limitations

The measured wait includes rounding at tread boundaries. Walking speed is assumed constant along the slope. Loaded sweeps exclude wheel support. One walker and one cart cannot establish queue behavior.

## VI. Conclusion and next experiment

Keep live terrain unchanged. Test three staggered carts and a reversing walker for release order, completion and clearance.

## References

[1] [Dispatch checks](../mountain-dispatch.test.mjs)
[2] [Travel model](../mountain-dispatch.js)
[3] [Footing model](../refuge-footing.js)
[4] [Browser checks](../dispatch.browser.mjs)

# 61 · Can three freight carts share the refuge with a reversing walker?

God Mode · 2026-12-15 · Baseline c398082
*AI development record from queue simulations and Chrome inspection.*

**Abstract—** Three loaded carts and a reversing walker completed all 384 trials in cart request order. Sampled center spacing stayed above the design thresholds. A 153.5-second individual wait warrants further scheduling tests.

**Index Terms—** freight queues, refuge, pedestrian priority, dispatch

## I. Objective

Require completion and first-in-first-out cart release while maintaining 3.1 units between carts and 2.6 between a walker and a cart, including parked positions.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | UI | Chrome 1280 × 800 |
| Experiment 60 | Control | One walker and one cart |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-dispatch.test.mjs`. The paired trial measured a minimum walker gap of 2.966 units. It excluded other parked carts [1].

### B. Change one condition

2. Assign one loaded cart to each matching bay pair. Test eight direction combinations, twelve directed walks and four schedules covering early, staggered, late and simultaneous requests [1].
3. Keep all travelers present before requests and after arrival. Sample every pair each tick. At the refuge release the road and requeue the walker behind pending requests [2].

### C. Verify

4. Repeat the dispatch tests. Run `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `QUEUE=/tmp/queue61.png node dispatch.browser.mjs`. Step through five releases, replay and return to walking [3].

## IV. Results

**TABLE I. Three-cart queue matrix [1]**

| Measure | Observation |
|---|---:|
| Completed in cart request order | 384 of 384 |
| Sampled clearance breaches | 0 |
| Minimum cart spacing | 3.281 units |
| Minimum walker spacing | 2.966 units |
| Longest individual wait | 153.5 s |

Tests, build and Chrome checks passed.

![Purple cart parked beside waiting carts while the white walker holds inside the hairpin](61-queue.png)

*Fig. 1. At 73.3 seconds the purple cart has parked at High pass. Orange and blue are still waiting.*

## V. Discussion and limitations

The maximum measures individual waiting time. Experiment 60 reported combined waiting time for a pair. The replay shows release positions. It excludes continuous collision checks, arbitrary bay assignments and a second walker. Live freight remains off.

## VI. Conclusion and next experiment

Trace the longest queue and test a second opportunity to yield on the return walk. Preserve cart order and clearance while reducing maximum individual waiting.

## References

[1] [Queue matrix](../mountain-dispatch.test.mjs)
[2] [Queue model](../mountain-dispatch.js)
[3] [Browser replay](../dispatch.browser.mjs)

# 62 · Who waits when carts arrive after the first refuge stop?

God Mode · 2026-12-15 · Baseline c27f8a4
*AI development record from matched queue simulations and Chrome inspection.*

**Abstract—** Giving a reversing walker a second chance to yield reduced maximum individual waiting by 35.55 seconds. The walker in the longest queue incurred 82.8 seconds of delay, so the change remains a preview.

**Index Terms—** queue fairness, freight, pedestrian delay, refuge

## I. Objective

Identify the longest wait and reduce it without changing cart request order, losing travelers or breaching sampled spacing.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Timing | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |
| Experiment 61 | Control | 384 matched queues |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-dispatch.test.mjs` at the repository root. Record each traveler’s wait in the longest queue [1]. The walker started on the Rim quartz approach and reversed at High pass. Uphill orange, blue and purple carts requested the road at 55, 60 and 70 seconds after the walker started.

### B. Change one condition

2. On retracing the spur junction, detour only when a requested cart still needs the road. Reuse the sloped approach, release at the pad and rejoin the queue [2]. Repeat the original schedules and direction combinations.

### C. Verify

3. Repeat the dispatch tests, `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `LATE=/tmp/late62.png node dispatch.browser.mjs`. Verify both release sequences and return to walking [3].

## IV. Results

**TABLE I. Individual waits in the longest baseline queue, seconds [1]**

| Traveler | One stop | Conditional return |
|---|---:|---:|
| Walker | 0.00 | 82.80 |
| Orange | 113.15 | 77.60 |
| Blue | 136.65 | 101.10 |
| Purple | 153.50 | 117.95 |

The second stop occurred in 96 of 384 trials. All finished in cart request order. Minimum walker and cart-pair distances remained 2.966 and 3.281 units respectively. Tests, build and Chrome replays passed.

![Two carts parked at the Rim while purple waits and the walker holds at the refuge](62-late.png)

*Fig. 1. The fourth release shows blue parked at 188 seconds. Purple is next.*

## V. Discussion and limitations

The last cart gained 35.55 seconds while the walker waited for all three carts. The comparison measures stationary waiting and excludes the extra walking distance. It covers one reversing walker and three matching bay pairs. Live dispatch remains unchanged.

## VI. Conclusion and next experiment

Compare one, two and three cart releases before the walker resumes. Measure both groups’ waits and completion times under the same clearance checks.

## References

[1] [Matched queue tests](../mountain-dispatch.test.mjs)
[2] [Return stop model](../mountain-dispatch.js)
[3] [Replay checks](../dispatch.browser.mjs)

# 63 · How many carts should pass before the walker resumes?

God Mode · 2026-12-15 · Baseline db8c778
*AI development record from matched simulations and Chrome replay.*

**Abstract—** Letting one cart pass reduced mean walker delay to 28.5 seconds in late queues. Three releases minimized aggregate waiting. All policies finished at the same time within each matched schedule, so the preview exposes the tradeoff.

**Index Terms—** queue fairness, pedestrian delay, freight, release order

## I. Objective

Compare stationary waits and completion time while preserving cart order, sampled spacing and release.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Queue model | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |
| Experiment 62 | Control | 384 matched schedules |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-dispatch.test.mjs` at the repository root. With all three carts passing, 96 trials used a return stop and maximum walker delay reached 82.8 seconds [1].

### B. Change one condition

2. Insert the returning walker behind one, two or three queued requests at the refuge. Keep cart order and the initial release unchanged [2]. Compare all schedules and calculate means separately for the 96 affected cases.

### C. Verify

3. Repeat the dispatch test, `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `LIMIT=/tmp/limit63.png node dispatch.browser.mjs`. Select all three limits and check when the walker returns [3].

## IV. Results

**TABLE I. Seconds per late schedule, means except maximum cart wait [1]**

| Carts passing | Walker wait | Wait per cart | Maximum cart wait | Sum of waits | Last finish |
|---|---:|---:|---:|---:|---:|
| 1 | 28.50 | 116.28 | 157.10 | 377.34 | 247.18 |
| 2 | 55.35 | 101.90 | 157.10 | 361.05 | 247.18 |
| 3 | 82.80 | 87.52 | 117.95 | 345.36 | 247.18 |

All 1,152 policy runs finished in cart order without sampled clearance breaches. The 288 unaffected schedules had identical waits across limits. Tests, build and Chrome replay passed.

![One-cart limit selected with the walker back and two carts waiting](63-limits.png)

*Fig. 1. In this individual replay the walker returned at 200.3 seconds after orange passed.*

## V. Discussion and limitations

The single shared road stays occupied regardless of release order. A shorter batch shifts waiting to more travelers. Three remains the preview default for its lower total wait. These results cover a single walker and do not establish a live scheduling policy.

## VI. Conclusion and next experiment

Introduce a second walker. Test exclusive use of the standing pad, spacing, request order and release before road integration.

## References

[1] [Matched tests](../mountain-dispatch.test.mjs)
[2] [Queue policy](../mountain-dispatch.js)
[3] [Browser comparison](../dispatch.browser.mjs)

# 64 · Can two walkers share one refuge with three carts?

God Mode · 2026-12-15 · Baseline 59b3d43
*AI development record from timed queue trials and Chrome inspection.*

**Abstract—** Reserving the pad before requesting the road kept the refuge exclusive in 640 trials. Every traveler finished, but one waited 254.55 seconds. The preview exposes that delay before live integration.

**Index Terms—** pedestrian access, reservation, freight, queue delay

## I. Objective

Require one walker at most on the standing pad, eventual release, cart request order and no sampled spacing breaches.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |
| Experiment 63 | Control | Single reversing walker and three carts |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-dispatch.test.mjs` at the repository root. The single-walker control recorded 82.8 seconds of mean walker waiting for late queues with three releases [1].

### B. Change one condition

2. Add another reversing walker from a distinct hold. Reserve the pad before road entry and retain it until the walker finishes. This leaves the road available for the occupant to exit [2].
3. Compare 20 ordered hold pairs, four arrival offsets (0, 12, 60 and 180 seconds), four cart direction patterns and two request schedules. Check horizontal center distances against 0.8 units between walkers, 2.6 between walkers and carts and 3.1 between carts.

### C. Verify

4. Repeat dispatch checks through `make test` and run `node_modules/.bin/vite build`. With Vite on port 4173 run `PAIR=/tmp/pair64.png node dispatch.browser.mjs`. Step through seven releases, replay and return to one walker [3].

## IV. Results

**TABLE I. Repeated walker arrivals [1]**

| Measure | Observation |
|---|---:|
| Completed in cart request order | 640 of 640 |
| Peak simultaneous pad occupants | 1 |
| Minimum walker separation | 3.579 units |
| Minimum walker to cart separation | 2.966 units |
| Minimum cart separation | 3.281 units |
| Maximum individual wait | 254.55 s |

The first 320 early-cart cases reached 250.95 seconds. Late requests raised the maximum. Tests, production build and Chrome checks passed.

![Green walker at the pink refuge after the white walker returned](64-pair.png)

*Fig. 1. Green reaches the refuge in the sixth release. White has returned to the rice trail.*

## V. Discussion and limitations

Whole-trip ownership serializes pedestrians even when they could travel together. The model includes two reversing walkers starting at distinct holds. It excludes shared starting positions and continuous collision checks. Live traffic remains unchanged.

## VI. Conclusion and next experiment

Test whether walkers traveling in the same direction can depart together while keeping the single pad exclusive. Compare delay, completion and spacing against this baseline.

## References

[1] [Arrival matrix](../mountain-dispatch.test.mjs)
[2] [Reservation logic](../mountain-dispatch.js)
[3] [Replay checks](../dispatch.browser.mjs)

# 65 · Can walkers share departure time on separate approach paths?

God Mode · 2026-12-15 · Baseline 8c70b5c
*AI development record from matched simulations and Chrome inspection.*

**Abstract—** Overlapping travel on separate approach paths saved the second walker 3.25 seconds on average in 256 same-side trials. The worst wait across all schedules remained 254.55 seconds because opposing walkers still waited outside.

**Index Terms—** pedestrian access, refuge, approach paths, waiting time

## I. Objective

Reduce same-side waiting while preserving exclusive refuge use, clearance, trip completion and cart order.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |
| Experiment 64 | Control | 640 schedules with two reversing walkers |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-dispatch.test.mjs`. The original pad reservation serialized both walkers. Maximum individual waiting reached 254.55 seconds [1].

### B. Change one condition

2. Once all carts park and the first walker returns along a separate branch, allow the next same-side walker to approach the junction. Reserve one unit of travel before the shared section [2]. Keep opposing departures serialized.

### C. Verify

3. Repeat the dispatch tests through `make test`. Compare every traveler’s wait, cart order, occupancy, completion and spacing against the control.
4. Run `node_modules/.bin/vite build` and, with Vite on port 4173, `SHARED=/tmp/shared65.png node dispatch.browser.mjs`. The first walkthrough exposed a missing display binding for the shared duration. Bind it and rerun the build and Chrome walkthrough [3].

## IV. Results

**TABLE I. Matched waiting times in seconds [1]**

| Measure | Original | Shared approach |
|---|---:|---:|
| Same-side maximum | 254.55 | 252.50 |
| Overall maximum | 254.55 | 254.55 |
| Minimum walker separation (world units) | 3.579 | 3.579 |

All 640 trial queues completed in order without sampled clearance breaches or shared pad occupancy. The 256 same-side cases saved 832 seconds in aggregate. Cart and first-walker waits stayed unchanged. Tests, build and Chrome replay passed.

![Rice and pear trail replay showing the second walker approaching the junction](65-shared.png)

*Fig. 1. The rice and pear trial reduced the green walker’s wait by 1.55 seconds.*

## V. Discussion and limitations

The overlap only covers separate approach branches once carts have parked. Travelers still use the switchbacks individually. The simulation assumes distinct starting holds and fixed walking speed. Live traffic remains unchanged.

## VI. Conclusion and next experiment

Investigate closer off-road waiting points for opposing arrivals. Compare overall maximum waiting while preserving clearance and release across the same schedules.

## References

[1] [Matched schedules](../mountain-dispatch.test.mjs)
[2] [Approach timing](../mountain-dispatch.js)
[3] [Browser comparison](../dispatch.browser.mjs)

# 66 · Can opposing walkers wait closer to the junction?

God Mode · 2026-12-15 · Baseline 67aefe9
*AI development record from matched queue tests and Chrome inspection.*

**Abstract—** Moving an opposing walker forward on the approach after carts parked saved 3.42 seconds on average in 384 opposing cases. The maximum across all schedules fell by 1.25 seconds. Long waits remain a limitation.

**Index Terms—** pedestrian clearance, freight, waiting points, switchbacks

## I. Objective

Reduce maximum waiting without changing cart order, first-walker timing or exclusive pad use. Keep waiting walkers clear of freight lanes and parking pads.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |
| Experiment 65 | Control | 640 schedules with same-side overlap |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-dispatch.test.mjs`. The control maximum was 254.55 seconds. Opposing walkers waited at the outer holds [1].

### B. Change one condition

2. Permit forward movement once carts park and the reversing leader clears the far junction. An initial one-unit junction buffer omitted nearby curved lanes. Replace it with distances to all road and approach segments and six pad rectangles [2].
3. Stop before the first sample with less than 0.4 units of walker radius plus 0.0925 units of travel to an edge. Retain the original reservation for the shared climb.

### C. Verify

4. Repeat the matrix through `make test` and run `node_modules/.bin/vite build`. With Vite on port 4173 run `NEAR=/tmp/near66.png node dispatch.browser.mjs`. Toggle Closer stop and Outer stop and check the existing replay controls [3].

## IV. Results

**TABLE I. Matched schedule results [1]**

| Measure | Observation |
|---|---:|
| Completed with cart order and exclusive pad use | 640 of 640 |
| Opposing schedules improved | 384 of 384 |
| Aggregate opposing savings | 1,312 s |
| Maximum wait before / after | 254.55 / 253.30 s |
| Minimum walker separation | 3.579 units |

No sampled clearance breaches occurred. Cart and first-walker waits were unchanged. Tests, build and Chrome replay passed.

![Green walker at the closer Rim stop after the white walker returned](66-near.png)

*Fig. 1. The illustrated opposing trip saved 5.60 seconds.*

## V. Discussion and limitations

Approach travel accounts for little of the overall delay. The trial uses static horizontal lane edges and fixed speeds. It leaves live traffic unchanged. The remaining wait exceeds four minutes in the worst case.

## VI. Conclusion and next experiment

Keep scheduling in preview. Assemble the supported road on copied terrain and verify wheels, irrigation and trail access before live integration.

## References

[1] [Matched schedules](../mountain-dispatch.test.mjs)
[2] [Edge survey and queue logic](../mountain-dispatch.js)
[3] [Replay checks](../dispatch.browser.mjs)

# 67 · Does the joined freight deck preserve wheel contact and Rim access?

God Mode · 2026-12-15 · Baseline a28740e
*AI development record from surface sampling and Chrome inspection.*

**Abstract—** A triangular road surface with 280 modeled posts supported all sampled wheel locations on 18 directed trips. The channel retained 5.10 units of cover. A 5.25-unit break on the Quartz approach prevents live integration.

**Index Terms—** freight deck, wheel contact, irrigation, mine access

## I. Objective

Verify that the combined grade and refuge support the carts without isolating the Rim trails or exposing irrigation.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry | Darwin arm64, copied quarter-unit terrain |
| Vite 7.3.8 and Playwright Core 1.56.1 | Preview | Chrome 1280 × 800 |
| Joined road | Control | Six bays and 18 directed trips |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-staging.test.mjs`. The prior trial covered 516 cells and checked loaded body clearance. It lacked wheel checks against a joined mesh [1].

### B. Change one condition

2. Assemble strips and pads with shared apron endpoints over the refuge grading. Index triangles by voxel and project each wheel onto the highest intersecting face. Use the existing 0.25-unit crossfall limit [2].
3. Sample three Rim routes every 0.05 units against the proposed deck or graded ground. Flag raw steps above one unit for investigation. Measure cover at the affected conduit cells.

### C. Verify

4. Repeat staging tests through `make test` and run `node_modules/.bin/vite build`. With Vite on port 4173 run `BUILT=/tmp/built67.png node dispatch.browser.mjs`. Inspect Built road and Quartz crossing before returning to the route map [3].

## IV. Results

**TABLE I. Surface survey, world units unless counted**

| Measure | Result |
|---|---:|
| Off-deck samples across 18 trips | 0 |
| Maximum crossfall | 0.176 |
| Minimum affected channel cover | 5.10 |
| Maximum High pass and Iron route steps | 0.75 each |
| Maximum Quartz route step | 5.25 |

Tests, production build and Chrome walkthrough passed. The regression explicitly detects the unresolved Quartz break.

![Red marker on the Quartz hillside above the three Rim parking branches](67-supported.png)

*Fig. 1. The red marker locates the break near x = −35.96 and z = −36.58 on the copied hillside.*

## V. Discussion and limitations

Wheel projection checks deck coverage and crossfall. It does not simulate suspension or structural loads. Raw centerline steps identify hazards without proving full-width pedestrian access. No live terrain or dispatch changes were made.

## VI. Conclusion and next experiment

Restore Quartz access around the parking cut and check walker clearance from posts and deck before integration.

## References

[1] [Staging checks](../mountain-staging.test.mjs)
[2] [Supported surface](../supported-road.js)
[3] [Browser verification](../dispatch.browser.mjs)

# 68 · Can a boardwalk bypass the Quartz parking cut?

God Mode · 2026-12-16 · Baseline 478c143
*AI development record from copied terrain and Chrome inspection.*

**Abstract—** A curved boardwalk skirted the 5.25-unit terrain break with a maximum rise of 0.12 units between sections. All 798 walker samples cleared modeled obstructions. The route remains a preview pending end-to-end travel checks.

**Index Terms—** caldera rim, mine access, boardwalk, irrigation

## I. Objective

Restore a continuous walking surface across the damaged section while preserving road geometry and irrigation cover.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry | Darwin arm64, copied quarter-unit terrain |
| Vite 7.3.8 and Playwright Core 1.56.1 | Preview | Chrome 1280 × 800 |
| Experiment 67 | Control | Supported road and original Quartz trail |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-staging.test.mjs`. The original Quartz centerline crosses a 5.25-unit step beside the parking branches [1].

### B. Change one condition

2. Fit three cubic curves from the Rim to station 21 of the Quartz trail. Bound the height from both ends. Clip 0.85-unit-wide treads against the terrain and lower six unprotected cells on a copy [2].
3. Place 17 supports outside the channel and freight footprint. Sample walker clearance, deck overlap and the shared landing. Compare conduit cover with the control.

### C. Verify

4. Repeat staging checks through `make test` and run `node_modules/.bin/vite build`. With Vite on port 4173 run `BYPASS=/tmp/bypass68.png node dispatch.browser.mjs`. Toggle Try bypass and Original cut in Quartz crossing [3].

## IV. Results

**TABLE I. Copied boardwalk geometry [1]**

| Measure | Result |
|---|---:|
| Walker samples clear | 798 of 798 |
| Maximum section rise | 0.120 units |
| Maximum landing lip | 0.110 units |
| Deck overlap beyond landing | 0 samples |
| Channel cover | 5.10 units |

All 18 freight wheel sweeps stayed on the unchanged deck. Tests, build and Chrome walkthrough passed.

![Teal boardwalk curving above the gold Rim parking approaches](68-bypass.png)

*Fig. 1. The boardwalk crosses the hillside above the parking cut and rejoins the mine trail.*

## V. Discussion and limitations

The original drop remains visible in the control. The bypass covers the affected section only. The survey checks the tread footprint and a standing walker. It excludes loaded packs, moving traffic at the landing and structural loads. Live terrain and route choices are unchanged.

## VI. Conclusion and next experiment

Join the boardwalk to the remaining mine route on a copy. Walk both ways with a pack and check the eastern stairs and dispatch holds.

## References

[1] [Staging checks](../mountain-staging.test.mjs)
[2] [Boardwalk model](../quartz-bypass.js)
[3] [Browser comparison](../dispatch.browser.mjs)

# 69 · Can a loaded walker reach Quartz by the bypass?

God Mode · 2026-12-16 · Baseline 582973b
*AI development record from route simulations and Chrome inspection.*

**Abstract—** A copied 38.56-unit route connected the boardwalk to Quartz with 0.825 units of minimum sampled pack clearance. Both directions finished, and the eastern stair connection retained its original geometry. Moving dispatch still needs the revised route.

**Index Terms—** mine access, boardwalk, pack clearance, cart dispatch

## I. Objective

Test two-way travel and preserve the eastern stair landing while finding a waiting point clear of loaded carts.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.025-unit pack sampling |
| Vite 7.3.8 and Playwright Core 1.56.1 | Preview | Chrome 1280 × 800 |
| Experiment 68 | Control | Boardwalk ending at original station 21 |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect the original stair join at distance 32.338 from the Rim. The trial boardwalk ended before this join [1].

### B. Change one condition

2. Attach the original tail to a copy of the boardwalk and shift the copied stair route’s reference distance. Sample nine pack offsets in both directions. Find the first waiting point at least 3.6 units from the cart centerlines [2].
3. A whole-cell approximation flagged 13 body samples on the first cart run. Replace that approximation for narrow structures with oriented plank and post bounds. Check positive and negative contact fixtures [3].

### C. Verify

4. Run `node mountain-staging.test.mjs`, `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `TRIP=/tmp/trip69b.png node dispatch.browser.mjs`. Check the waiting point, reversal, pause and both departures. Repeat the build and walkthrough after moving the camera to the lake side to avoid hillside occlusion.

## IV. Results

**TABLE I. Copied route checks [1]**

| Measure | Result |
|---|---:|
| Completed directed trips including stairs | 4 of 4 |
| Minimum sampled pack clearance | 0.825 units |
| Matching eastern stair samples | 1,001 of 1,001 |
| Waiting point distance from Rim | 8.50 units |
| Loaded cart sweeps clear with walker waiting | 18 of 18 |

Tests, build and Chrome walkthrough passed.

![Loaded walker at the new Quartz waiting point on the teal boardwalk](69-trip.png)

*Fig. 1. The pack preview can pause, reverse or jump to the waiting point.*

## V. Discussion and limitations

The trial uses a stationary walker during cart sweeps. It checks the pack against terrain and freight deck heights. Full route completion was simulated in Node. Chrome checks exercised the controls. Live dispatch, terrain and cargo remain unchanged.

## VI. Conclusion and next experiment

Run the moving dispatch matrix with the copied route and revised waiting point before enabling live use.

## References

[1] [Route checks](../mountain-staging.test.mjs)
[2] [Copied mine route](../quartz-trip.js)
[3] [Loaded cart bounds](../cart-clearance.js)

# 70 · Can two walkers share the revised Quartz approach with three carts?

God Mode · 2026-12-16 · Baseline 51cea05
*AI development record from moving queue simulations and Chrome inspection.*

**Abstract—** The revised Rim waiting point and copied eastern stair route passed 768 two-walker dispatch cases. The minimum sampled walker-to-cart gap was 3.50 units. Maximum waiting reached 252.5 seconds, so traffic remains in preview.

**Index Terms—** Quartz bypass, dispatch, queue replay, pedestrian clearance

## I. Objective

Verify release, cart order, exclusive refuge use and sampled clearance when the moving walkers use the new Quartz approach.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | Darwin arm64, 0.05 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |
| Experiment 69 | Control | Static walker at station 8.50 |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-staging.test.mjs`. The stationary waiting point cleared 18 loaded runs. The existing moving matrix used the original Quartz trail [1].

### B. Change one condition

2. Give the Rim approach the copied route and new hold. Redirect the eastern stair reference while retaining its hold distance. Repeat 640 schedules with paired walkers and three carts [2].
3. Add 128 focused runs with Quartz and rice walkers, varying arrival order, request times, directions, pauses and reversals. Record replay positions every 0.25 seconds plus the final frame [3].

### C. Verify

4. Run `node mountain-dispatch.test.mjs`, `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `QRUN=/tmp/qr70.png node dispatch.browser.mjs`. Pause, step to the next release, resume, switch scenarios and return to the pack trial.

## IV. Results

**TABLE I. Revised queue matrix [2]**

| Measure | Observation |
|---|---:|
| Completed with cart order preserved | 768 of 768 |
| Sampled clearance breaches | 0 |
| Peak simultaneous pad occupants | 1 |
| Minimum walker-to-cart gap | 3.500 units |
| Minimum walker separation | 3.579 units |
| Maximum individual wait | 252.50 s |

Tests, build and Chrome walkthrough passed.

![White Quartz walker at the refuge while the green rice walker waits below](70-quartz.png)

*Fig. 1. The moving reversal replay paused at the first release, 33 seconds into the simulation.*

## V. Discussion and limitations

The matrix includes schedules using other holds for comparison. The 128 focused runs include repeated reversal scenarios. Clearance uses sampled horizontal center distances. The interpolated markers show queue timing. They do not simulate continuous body contact. Live terrain and traffic remain unchanged.

## VI. Conclusion and next experiment

Test the supported road and bypass on a reversible playable island with automatic dispatch disabled. Verify restoration, irrigation, walks and both lake race directions.

## References

[1] [Copied route and holds](../quartz-trip.js)
[2] [Revised queue checks](../mountain-dispatch.test.mjs)
[3] [Replay fixture](../quartz-replay.js)

# 71 · Can the supported road be walked on the island without changing saved terrain?

God Mode · 2026-12-16 · Baseline f7dfb8c
*AI development record from terrain tests and Chrome inspection.*

**Abstract—** The island trial replaces four terrain meshes temporarily and adds a playable Quartz walk. Restoration preserved stored heights and sculpt history. Automatic mountain freight remains disabled.

**Index Terms—** reversible terrain, island access, Quartz bypass, irrigation

## I. Objective

Display the graded road in the island scene, allow walking and restore the original hillside on exit without altering the underlying terrain or race courses.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry and regression tests | Darwin arm64, 32-cell chunks |
| Vite 7.3.8 and Playwright Core 1.56.1 | Island walkthrough | Chrome 1280 × 800 |
| Experiment 70 | Control | Isolated road and dispatch preview |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect the isolated road model and the original island terrain. The original preview drew its own block landscape. Record the installed terrain heights before toggling [1].

### B. Change one condition

2. Render the proposed surface using the island column builder. Swap four affected chunks and their supports into the island scene. Read the live ground outside the 527-cell footprint [2].
3. Rebuild the temporary meshes on each entry to reflect intervening sculpt edits. Restore original mesh visibility and dispose of the replacements on exit.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Check two restoration cycles, sculpt and undo, irrigation and both lake race directions [1], [3].
5. With Vite on port 4173 run `ISLAND=/tmp/island71b.png node island-road.browser.mjs`. Open Caldera → Island road trial, visit the waiting point, reverse to the Rim, start the return trip and restore the hillside twice [4].

## IV. Results

**TABLE I. Island trial checks**

| Check | Observation |
|---|---|
| Original heights and edit history | Preserved across toggles and sculpt undo |
| Rice beds and caldera | Zero footprint cells overlapping either |
| Channel cover | 5.10 units |
| Willow Lake simulations | 35.274 s each direction |
| Browser walk | Returned to Rim and restored twice |

Full suite, production build and Chrome walkthrough passed.

![Supported road and teal Quartz path between rice terraces and the caldera](71-island.png)

*Fig. 1. The island trial shows the road in its surrounding landscape and offers a return to the original hillside.*

## V. Discussion and limitations

The trial uses temporary render geometry and a separate walking route. It leaves island simulation heights, automatic freight and cargo assignments unchanged. Race verification used the simulation tests. Chrome verification covered the island trial. The mountain switchbacks still need their own playable route.

## VI. Conclusion and next experiment

Walk the supported High pass to Rim deck in both directions and test refuge entry with automatic freight disabled.

## References

[1] [Restoration checks](../mountain-staging.test.mjs)
[2] [Island mesh swap](../island-road.js)
[3] [Lake race checks](../lake.test.mjs)
[4] [Browser walkthrough](../island-road.browser.mjs)

# 72 · Can walkers reach the refuge from both ends of the deck?

God Mode · 2026-12-16 · Baseline d941535
*AI development record from route tests and Chrome inspection.*

**Abstract—** The reversible island trial now supports a 137.62-unit switchback walk. A short connector resolves the elevation mismatch with the original spur. Both directions reached the pad at both walking speeds. Automatic freight remains off.

**Index Terms—** switchbacks, pedestrian access, refuge, camera

## I. Objective

Walk between High pass and the Rim, stop on the refuge, resume in either direction and restore the hillside on exit.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route checks | Darwin arm64, 0.025 and 0.083 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Controls and camera | Chrome 1280 × 800 |
| Experiment 71 | Control | Reversible road, Quartz walk only |

## III. Procedure

### A. Establish the baseline

1. In the repository root compare the old spur entrance at elevation 11.75 with the nearest deck station at 12.147. The old spur began below the new road.

### B. Change one condition

2. Extend a 16-section connector from the deck to the original pad. Adjust support heights. Insert the out-and-back spur into the deck centerline and stop at the pad even when a frame overshoots [1].
3. Use the trial ground and deck heights to shorten camera distance near obstructions. Retain the existing restoration mechanism.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. After sharing the normal movement routine, repeat `node mountain-staging.test.mjs` at both speeds and rebuild [2].
5. With Vite on port 4173 run `REFUGE=/tmp/switch72.png node island-road.browser.mjs`. Check both approaches using the shortcut, pause, reverse and restore. Repeat the browser test after the movement change [3].

## IV. Results

**TABLE I. Switchback trial**

| Check | Result |
|---|---:|
| Full simulated trips completed | 4 of 4 |
| Automatic stops per trip | 1 |
| Connector clearance samples passed | 94 of 94 |
| Route length including refuge | 137.62 units |

Build and Chrome checks passed. Repeated restoration and the Quartz return walk still passed.

![Walker resting on the pink refuge above the switchbacks](72-switchback.png)

*Fig. 1. The camera keeps the walker visible at the automatic refuge stop.*

## V. Discussion and limitations

Chrome checked the final two units of each approach via the shortcut. Node covered full trips. Camera inspection at the pad does not guarantee visibility from every orbit angle. The trial connector is separate from the original dispatch path.

## VI. Conclusion and next experiment

Link the switchback and Quartz walks at the Rim. Test continuous two-way travel and cumulative distance without an overview reset.

## References

[1] [Switchback route](../switchback-walk.js)
[2] [Travel and clearance tests](../mountain-staging.test.mjs)
[3] [Browser controls](../island-road.browser.mjs)

# 73 · Can walkers cross the Rim without restarting their hike?

God Mode · 2026-12-16 · Baseline ef9b922
*AI development record from route simulations and Chrome inspection.*

**Abstract—** The switchbacks and Quartz boardwalk form a 176.18-unit hike. Four simulated round trips preserved cumulative distance and paused once per leg at the refuge. The route remains in the reversible island trial.

**Index Terms—** trail continuity, caldera rim, walking distance, refuge

## I. Objective

Cross the Rim in either direction, preserve speed and distance on return trips and retain the refuge stop.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route tests | Darwin arm64, 0.025 and 0.083 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Walkthrough | Chrome 1280 × 800 |
| Experiment 72 | Control | Separate switchbacks and Quartz walks |

## III. Procedure

### A. Establish the baseline

1. From the repository root compare the switchback endpoint and boardwalk start. Their positions agreed within 0.000001 world units [1]. Separate departures previously reset the walk.

### B. Change one condition

2. Append the boardwalk stations after the Rim, retaining the original surface sampling on both legs [2]. Carry the journey state across return trips and manual continuations. Display remaining distance and accumulated walking.
3. Compare each simulated position with the corresponding original leg. Exercise both starting ends at both walking speeds.

### C. Verify

4. Run `node mountain-staging.test.mjs`, `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `HIKE=/tmp/hike73.png node island-road.browser.mjs`. Check manual continuation, the downhill crossing, automatic rest, reversal and restoration [3].

## IV. Results

**TABLE I. Connected walk checks**

| Measure | Observation |
|---|---:|
| Simulated round trips completed | 4 of 4 |
| Distance per round trip | 352.35 units |
| Refuge stops per round trip | 2 |
| Chrome distance at refuge from Quartz | 92.8 walked, 83.4 left |

The suite, production build and Chrome walkthrough passed.

![Walker approaching the gold switchbacks from the teal Quartz boardwalk](73-hike.png)

*Fig. 1. The walker is three units from the Rim on the way to High pass.*

## V. Discussion and limitations

Chrome covered the Quartz departure through the refuge and checked the uphill start. Node covered both complete directions. The distance readout counts actual walking and excludes jumps from the individual leg shortcuts. Automatic freight remains disabled.

## VI. Conclusion and next experiment

Connect the eastern stairs to the hike for a mountain loop. Verify both directions and the Quartz turnaround before broader integration.

## References

[1] [Route comparisons](../mountain-staging.test.mjs)
[2] [Connected hike](../switchback-walk.js)
[3] [Browser walkthrough](../island-road.browser.mjs)

# 74 · Can walkers complete a mountain circuit in both directions?

God Mode · 2026-12-16 · Baseline 6d007a4
*AI development record from route simulations and Chrome inspection.*

**Abstract—** Joining the eastern stairs to the High pass–Quartz hike produced a 271.81-unit circuit. Four simulated walks finished with one refuge stop each. Returning by the same path after Quartz no longer qualifies as a complete loop.

**Index Terms—** mountain loop, mine trail, pedestrian access, route continuity

## I. Objective

Return to High pass via both sides of the mountain, retain distance and direction across Quartz, pause at the refuge and restore the original hillside on exit.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route simulation | Darwin arm64, 0.025 and 0.083 s steps |
| Vite 7.3.8 and Playwright Core 1.56.1 | Controls and camera | Chrome 1280 × 800 |
| Experiment 73 | Control | 176.18-unit hike and separate eastern stairs |

## III. Procedure

### A. Establish the baseline

1. From the repository root compare the stair and freight deck elevations at High pass. The stairs started at zero and the deck at 0.06 [1].

### B. Change one condition

2. Continue the hike along the reversed eastern route after Quartz. Blend the height difference over the last unit at High pass. Track the initial direction and both landmarks to distinguish a circuit from retracing the path [2].
3. Test both directions and speeds, then reverse after Quartz and check that the early return does not earn completion.

### C. Verify

4. Run `node mountain-staging.test.mjs`, `make test` and `node_modules/.bin/vite build`. With Vite on port 4173 run `LOOP=/tmp/loop74.png node island-road.browser.mjs`. The first pause displayed stale text until the next frame. Share the distance formatter across both refresh paths and repeat the checks [3].

## IV. Results

**TABLE I. Mountain circuit checks**

| Measure | Observation |
|---|---:|
| Completed simulations | 4 of 4 |
| Circuit length | 271.812 units |
| Refuge stops per circuit | 1 |
| Stairs-first distance to Quartz | 95.635 units |
| False completions on tested early return | 0 |

Full suite, build and Chrome walkthrough passed.

![Walker approaching Quartz from the eastern stairs with distance remaining](74-loop.png)

*Fig. 1. The stairs-first route shows 3.3 units to Quartz and 179.5 remaining on the circuit.*

## V. Discussion and limitations

The final spur to the mine is shared by both approaches, so the walker briefly retraces it after turning at Quartz. Chrome checked the Rim-first departure and stairs-first crossing through Quartz. Node covered both full circuits. The loop remains in the reversible trial with freight disabled.

## VI. Conclusion and next experiment

Show the circuit and current direction on a trail map. Check both orientations, pause behavior, narrow screens and restoration.

## References

[1] [Route checks](../mountain-staging.test.mjs)
[2] [Mountain circuit](../switchback-walk.js)
[3] [Browser walkthrough](../island-road.browser.mjs)

# 75 · Can walkers locate themselves and the next mountain landmark?

God Mode · 2026-12-16 · Baseline 8fd8669
*AI development record from route tests and Chrome inspection.*

**Abstract—** The mountain trial now has a north-up map showing the loop, active path, walker heading and next landmark. The map fit three browser sizes and preserved movement state on close. Physical phone usability remains untested.

**Index Terms—** trail guidance, caldera, navigation, responsive layout

## I. Objective

Identify the next stop in either direction and pause movement during map reading without changing the walker’s prior pause state.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Guide tests | Darwin arm64 |
| Vite 7.3.8 and Playwright Core 1.56.1 | UI | Chrome 1280 × 800, 390 × 844 and 844 × 390 |
| Experiment 74 | Control | Two loop orientations, original distance readout |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect the trial controls. The existing island trail map uses the main walking network. The temporary loop and refuge require the trial geometry [1].

### B. Change one condition

2. Draw the loop and active track from the same sampler as the walking resident. Use the trial ground, caldera and terrace cells for context. Place a red arrow at the current station and reverse its heading on a turn [1].
3. Suspend movement while the dialog is open. Use a side column for controls and distance on short landscape screens.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Check upcoming landmarks at departure, the Rim and the refuge [2].
5. With Vite on port 4173 run `MAP=/tmp/map75- node mountain-map.browser.mjs`. Open the overview, check both directions, close with Escape, reverse while paused and restore the hillside. Repeat after adding the landscape layout [3].

## IV. Results

**TABLE I. Map checks**

| Check | Result |
|---|---|
| First stop via Rim / stairs | Refuge / Quartz vein |
| Dialog fits without scrolling | 3 of 3 viewports |
| Walk while reading | Distance held constant |
| Close and resume | Prior movement state preserved |

Tests, production build and Chrome walkthrough passed.

![Mountain map with a red walker arrow, gold switchbacks, refuge and eastern stairs](75-map.png)

*Fig. 1. The walker is heading west from High pass toward the refuge.*

## V. Discussion and limitations

The map is a snapshot while movement is suspended. Screen checks used resized desktop Chrome. They do not measure physical phone touch accuracy or player comprehension.

## VI. Conclusion and next experiment

Connect the trail to a voluntary Quartz pickup and Rim delivery. Check inventory conservation and restoration on exit.

## References

[1] [Mountain map](../mountain-map.js)
[2] [Landmark tests](../mountain-staging.test.mjs)
[3] [Browser checks](../mountain-map.browser.mjs)

# 76 · Can hikers deliver one Quartz lot without losing or duplicating it?

God Mode · 2026-12-16 · Baseline 6430e70
*AI development record from route tests and Chrome inspection.*

**Abstract—** A voluntary stop lets hikers collect electrum and carry it to the Rim. Both loop directions conserved three lots. A Chrome trial retained the pack across hillside restoration and traded the delivery for one tin.

**Index Terms—** Quartz vein, hiking, inventory, foundry

## I. Objective

Let a walker supply the foundry while preserving uninterrupted hikes for players who skip collection.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route tests | Both directions at fast pace |
| Vite 7.3.8 and Playwright Core 1.56.1 | Game UI | Chrome 1280 × 800 |
| Experiment 75 | Control | Loop with refuge stop and no collection |

## III. Procedure

### A. Establish the baseline

1. Inspect the loop and the existing mine inventory. Start with three Quartz lots and an empty pack [1].

### B. Change one condition

2. Connect optional Quartz and loaded Rim stops to the same inventory as the walking trails. Display the pack while carrying ore [1].

### C. Verify

3. Run `make test` and `node_modules/.bin/vite build`. Attempt pickup and unloading twice each in both directions [2].
4. With Vite on port 4173 run `ORE=/tmp/ore76.png node quartz-collection.browser.mjs`. Take the stairs, pack ore and follow Carry to Rim. Restore the hillside before unloading. Reenter via Walk to Rim, use Waiting point and resume. Unload and trade [3].

## IV. Results

**TABLE I. Inventory checks**

| Check | Observed |
|---|---|
| Simulated directions | 2 of 2 reached Quartz then Rim |
| After repeated actions | 2 at vein, 1 delivered, pack empty |
| Restore and reenter | Electrum still carried |
| Browser trade | 0 electrum held, 1 tin, 2 lots at vein |

The suite, build and Chrome walkthrough passed.

![Walker carrying electrum at the Quartz stop beside the elevated trail](76-collection.png)

*Fig. 1. The pack is full and the Rim is 38.6 units away. The pickup button is disabled.*

## V. Discussion and limitations

Chrome covered the stairs approach and used a shortcut on reentry. Persistence was tested within one session. Automatic freight remains disabled.

## VI. Conclusion and next experiment

The hike can supply a tin trade. Next show collection and delivery destinations on the map and check the controls when passing or reversing at Quartz.

## References

[1] [Island walk controls](../game.js)
[2] [Route and inventory tests](../mountain-staging.test.mjs)
[3] [Delivery walkthrough](../quartz-collection.browser.mjs)

# 77 · Does the mountain map distinguish a planned pickup from the next landmark?

God Mode · 2026-12-16 · Baseline 1ab6f6f
*AI development record from route tests and Chrome inspection.*

**Abstract—** The map now highlights the pickup or delivery destination while retaining the next landmark. Pickup guidance fit three Chrome viewport sizes. A loaded trip showed turn-back and unload prompts. Player comprehension remains unmeasured.

**Index Terms—** trail map, navigation, electrum, delivery

## I. Objective

Keep the destination visible beyond intervening stops and offer Quartz pickup only when the walker can reach it in the current direction.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Route checks | Both loop directions |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome UI | 1280 × 800, 390 × 844, 844 × 390 |
| Experiment 76 | Control | Empty pack and three Quartz lots |

## III. Procedure

### A. Establish the baseline

1. Inspect the map and walking controls from the repository root. The previous map reported only the next landmark. Passing the mine without stopping did not trigger a control refresh [1].

### B. Change one condition

2. Derive the highlighted destination from the selected stop and pack. Refresh controls on crossing Quartz. Cancel a planned pickup when reversing [1].

### C. Verify

3. Run `make test` and `node_modules/.bin/vite build`. Check both sides of the mine in both directions [2].
4. With Vite on port 4173 run `MAP=/tmp/map77- node mountain-map.browser.mjs` and `DELIVERY=/tmp/delivery77.png node quartz-collection.browser.mjs` in fresh browser sessions [3], [4].
5. Run the opening section of `node island-road.browser.mjs` through the first stairs reversal and return to overview. Check the pickup button before and after turning [5].

## IV. Results

**TABLE I. Guidance checks**

| Check | Observed |
|---|---|
| Pickup map fit without scrolling | 3 of 3 viewports |
| Skip stop or reverse before pickup | Pickup prompt cleared |
| Pass Quartz then reverse | Button disappeared then returned |
| Packed trip | Deliver, turn back and unload prompts appeared |
| Trade after restoration | One tin received |

The test suite and production build passed.

![Landscape mountain map showing Quartz highlighted in gold and the refuge as the next landmark](77-guidance.png)

*Fig. 1. From High pass the walker has selected Quartz. The refuge is still 77.2 units ahead.*

## V. Discussion and limitations

The browser checks used resized desktop Chrome. Only the opening section of the longer island road walkthrough ran for this experiment. Automatic mountain freight stayed off.

## VI. Conclusion and next experiment

The map preserves the next landmark while showing the collection goal. Compare whole-road and shorter freight reservations on copied routes. Require completed trips and no sampled clearance breaches before comparing delays.

## References

[1] [Mountain map](../mountain-map.js)
[2] [Route tests](../mountain-staging.test.mjs)
[3] [Map checks](../mountain-map.browser.mjs)
[4] [Delivery checks](../quartz-collection.browser.mjs)
[5] [Island walkthrough](../island-road.browser.mjs)

# 78 · Who benefits when walkers release the road at the refuge?

God Mode · 2026-12-16 · Baseline c8a3a04
*AI development record from queue traces, tests and Chrome inspection.*

**Abstract—** Across 768 matched schedules, refuge release reduced maximum cart wait from 223.20 to 112.50 seconds. Maximum walker wait fell by only 1.55 seconds. All schedules completed without sampled clearance breaches. Walker delay still limits live use.

**Index Terms—** mountain freight, pedestrian access, simulation, queue delay

## I. Objective

Measure cart and walker delays separately while preserving cart order, single refuge occupancy and clearance on copied mountain routes.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Queue simulation | 0.05 s step, three carts and two walkers |
| Quartz bypass | Route fixture | Revised holds and supported road |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-dispatch.test.mjs` from the repository root. Reproduce the 54 single-walker trials [1]. Their maximum of 50.8 s belongs to a different crossing. Use the revised two-walker fixture for both sides of the comparison.

### B. Change one condition

2. Hold the road through the walk or release it at refuge stops [2]. Keep the single pad, approach rules, arrival times and cart order checks. Test second arrivals at 0, 12, 60 and 180 s with four cart direction combinations and two dispatch schedules. Include 640 reversal cases and 128 additional Quartz and rice cases with pauses or reversals [1].

### C. Verify

3. Run `make test` and `node_modules/.bin/vite build`. Check terrain against the starting copy and sample all pairs against walker, mixed and cart thresholds of 0.8, 2.6 and 3.1 units respectively.
4. With Vite on port 4173 run `QRUN=/tmp/dispatch78.png node dispatch.browser.mjs`. Step the reversal replay, hold the whole road, change to a pause, restore refuge release and return to walking [3].

## IV. Results

**TABLE I. Matched queue outcomes**

| Measure | Whole road | Refuge release |
|---|---:|---:|
| Completed schedules | 768 | 768 |
| Maximum cart wait (s) | 223.20 | 112.50 |
| Maximum walker wait (s) | 254.05 | 252.50 |
| Mean sum of five waits per schedule (s) | 628.14 | 475.55 |
| Minimum cart to walker distance | 3.602 | 3.500 |
| Minimum walker pair distance | 3.579 | 3.579 |
| Minimum cart pair distance | 3.281 | 3.281 |
| Sampled breaches | 0 | 0 |

Cart order and single occupancy held. The suite, build and Chrome replay passed.

![Quartz traffic replay paused at a refuge release with walker and cart waits](78-reservations.png)

*Fig. 1. The first release occurs at 33.0 s in this reversal replay. The displayed waits apply to this schedule alone.*

## V. Discussion and limitations

The second walker needs the single pad before joining the road queue. Current totals combine both waits, so the cause of the longest delay remains uncertain. The model samples horizontal distances at fixed intervals. It does not establish continuous clearance or behavior under sustained arrivals.

## VI. Conclusion and next experiment

Keep automatic freight disabled. Separate pad and road waits, then test whether the longest walker wait can fall below 252.5 s while preserving clearance, completion and order.

## References

[1] [Schedule matrix](../mountain-dispatch.test.mjs)
[2] [Reservation rules](../mountain-dispatch.js)
[3] [Chrome replay checks](../dispatch.browser.mjs)

# 79 · Which reservation keeps the second walker waiting?

God Mode · 2026-12-16 · Baseline 62a0b10
*AI development record from queue traces and Chrome inspection.*

**Abstract—** The second walker spent the entire worst wait of 252.5 seconds requesting the refuge pad. Following a returning walker and starting slightly earlier on separate approaches helped 704 of 768 schedules. The worst wait fell only half a second. A separate path warrants investigation.

**Index Terms—** refuge, pedestrian delay, mountain roads, scheduling

## I. Objective

Distinguish waiting for pad ownership from waiting for road access. Reduce the longest walker delay without changing cart order, clearance or completion.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Queue simulation | Two walkers, three carts, 0.05 s samples |
| Experiment 78 | Control | 768 schedules with refuge release |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-dispatch.test.mjs`. Count denied pad requests separately and verify that pad plus road wait equals each walker's total [1]. The longest delay occurred for simultaneous arrivals on separate High pass arms, direction mask 0 and cart arrivals at 60, 70 and 55 s.

### B. Change one condition

2. After all carts park, let the opposing walker follow a returning leader up to the refuge junction. An initial trial on the 640 standard schedules improved 384 cases without reducing the maximum. Extend eligibility to the additional reversal fixtures [2].
3. On separate arms, starting based on the sum of approach lengths less two units of travel failed the combined completion, occupancy and clearance check. Discard that rule. Start ten ticks earlier than the control instead.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Check unchanged leader and cart waits, order, single occupancy, completion and sampled separation for both variants [1].
5. With Vite on port 4173 run `QRUN=/tmp/q79.png node dispatch.browser.mjs`. Compare Quartz reversal waits before and after Follow returning walker. Step to the first release and return to the walking view [3].

## IV. Results

**TABLE I. Waits and sampled separation**

| Measure | Refuge release | Following |
|---|---:|---:|
| Completed schedules | 768 | 768 |
| Worst walker wait, pad / road (s) | 252.5 / 0 | 252 / 0 |
| Maximum cart wait (s) | 112.5 | 112.5 |
| Mean sum of waits per schedule (s) | 475.55 | 455.90 |
| Minimum walker pair distance | 3.579 | 3.579 |
| Minimum mixed distance | 3.500 | 3.500 |
| Minimum cart pair distance | 3.281 | 3.281 |

The follower improved in 704 cases and tied in 64. Both variants preserved cart order and had zero sampled clearance breaches. The suite and production build passed. Chrome verified the optional follow control.

![Quartz reversal replay showing separate pad and road delays for the longest waiting walker](79-walker-waits.png)

*Fig. 1. This replay shows a second walker arriving 12 seconds later. The reported maximum in Table I uses simultaneous arrivals.*

## V. Discussion and limitations

Pad wait measures reservation denial. The leader holds the reservation while away from the pad, including during road waits. The result does not imply continuous physical occupation. Fixed samples and two walkers limit the conclusions. Live mountain freight remains off.

## VI. Conclusion and next experiment

A four-minute maximum persists. Survey a separate footpath on copied terrain and test all 18 cart runs for clearance before comparing travel times. Preserve the caldera and rice channel.

## References

[1] [Paired schedules](../mountain-dispatch.test.mjs)
[2] [Queue rules](../mountain-dispatch.js)
[3] [Replay checks](../dispatch.browser.mjs)

# 80 · Can a footpath avoid the refuge by following the eastern stairs?

God Mode · 2026-12-16 · Baseline 14936e8
*AI development record from terrain samples and Chrome inspection.*

**Abstract—** A 106.52-unit survey line connects the two Quartz waiting points via the eastern stairs. Shifting the Rim approach north raised the minimum sampled cart centerline gap from 2.21 to 3.08 units. The preview needs supports and loaded vehicle checks before timing trials.

**Index Terms—** caldera, footpath, freight clearance, stair grade

## I. Objective

Find a route outside the shared refuge with at least 2.6 units of horizontal separation from all 18 freight centerlines. Retain the two endpoints, caldera and rice channel cover.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Survey | 0.85-unit tread width on copied terrain |
| Experiment 79 | Fixture | Quartz holds, eastern stairs and Rim boardwalk |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-staging.test.mjs`. Follow the stairs to their junction with the Quartz route and turn toward the Rim. Skip the mine dead end. Six unadjusted centerlines fell below the gap target [1].

### B. Change one condition

2. Bend the approach north by up to 0.95 units with a squared cosine taper. Raise the sampled path to clear the tread footprint, taper the additional 0.03-unit allowance at the ends and limit grade in both directions [2].
3. Overlay the candidate in the bypass scene. The first Chrome run timed out because moving the camera selected another scene. Restore the survey scene after moving the camera and isolate marker materials.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Check point-to-segment distance against all runs, footprint intersections, endpoint equality and unchanged terrain [1].
5. With Vite on port 4173 run `EAST=/tmp/e80.png node dispatch.browser.mjs`. Open Eastern survey from the Quartz bypass, return to traffic and exit to walking [3].

## IV. Results

**TABLE I. Adjusted survey**

| Check | Observation |
|---|---|
| Samples and horizontal length | 1,071 over 106.52 units |
| Centerlines meeting threshold | 18 of 18 |
| Minimum sampled gap | 3.08 units |
| Peak grade and largest sample rise | 56% and 0.056 units |
| Terrain penetration and caldera overlap | None detected |
| Existing channel cover | 5.10 units |

The suite, production build and corrected Chrome walkthrough passed.

![Rose survey line along the eastern switchbacks between two white waiting points](80-eastern.png)

*Fig. 1. The proposed eastern route bends north of the gold cart approaches. White squares mark the surveyed endpoints.*

## V. Discussion and limitations

The survey reuses existing trails and assumes stairs on steep slopes. It leaves the terrain and channel untouched. Centerline separation does not test a loaded cart body against posts or treads. The line ends at waiting points, so it establishes neither complete town access nor a time saving.

## VI. Conclusion and next experiment

Fit supports on copied terrain. Require clear pack travel both ways, 18 clear loaded sweeps and unchanged protected ground before timing. Live mountain freight remains off.

## References

[1] [Route tests](../mountain-staging.test.mjs)
[2] [Survey geometry](../refuge-bypass.js)
[3] [Browser walkthrough](../dispatch.browser.mjs)

# 81 · Can the eastern stairs carry a packed walker beside loaded carts?

God Mode · 2026-12-16 · Baseline 9c30c26
*AI development record from geometry tests and Chrome inspection.*

**Abstract—** Fitting the surveyed line with 109 posts exposed 26 terrain contacts at the walking footprint. Raising affected treads eliminated the sampled contacts. Both pack directions and all 18 loaded cart runs cleared the trial geometry. Travel times remain untested.

**Index Terms—** eastern stairs, tread clearance, pack, loaded cart

## I. Objective

Fit a reversible preview between the Quartz waiting points without changing terrain, placing posts on protected cells or losing the existing channel cover.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Geometry checks | Experiment 80 survey and installed stair model |
| Cart sweep | Clearance | Cart body, crate, driver and walker samples |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Use the surveyed line from Experiment 80 and the copied boardwalk ground. Initial center posts and surveyed treads passed the vehicle checks. The standing footprint recorded 26 terrain contacts, despite the clear tread width [1].

### B. Change one condition

2. Raise the path over nearby voxel corners using a 0.45-unit radius. Propagate the 56 percent grade bound in both directions. Skip post footprints touching protected or freight cells. Retain both endpoint positions [1].
3. Preview the fitted path in its own scene, retaining the teal boardwalk up to the Rim hold. Check the pack against terrain, deck, posts and both existing and proposed stair envelopes [2].

### C. Verify

4. From the repository root run `node mountain-staging.test.mjs`, `make test` and `node_modules/.bin/vite build`. Check ground identity, grade, support bases, directional gaps and all 18 loaded runs [2].
5. With Vite on port 4173 run `TREADS=/tmp/t81.png node dispatch.browser.mjs`. Open Eastern survey, choose Fit treads, return to the survey and continue through the dispatch checks to walking [3].

## IV. Results

**TABLE I. Fitted geometry**

| Check | Observed |
|---|---|
| Posts and longest sampled support interval | 109 and 0.90 units |
| Standing samples | 4,279 |
| Terrain, post and overhead contacts | 0 each |
| Minimum pack gaps toward Rim and toward High pass | 0.635 and 0.527 units |
| Clear loaded runs | 18 of 18 |
| Channel cover | 5.10 units, unchanged |

The test suite, build and Chrome walkthrough passed.

![Coral eastern stairs meeting the teal boardwalk beside the gold freight lanes](81-treads.png)

*Fig. 1. Fit treads displays the proposed route in coral. The isolated view leaves the playable island unchanged.*

## V. Discussion and limitations

The checks sample a walking footprint and pack positions. They do not validate structural loads, continuous collision detection, encounters between walkers or the time required to reach either hold. No live freight was enabled.

## VI. Conclusion and next experiment

Compare travel time between the same holds on both routes. Include a stop and a reversal, check moving cart clearance and identify any waiting at the endpoints before considering integration.

## References

[1] [Footing model](../eastern-footing.js)
[2] [Geometry tests](../mountain-staging.test.mjs)
[3] [Chrome walkthrough](../dispatch.browser.mjs)

# 82 · How long does it take to walk between the Quartz holds?

God Mode · 2026-12-16 · Baseline 9a865a1
*AI development record from matched queue simulations and Chrome inspection.*

**Abstract—** A solo walker took 57.60 seconds on the fitted eastern stairs, compared with 82.45 to 165.25 seconds on the shared route. The stairs were faster in all 288 matched trials. Every simultaneous opposing control breached walker spacing. The timing preview remains a solo experiment.

**Index Terms—** eastern stairs, walking time, opposing traffic, freight

## I. Objective

Compare routes between identical waiting points. Check departures and arrivals with parked and moving carts, and isolate walker conflicts from vehicle conflicts.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Queue tests | 0.05 s steps, horizontal pace 1.85 units/s |
| Experiment 81 | Eastern geometry | Fitted path between the two Quartz holds |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Use the shared mountain route and its refuge release rule. Match the start and finish coordinates to the eastern holds. Include time waiting for road access from the requested departure [1].

### B. Change one condition

2. Resample the eastern stairs at the same pace. Let this walker move independently of road reservations while checking all positions, including the holds [2].
3. Compare a continuous walk, a six-second midpoint pause and a return after six seconds at the far hold. For each, vary direction, eight cart direction combinations, cart arrival lists of 4/1/2 or 60/70/55 seconds and walker arrivals at 0, 12 or 60 seconds. Repeat each eastern case with a simultaneous walker from the opposite end [3].

### C. Verify

4. Run `node mountain-staging.test.mjs`, `make test` and `node_modules/.bin/vite build`. Verify endpoints, completion, cart order and clearance. Count conflicts between walkers separately [3].
5. With Vite on port 4173 run `TIMING=/tmp/time82.png node dispatch.browser.mjs`. Open Fit treads → Compare times. Change direction, pause, change cart arrivals and reverse before returning to walking [4].

## IV. Results

**TABLE I. Elapsed seconds per walker**

| Trip | Matched pairs | Shared road range | Eastern stairs |
|---|---:|---:|---:|
| Continuous | 96 | 82.45–165.25 | 57.60 |
| Midpoint pause | 96 | 88.45–171.25 | 63.60 |
| Out and back | 96 | 191.10–253.70 | 121.20 |

All solo trips completed without sampled conflicts. Carts finished in request order. The suite, build and Chrome walkthrough passed. The smallest eastern walker-to-cart gap was 3.247 units. In 288 of 288 opposing controls, walkers came within 0.8 units of one another. No vehicle clearance failures occurred.

![Eastern timing comparison showing the two walking times and opposing walker warning](82-timing.png)

*Fig. 1. Early carts produced 82.80 seconds of road waiting in the displayed run.*

## V. Discussion and limitations

The comparison uses a fixed horizontal pace, so it does not model fatigue on steep stairs. The measured endpoints are waiting positions outside High pass and the Rim. The comparison excludes travel beyond them. Opposing controls deliberately allowed walkers to pass through each other to detect conflicts. Automatic mountain freight remains off.

## VI. Conclusion and next experiment

Survey a passing place with separate waiting positions. Test whether opposing walkers can complete without blocking exits or violating 0.8-unit spacing while carts remain clear.

## References

[1] [Dispatch rules](../mountain-dispatch.js)
[2] [Matched itineraries](../eastern-times.js)
[3] [Schedule matrix](../mountain-staging.test.mjs)
[4] [Browser checks](../dispatch.browser.mjs)

# 83 · Can opposing walkers pass below the eastern hairpin?

God Mode · 2026-12-16 · Baseline d1429d9
*AI development record from paired simulations and Chrome inspection.*

**Abstract—** A second lane with a separate waiting position cleared all 336 paired schedules. Minimum walker spacing was 1.223 units. The longest stop reached 68 seconds because the trial waits for both walkers to arrive.

**Index Terms—** mountain stairs, passing place, walker spacing, dispatch

## I. Objective

Keep walkers at least 0.8 units apart while two people and three carts finish their trips. Check the two exits and preserve cart order.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Paired simulations | 0.05 s samples at 1.85 horizontal units/s |
| Experiment 82 | Control | Unmodified eastern stairs between Quartz holds |
| Vite 7.3.8 and Playwright Core 1.56.1 | Replay | Chrome 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node mountain-staging.test.mjs`. Retain the narrow-trail controls. All 288 simultaneous opposing controls recorded walker conflicts [1].

### B. Change one condition

2. Widen the outside of the traverse with a curved lane on six posts. Keep the original inside line. Release both walkers from separate stops once both are present. On a return each retraces the same lane [2].
3. Vary start offsets by 0, ±2, ±12 and ±60 seconds. Test continuous walking, six seconds at the passing place and reversal after six seconds at the far end. Use eight cart direction combinations and two cart schedules.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Check both stop positions, final coordinates, all five finishes, vehicle order, terrain and 18 loaded sweeps [1].
5. With Vite on port 4173 run `PASSING=/tmp/pass83b.png node dispatch.browser.mjs`. Open Fit treads → Passing place. Replay, freeze, pause, try the return and exit. After the first capture use coral at the overlapping joins and keep the outer stop teal. Repeat the walkthrough [3].

## IV. Results

**TABLE I. Paired trial**

| Check | Result |
|---|---|
| Completed schedules | 336 of 336 |
| Minimum walker separation | 1.223 units |
| Minimum walker to cart separation | 3.082 units |
| Longest cumulative stop per walker | 68 s |
| Loaded sweeps clear | 18 of 18 |

The suite, production build and Chrome walkthrough passed.

![Two residents waiting on distinct coral and teal lanes below the hairpin](83-passing.png)

*Fig. 1. The two residents occupy separate positions just before release in the simultaneous departure case.*

## V. Discussion and limitations

The schedule assumes both walkers are known in advance. An early arrival can spend longer waiting than a full solo trip. The replay shows four seconds around release. Fixed samples do not establish clearance for arbitrary arrivals or mid-trail changes of mind. Live freight stays off.

## VI. Conclusion and next experiment

Test separate exit bays with late or absent partners. Aim to reduce the 68-second maximum while preserving completion, walker spacing and cart clearance.

## References

[1] [Control and passing tests](../mountain-staging.test.mjs)
[2] [Passing geometry and schedules](../eastern-passing.js)
[3] [Chrome controls](../dispatch.browser.mjs)

# 84 · Can a walker finish before a late partner starts?

God Mode · 2026-12-16 · Baseline b7132f6
*AI development record from queue simulations and Chrome inspection.*

**Abstract—** Separate arrival bays let one-way travelers finish without a partner. All 1,088 schedules completed. The longest stop was 41 seconds. The new rule has yet to cover return trips.

**Index Terms—** pedestrian access, eastern stairs, delayed arrivals, cart clearance

## I. Objective

Separate arriving and departing walkers at both trailheads. Test late and absent travelers while preserving exit access, vehicle order and minimum spacing.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Dispatch | 0.05 s steps, three carts |
| Experiment 83 | Control | Two walkers waiting for one another at the passing place |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Run `node mountain-staging.test.mjs` from the project root. The earlier paired test recorded a 68 s maximum stop. It included reversals [1].

### B. Change one condition

2. Add a short exit branch at each end. Keep the passing place available if the second traveler starts before the first leaves it. Otherwise hold the second traveler at the entrance until the first reaches the exit bay [2].
3. The initial Rim branch overlapped a protected cell. Reduce the offset to 0.91 units and lift the branch ends by 0.05 units to clear a small terrain overlap at High pass. The minimum cart gap was then 2.617 units. Reduce the High pass offset from 1.25 to 1 unit and repeat.

### C. Verify

4. Run `make test` and `node_modules/.bin/vite build`. Cross two directions, two pause settings, 16 departure offsets from 0 to 90 s plus absence, eight cart direction combinations and two cart schedules [1].
5. With Vite on port 4173 run `EXITS=/tmp/exits84.png node dispatch.browser.mjs`. From Passing place open Arrival bays. Switch trailheads and test Solo walk before restoring delayed travel [3].

## IV. Results

**TABLE I. Final one-way trials**

| Measure | Result |
|---|---|
| Completed schedules | 1,088 of 1,088 |
| Minimum walker gap | 0.910 units |
| Minimum cart to walker gap | 2.813 units |
| Maximum cumulative stop including planned rests | 41 s |
| Maximum stop at 60 s offset with / without rest | 10.1 / 0 s |
| Loaded sweeps clear | 18 of 18 |

The suite and production build passed. The two branch footprints cleared the terrain and avoided lake and paddy cells. Chrome verified the controls and return to walking.

![High pass arrival bay with a walker on the teal branch and another at the coral departure point](84-bays.png)

*Fig. 1. The arriving walker finishes in 57.75 s, before the second departure at 60 s.*

## V. Discussion and limitations

The 41 s maximum covers a different schedule matrix from the prior 68 s result. At a matched 60 s delay, the longest stop including a planned rest fell from 68 to 10.1 s. The preview shows a snapshot. Live freight remains disabled.

## VI. Conclusion and next experiment

Check a returning walker leaving the bay while a second traveler starts. Require both to finish with at least 0.8 units between walkers and 2.6 units to carts.

## References

[1] [Schedule tests](../mountain-staging.test.mjs)
[2] [Exit geometry and release rules](../eastern-exits.js)
[3] [Chrome walkthrough](../dispatch.browser.mjs)

# 85 · Can a returning walker merge with a delayed departure?

God Mode · 2026-12-16 · Baseline 65a54b4
*AI development record from simulation traces and Chrome inspection.*

**Abstract—** After a six-second bay stop, the returning walker and a delayed departure use a two-second head start. All 1,124 schedules completed with a minimum walker gap of 0.91 units. The trial covers one returning traveler with an optional one-way companion. Independent changes of direction remain untested.

**Index Terms—** trail access, return trip, walker spacing, simulation

## I. Objective

Return the first walker to the original departure point without blocking the second walker's exit. Require 0.8 units between walkers, 2.6 units to carts and unchanged cart order.

## II. Equipment and materials

| Item and version | Role | Configuration |
|---|---|---|
| Node 26.15.0 | Simulation | 0.05 s steps, three carts |
| Experiment 84 | Control | Fitted eastern lanes and separate exit bays |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome | 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Run `make test` from the repository root. Retain the prior 1,088 one-way schedules. Use their solo finish times to locate the new turnaround boundaries [1].

### B. Change one condition

2. Rest six seconds at the far bay and retrace the first walker's lane. Give an already departing second walker two seconds plus any planned midpoint rest. Otherwise delay the second departure until the returner has a two-second lead [2].

### C. Verify

3. Repeat the original schedule matrix with a return leg. Add nine offsets around the nominal turn for each direction and rest setting, including one tick before, exactly at and one tick after the turn. Verify rest duration, final coordinates, vehicle order, clearance and completion [1].
4. Run `node_modules/.bin/vite build`. With Vite on port 4173 run `TURN=/tmp/turn85.png node dispatch.browser.mjs`. Check solo travel, the 64-second second start, replay, freeze and both bays [3]. The initial test expected a 1.85 s Rim delay. The current 58.10 s outbound leg and six-second stop leave 0.10 s of head start. Correct the expectation to 1.90 s and repeat.

## IV. Results

**TABLE I. Return trip checks**

| Check | Result |
|---|---|
| Completed cases | 1,088 matched plus 36 boundary cases |
| Minimum walker gap | 0.910 units |
| Minimum cart to walker gap | 2.813 units |
| Maximum extra merge wait | 8 s |
| Extra wait for a solo walker | 0 s |

The suite, production build and corrected Chrome walkthrough passed. The carts finished in request order.

![Two walkers at the Rim exit with one departing ahead of the returning traveler](85-turn.png)

*Fig. 1. The Rim replay shows a 124.10 s round trip with a 1.90 s extra wait for the delayed departure.*

## V. Discussion and limitations

The longest additional delay includes allowance for a planned six-second pause. It excludes the returning walker's own six-second bay stop. The preview covers one returner and at most one one-way walker. It does not model unscheduled reversals or a crowd. Live freight remains off.

## VI. Conclusion and next experiment

Introduce the fitted path as a solo option in the reversible island trial. Check both exits, turnarounds, the carried pack and restoration of the original terrain before allowing automatic traffic.

## References

[1] [Schedule matrix](../mountain-staging.test.mjs)
[2] [Return rule](../eastern-exits.js)
[3] [Chrome walkthrough](../dispatch.browser.mjs)

# 86 · Which of six island checks reveal a problem?

God Mode · 2026-12-27 · Baseline e475d82
*AI development record from the tests and Chrome inspection. Paul approved one bounded pass.*

**Abstract—** The new downhill view showed the loaded eastern walk through both bends. All 18 continuous cart routes met the grade and radius targets. A western storm supported three extra bean deliveries. The finite spring ran out before the fourth release. Eight feeding koi showed projected fin overlaps in 165 of 208 sampled frames. No balance rules changed.

**Index Terms—** mountain trails, freight, irrigation, feeding, visual clearance

## I. Objective

Finish the reversible solo detour and measure transport, water and pond behavior before choosing further work. The scheduled timer stayed paused.

## II. Equipment and materials

| Item and version | Purpose | Configuration |
|---|---|---|
| Node 26.15.1 and Three 0.180.0 | Simulation and geometry | Fixed 60 Hz updates |
| Vite 7.3.8 and Playwright Core 1.56.1 | Chrome | 1280 × 800 |
| Rust farm function | Meal comparison | Six ripe pears, two fish and empty pantry |

## III. Procedure

### A. Establish the baseline

1. Begin at the repository root. The earlier loaded round trip passed, but the uphill camera hid part of a switchback. Use the fitted line from experiment 81 and keep the original terrain and trail meshes available for restoration [1].
2. Use the assembled road with parking approaches and aprons in both directions. Check the whole route using the existing moving grade and turn measurements, including samples across joins [2].

### B. Change one condition

3. Join the original trailheads to the fitted Quartz holds. Switch only the walking geometry during the detour and look downhill. In Chrome, pick up electrum, reverse while paused, consult the map, unload at the Rim, return to High pass and restore the hillside [3].
4. For the water trial define a day as 60 simulated seconds. Start with an empty tank and three bean loads. Run ten days with an unlimited delivery sink. Add one western rain pulse at the start of day nine in the wet case. Separately request four units per round for six rounds with all gates repaired, harvesting after each request. Compare a 12-unit budget with unlimited spring water and no recharge [4].
5. Compare two picks followed by immediate sharing or feeding and a paired harvest. Count actions to first and second meal, excluding navigation [5]. For 2, 4 and 8 fish run 120 seconds with a 2.6-second feeding window every 15 seconds. Sample every sixth simulation tick during feeding. Project each posed fin triangle onto the pond plane, test for overlap between fish and check fin vertices against the shoreline [4].

### C. Verify

6. Run `make test`, `cargo test --offline --locked`, `node island-batch.test.mjs` and `node_modules/.bin/vite build`. The meal test runs natively so it works without a prebuilt WebAssembly file. The browser function also yielded the same meals in a separate check.
7. With game assets built and Vite on port 4173 run `DETOUR=/tmp/e86final.png node eastern-walk.browser.mjs`. Use a fresh page to reset inventory.

## IV. Results

**TABLE I. Six checks**

| Check | Observation |
|---|---|
| Eastern detour | 125.52 units. Both exits matched the road. One electrum reached the foundry. |
| Continuous road | Minimum radius 3.672 against 3.4 required. Maximum grade 23.0% against 25% allowed. |
| Day-nine storm | Six units captured, one overflowed. Six cumulative bean deliveries versus three. Tank empty by day end. |
| Limited spring | Four harvests versus eight. First missed release in round four. |
| Feeding fins | Overlap in 2, 56 and 165 of 208 frames with 2, 4 and 8 fish respectively. No sampled fin vertex crossed shore. |
| Two pears | First meal at action two by sharing or five by fishing. Both meals available after four or five actions respectively. Feeding adds fish immediately. |

![Walker carrying electrum along the exposed coral switchbacks on the eastern detour](86-detour.png)

*Fig. 1. Looking downhill keeps the walker, pack and neighboring bends visible.*

## V. Discussion and limitations

The full suite, separate native meal test, final water and fin checks, Chrome walkthrough and production build passed. Projected overlaps measure crowding as seen from above. They do not establish a three-dimensional collision. The day length and spring budget are test assumptions. The storm comparison concerns water and freight only. Meal counts omit travel time. Live mountain freight and automatic walkers remain disabled.

## VI. Conclusion and next experiment

Feeding crowding is the strongest measured issue. A later test could spread feeding targets and check overlap rates without changing meal yield. Paul also asked about the transition from mountains to lowlands. A proposed terrain trial would compare slope profiles on copied ground while preserving southbound drainage. The current northern ridge already tapers gradually and the three highland channels have fixed courses with variable discharge [6].

## References

[1] [Eastern walk](../eastern-walk.js)
[2] [Through-route checks](../mountain-staging.test.mjs)
[3] [Chrome walkthrough](../eastern-walk.browser.mjs)
[4] [Water and koi tests](../island-batch.test.mjs)
[5] [Farm actions and meal comparison](../src/lib.rs)
[6] [Northern highlands and river flow](../highlands.js)

### Follow-up proposal · 2026-12-27

Paul proposed a river between towns, distinct elevations across the divide and a wider sandy southern coast. The current [terrain generator](../terrain.js) cuts the northern channels only north of the village region. Test the regional elevation layer first. Lower steep shoulders by moving material to lower neighbors, retain local peak and valley detail, then trace the drainage before grading roads or placing foundations. Compare elevation profiles, flow continuity and sand area against the original island. This is a proposed experiment.

### Art direction · 2026-12-27 · Western watershed and delta

Paul supplied the overhead game view and requested an annotated terrain study. The current view puts an isolated waterfall pool on the bluff, repeated oval paddies below the caldera and rectangular farms on a flat shelf. The proposed western stream links the high lake to the lighthouse headland. A separate river passes the village bridge and divides into shallow channels among the fields. Keep barns and paths above seasonal flooding. Preserve the high eastern settlement and let the foothills soften toward the lower western plain.

![Proposed western headwaters, Beacon Falls, terraced slopes, town bridge and sandy delta](watershed-concept.png)

*Concept figure. Generated paintover of Paul's screenshot. The channels, receding rock faces and settlement positions are illustrative. The game terrain is unchanged.*

The paddy stack still looks too regular. Trace individual level curves in the height map, vary shelf widths and show the feeder ditch reaching the highest field. Check that each outlet is lower than its inlet before setting field boundaries.

# 87 · Can the island show a continuous landscape from headwaters to sandbars?

Pearlight Isle · 2026-12-27 · Concept baseline 7ff54e8

*AI development record from Paul’s terrain direction, source changes and local game captures.*

**Abstract—** A western feeder, seven lower paddies and two delta outlets now appear in the playable overview. Extending the southern shoal and raising the viewing angle exposed more of the coast. The capture documents appearance only.

**Index Terms—** voxel terrain, contour terraces, river delta, coastal relief

## I. Objective

Make the falls, village, farms and coast readable together while retaining the race layouts.

## II. Equipment and materials

| Item | Use |
|---|---|
| Vite, Chrome, Playwright | Local game capture at 1680 × 1040 |
| Terrain generator and concept [1], [2] | Compare relief and channel placement |

## III. Procedure

### A. Baseline

1. Compare the isolated pool and oval paddies in the supplied view with the proposed catchments.

### B. Change

2. Grade foothills and redistribute quarter blocks over three passes on selected slopes.
3. Cut curved reaches, step the lower paddies and add crossings. Extend the southwest fan and southern spit.

### C. Verify

4. Open the local game on port 4173, choose Watershed and capture the rendered overview. Defer automated checks at Paul’s request.

## IV. Results

**TABLE I. Visible changes**

| Condition | Observation | Evidence |
|---|---|---|
| First render | Farm branches met the shoreline almost immediately | Development observation |
| Revised terrain | Two outlets cross sand west of Willow. A longer beach wraps both loops. | Fig. 1 |

![Playable Watershed overview with terraced hillside, western falls, farm outlets and southern spit](87-watershed.png)

*Fig. 1. North faces up. The southern beach extends inside the existing grid.*

## V. Discussion and limitations

Surface marks respond to western outflow. The new channels and flume do not simulate conserved discharge or seasonal flooding. The historic height comparison and flat freight assumptions may conflict with cut channels under raised decks. No regression suite was run.

## VI. Conclusion and next experiment

The overview shows the proposed geography. P1 Watershed crossings should compare deck clearance and route continuity in both directions before treating transport as verified.

## References

[1] [Terrain shaping](../watershed-land.js)

[2] [Watershed concept](watershed-concept.png)

# 88 · Do the cart decks cover the new riverbeds?

Pearlight Isle · 2026-12-27 · Baseline ea6a3b7

*AI development record from local route samples and a game capture. Paul requested one backlog item.*

**Abstract—** Both farm bridges covered the sampled channel crossings. Wheat remained on land. The cart and rendered spans now share a deck elevation.

**Index Terms—** freight, bridge decks, route clearance

## I. Objective

Check support across each cart route without flattening the riverbeds.

## II. Equipment and materials

| Tool | Role |
|---|---|
| Node 26.15.1 | Route sampling |
| Chrome, Playwright | Farm belt view at 1440 × 860 |

## III. Procedure

### A. Baseline

1. Sample route centers every 0.05 units. Each wet route had 80 samples at elevation −0.5, contradicting the previous flat-ground assumption.

### B. Change

2. Share dimensions between the rendered spans and deck queries. Close plank seams and exclude post margins from usable width.

### C. Verify

3. Run `node freight.test.mjs` at 0.025 spacing and sample 16 shoulder points at radius 1.25. Capture Farm belt.

## IV. Results

**TABLE I. Below-grade center samples [1]**

| Route | Samples | Support check |
|---|---:|---|
| Wheat | 0 | Pass |
| Beans | 160 | Pass |
| Squash | 160 | Pass |

![Farm belt and timber crossings on both sides of wheat](88-freight.png)

*Fig. 1. Both timber spans appear along the depot approaches.*

## V. Discussion and limitations

The return path retraces the sampled centerline. The discrete shoulder check does not establish continuous wheel or rail clearance. The wider terrain suite remains deferred.

## VI. Conclusion and next experiment

Freight support passed the focused check. Walking deck heights remain the next P1 crossing question.

## References

[1] [Freight sampling](../freight.test.mjs) and [bridge dimensions](../freight.js)

# 89 · Do the walking routes stay on land or on a deck across the new riverbeds?

Pearlight Isle · 2026-12-27 · Baseline d40f9c5

*AI development record from route samples, test output and local game captures. Paul chose the task by asking for one backlog item with the process explained.*

**Abstract—** The watershed of experiment 87 left four test suites failing and no walking check. A survey of all 19 routes at 0.05 spacing found five route crossings over open channel with no deck in the walk model: one walker waded at −0.25 and four stood at the datum over a −0.5 bed. The trail carve had also cut four dike cells of the top paddy from 3.75 to as low as 1.25. Four shared footbridge rectangles now serve both the renderer and the walk, two trails were rerouted, and the terraces keep 3.25 units from the switchback. All 27 Node suites, the Rust tests and eight browser walkthroughs pass. Three stale assertions were re-measured and documented instead of bending the land back. Old town ground rose in experiment 87 and still needs its own check.

**Index Terms—** footbridges, route sampling, terrace dikes, regression baselines, voxel terrain

## I. Objective

Backlog P1, Watershed crossings: compare ground and deck heights on walking routes, check the upper flume, the switchbacks and both Willow directions, and reconcile the old flat-ground and historical height assertions with the new riverbeds. Success means that no sampled walker position is over open channel without a deck, every dike stands above its paddy, and `make test` exits 0 with each changed expectation explained.

## II. Equipment and materials

| Item and version | Role | Relevant configuration |
|---|---|---|
| macOS, Darwin 25.6.0 | Host | Local checkout, no remote |
| Node 26.15.1 | Route sampling and suites | `make test`, 27 Node suites plus `cargo test` |
| Vite 7.3.8, Chrome, playwright-core 1.56.1 | Running game | Dev server on port 4189, 1440 × 860 |
| Commit 7ff54e8 | Control terrain | Last commit before the watershed, extracted with `git archive` |
| [Height survey](caldera-keep-heights.csv) | Historical baseline | 352 × 272 cells from 8f84d90 |

## III. Procedure

### A. Establish the baseline

1. In the repository root on d40f9c5, run 14 terrain and route suites one at a time with `node NAME.test.mjs`. Four failed: `walks`, `terrain`, `mountain-staging` and `mountain-freight`. The other ten passed.
2. Sample every walking route every 0.05 units with `sample(route,d)` and list each run where the ground is below zero or the cell carries a channel color. Table I gives the result.

The walk model takes a walker's height as the larger of the ground and a deck, and the deck defaults to zero. That default held four walkers at the datum above water, so the old test saw only the fifth, who waded. The stair foundation near High pass also reads below zero (40 cells, all from experiment 51). Those are dry and intended, so the rule to enforce is about open channel, not about every low cell.

3. Recompute the terrace outline and compare each cell with its design level. Of 739 terrace cells, 4 were off level, all dike cells of step 7 at x −55 to −53, z −13 and −12. The switchback is carved after the terraces and does not respect reserved cells. Two dikes stood at or below the paddy they hold.
4. Print the five cells that block the two road trials. All carry the dike color `0x999346` on rows −12 and −13.

Each failure therefore needed its own verdict. For the routes the terrain was right and the walk model was incomplete. For the top paddy the terrain was wrong. The historical figures remained to be judged.

### B. Change one condition at a time

5. **Footbridges.** Add `footbridges` and `footDeck` to [walks.js](../walks.js) and draw the same list in [game.js](../game.js), as experiment 88 did for freight. The deck top is the freight datum, 0.05. Route profiles sample the deck where one exists.
6. **Routes.** Move the last bend of Rice terraces → Mill gap to (−20, 14) so it joins the bank before the span. Send the falls trail over the existing farm span at (−42, 16). A character map showed paddy dike on row 16 and water on row 17, so there is no north bank to follow and the trail must cross again at the river bend.
7. A first span on the old alignment touched the squash cart bridge (gap 0.00 at four alignments and three deck sizes). A search over the two bend vertices kept 1,241 valid alignments. The shortest with at least 0.75 of separation uses vertices (−54, 20.6) and (−64, 16.4): a 9 × 1.8 span centered at (−58.72, 18.62).
8. **Terraces.** Skip terrace cells within `shelfClearance` of the switchback in [watershed-land.js](../watershed-land.js). Table II records the sweep that set the value to 3.25.
9. The new abutment rule failed once: the seventh plank of the Pond bend span, drawn since experiment 87, ended where the Wind pass slope stands at 0.75. The span is now six planks long with both ends at the datum.

With the routes and dikes corrected, two suites still failed. Both compared the present land with figures recorded on earlier land, so the next question was what had changed underneath them.

### C. Reconcile the recorded figures

10. Compare the trial road earthworks on 7ff54e8 and on the working tree. Fourteen of 344 floor cells changed, all on row −12, where a 2.75 bench stood before the watershed. Cuts are identical. Fill rose from 87 cells and 32 units to 90 cells and 45.25 units. The assertion in [mountain-freight.test.mjs](../mountain-freight.test.mjs) now records both.
11. Export `shaped` from [terrain.js](../terrain.js), marking cells whose height `shapeLand` changed. The historical window in [terrain.test.mjs](../terrain.test.mjs) now attributes each of its 5,908 cells: 3,397 match the survey, 2,500 were reshaped and 11 fit neither class. Tracing those 11 through three checkouts showed that ea6a3b7 deleted the loop that built seven oval paddy mounds. The test names that removal and rejects any other difference.

### D. Verify

12. Run `make test`. Start `node_modules/.bin/vite --host 127.0.0.1 --port 4189 --strictPort` and run eight walkthroughs with `GAME_URL=http://127.0.0.1:4189 node NAME.browser.mjs`: walks, freight, mountains, mine-walk, mountain-map, island-road, quartz-collection and eastern-walk.
13. In the game choose Trails → Spring bridge → Rice terraces → Beacon falls, set Brisk pace, pause after 6.6 seconds and capture. Stop the server afterward. No reset is needed because nothing is saved.

## IV. Results

**TABLE I. Walking routes over open channel at 0.05 spacing, before the change**

| Route | From → to (x, z) | Wet samples | Bed | Walker height |
|---|---|---:|---:|---:|
| Pond bend → Wind pass | (18.0, 3.3) → (22.0, 4.7) | 85 | −0.25 | −0.25 |
| Rice terraces → Beacon falls | (−37.8, 14.0) → (−39.6, 17.0) | 70 | −0.5 | 0 |
| Rice terraces → Beacon falls | (−58.4, 20.0) → (−63.0, 18.6) | 97 | −0.5 | 0 |
| Rice terraces → Mill gap | (−22.0, 15.0) → (−20.0, 19.0) | 95 | −0.5 | 0 |
| Spring bridge → Mill gap | (−20.2, 15.0) → (−20.0, 19.0) | 80 | −0.5 | 0 |

The other 14 routes, including the switchbacks, the three mine ledges, the boardwalk and the Willow Lake shore, had no wet samples.

**TABLE II. Terrace clearance from the switchback**

| Clearance | Terrace cells | Rice plants | Dikes not above paddy | Blocked cells, through road | Blocked cells, first trial |
|---:|---:|---:|---:|---:|---:|
| 0 (d40f9c5) | 739 | 489 | 2 | 5 | 7 |
| 2.65 | 735 | 487 | 0 | 1 | 3 |
| 3.00 | 732 | 485 | 0 | 1 | 3 |
| **3.25** | **727** | **480** | **0** | **0** | **2** |
| 3.50 | 724 | 477 | 0 | 0 | 2 |

The recorded values for the two trials were 0 and 2. The trail blends its shoulder over 2.65 units, which restores the dikes. The wider trial deck needs 3.25.

**TABLE III. Footbridges after the change, 0.025 spacing [1]**

| Span | Routes | Wet samples | Deck past water | Off center | Deck above bed | Gap to cart deck |
|---|---|---:|---:|---:|---:|---:|
| Pond bend | Pond bend ↔ Wind pass | 170 | 0.88 | 0.05 | 0.30 | 43.42 |
| Mill gap | Rice ↔ gap, Spring ↔ gap | 321 | 1.00 | 0.18 | 0.55 | 5.41 |
| Paddy foot | Rice ↔ falls | 160 | 1.00 | 0.00 | 0.55 | 13.72 |
| River bend | Rice ↔ falls | 285 | 0.94 | 0.00 | 0.55 | 0.82 |

All 936 wet samples stand on a deck. The falls trail grew from 66.85 to 68.84 units. Its closest approach to the squash cart centerline rose from 2.44 to 3.15. The 38 directed walks still finish with no step above 0.35.

**TABLE IV. Suites**

| Check | Before | After |
|---|---|---|
| Node suites | 4 of 14 sampled failed | 27 of 27 pass |
| `cargo test` | Not run in 87 or 88 | 16 pass |
| Browser walkthroughs | Not run | 8 of 8 pass, no page errors |

![A walker paused on the new River bend footbridge with the squash cart bridge at lower left and intact paddy dikes behind](89-crossings.png)

*Fig. 1. Rice terraces → Beacon falls, paused 39 units from the falls. A strip of bank separates the footbridge from the cart deck.*

The flume was checked by arithmetic from its drawn dimensions, since it exists only in the renderer. Its lowest side rail passes 2.45 above the switchback tread at (−56.7, −13.6). The pack check uses 1.075 above the feet. Both ends rest on ground.

## V. Discussion and limitations

The three verdicts differ and the record should keep them apart. Five crossings were missing decks. One paddy was breached. Three recorded figures described land that had since changed on purpose. Re-measuring those figures is defensible only because each difference was traced to a cause: 14 cells to the lost bench and 11 cells to the retired ovals.

The terrace clearance leaves cleared cells at natural ground. The terraces are a mound on flat land, and d40f9c5 already had datum cells between the trail ramp and the dikes on row −11. The change widens that gap by one row. Raising those cells instead would put walls beside the tread and change the cart sweep counts, which still match their recorded values.

Sampling is discrete. A deck is a rectangle with no rail collision. The flume clearance is not an automated check, and cart and driver heights were not compared with it. The sign at Mill gap stands at the south end of the deck. Terrace storage and channel flow remain unmodeled.

![Old town with stepped ground rising through the village and footpaths broken into fragments](89-old-town.png)

*Fig. 2. Old town on the working tree. This ground was raised in experiment 87 and was not changed here.*

One observation falls outside this experiment. In the box x −16 to 12, z −12 to 12, 382 of 725 cells differ from the survey, and the Old town and Pond bend stops rose from 0 to 0.25. Fig. 2 shows footpaths painted at the datum disappearing under the raised ground and houses meeting stepped slopes. The 80 East city lots are untouched: the new test asserts that none stands on reshaped ground.

## VI. Conclusion and next experiment

Walkers now cross every channel on a deck that the renderer and the walk model share, and the regression suite is green for the first time since the watershed. Next, P1 Old town seating: compare each Old town building base, the well and the painted paths with the ground beneath them. Success is zero buried path segments and every base within 0.25 of its ground, shown in one capture.

## References

[1] [Walk routes and footbridges](../walks.js) and [crossing checks](../walks.test.mjs)

[2] [Terrace clearance and channel colors](../watershed-land.js)

[3] [Height attribution](../terrain.test.mjs) and [shaping footprint](../terrain.js)

[4] [Trial road earthworks](../mountain-freight.test.mjs)

[5] [Experiment 87](#87--can-the-island-show-a-continuous-landscape-from-headwaters-to-sandbars) and [experiment 88](#88--do-the-cart-decks-cover-the-new-riverbeds)

# 90 · Does Old town stand on its ground again, clear of the village river?

Caldera Keep · 2026-12-27 · Baseline e9dacce

*AI development record from terrain samples, test output and local game captures. Paul chose the task: "continue with the next backlog item, old town seating."*

**Abstract—** Experiment 87 raised a foothill and cut a river through ground that Old town had always treated as the datum. A survey found the well under 1.00 to 2.50 units of ground, the Pottery and Bakehouse set in ground 2.00 to 4.00 high, three houses and the fish pond rim standing partly in open channel, and 8 of 10 painted path segments at least partly buried. The foothill is now held back from a level seat around the village, river banks no longer rise inside that seat, and the river runs east of the houses, widens at the Pond bend footbridge and passes east of the fish pond. All five house bases, the well, the path ring, the ten paths and the pond rim are level and dry, except 3 of 288 Boathouse samples that touch a 0.25 rise older than the watershed. `make test` exits 0 and 12 browser walkthroughs pass.

**Index Terms—** village seat, foothill mask, river alignment, footbridge abutments, voxel terrain

## I. Objective

Backlog P1, Old town seating: compare each building base, the well and the painted paths with the ground beneath them. Success is zero buried path segments and every base within 0.25 of its ground, shown in one capture.

## II. Equipment and materials

| Item and version | Role | Relevant configuration |
|---|---|---|
| macOS, Darwin 25.6.0 | Host | Local checkout of e9dacce |
| Node 26.15.1 | Terrain sampling and suites | `make test`, 27 Node suites plus `cargo test` |
| Vite 7.3.8, Chrome, playwright-core 1.56.1 | Running game | Dev server on port 4189, 1440 × 860 |
| Commit 7ff54e8 | Control terrain | Last commit before the watershed |
| Commit d40f9c5 | Terrain of experiment 89 | Extracted with `git archive` |

## III. Procedure

### A. Measure before changing anything

1. Sample the ground every 0.25 units under each house's grass apron, the well, the plaza discs, the ten painted paths, the orchard, the pasture, the spring and the fish pond. Run the same script on 7ff54e8 as the control. Table I gives the result.
2. Read the renderer. The plaza, the houses, the well and every path west of x 20 are drawn at fixed heights near zero. The potter and the animals walk at zero. Old town never reads the terrain.

Two causes followed from the land-shaping code. The foothill's middle lobe begins at z 7 and spans x −15 to 30, which covers the village. The river's control points at (19, −8) and (20, 4) put a channel four cells wide through the eastern houses. Lifting every Old town object onto sloping ground would have touched the potter's walk, the animals and the village test, so the land was corrected and the village left alone.

### B. Change one condition at a time

1. Define a seat as a capsule of radius 10.5 around the line from (−8, −2) to (10, −3). Multiply the middle lobe by a smooth step that is zero inside the seat and one 9 units beyond it. Re-survey.
2. Move the river's two village control points east to x 21.5 and narrow the channel from half width 2 to 1.5. Re-survey.
3. Skip the bank blend for cells inside the seat when it would raise them. This removed the 0.25 rise under the Pear cottage (43 samples) and the Weaver's loft (9 samples).
4. Reduce the outer plaza green from radius 12 to 9.6. At 12 it covered 338 samples of open channel.
5. Route the river south of the fish pond, whose rim reaches z 15.
6. Refit the Pond bend footbridge. Table II lists the alignments tried.

The footbridge decided the river's path. The walk on the Wind pass is grade-limited to one unit of rise per unit of travel, so a tall cell just beyond the east abutment lifts the walker while still over water. With a straight, narrow river at x 21.5 the hill stood 1.25 high one cell beyond the bank and the check failed. Bending the river back west below the Boathouse and widening it to half width 2 at the crossing reproduces the conditions of experiment 89 at that one place.

### C. Record the result as tests

1. Add Old town checks to `village.test.mjs`: every house base within 0 to 0.25 and dry, each porch walk at zero, the path ring of radius 8.65 at zero and dry, the outer green dry, all ten painted paths at zero across a 1.4 width, the potter's walk at zero, and the pond rim at zero and dry.
2. Re-measure the height attribution in `terrain.test.mjs` and record the cause of the change.
3. Run `make test`, then the browser walkthroughs against the dev server.

## IV. Data and results

**TABLE I. Ground under Old town features, sampled every 0.25 units**

| Feature | Before watershed (7ff54e8) | Experiment 89 (d40f9c5) | Now |
|---|---|---|---|
| Pottery base, 208 samples | 0.00 | 2.00 to 3.25 | 0.00 |
| Bakehouse base, 270 | 0.00 | 2.25 to 4.00 | 0.00 |
| Weaver's loft base, 210 | 0.00 | 0.50 to 2.75, 9 in channel | 0.00 |
| Pear cottage base, 221 | 0.00 | 0.00 to 2.00, 35 in channel | 0.00 |
| Boathouse base, 288 | 0.00 to 0.75, 3 off datum | −0.25 to 1.25, 51 in channel | 0.00 to 0.25, 3 off datum |
| Well, radius 2.6, 334 | 0.00 | 1.00 to 2.50 | 0.00 |
| Path ring, radius 8.65, 3,751 | 0.00 | −0.25 to 3.75, 96 in channel | 0.00 |
| Painted paths, 10 segments | All level | 8 at least partly buried | All level |
| Fish pond rim, 2,880 | Level and dry | 197 in channel | Level and dry |

**TABLE II. River and footbridge alignments**

| River past the village | Footbridge | Result |
|---|---|---|
| x 19 to 20, half width 2 (experiment 89) | Center (20, 4), six planks | Three houses and the pond rim in channel |
| x 21.5 straight, half width 1.5 | Center (21.5, 4.56), five planks | Passed until the river was moved off the pond; then the walker rose over water |
| x 22 straight, half width 1.5 | Center (22, 4.74), five planks | Failed the walk check, and an old hill toe stood 1.25 to 1.50 high beside the Pear cottage |
| x 21.5, then (20, 4.5) at half width 2, then x 22 past the pond | Center (20, 4), six planks, yaw −0.345 | Passed: 170 wet samples, margin 0.88, clearance 0.30 |

**TABLE III. Clearances after the change**

| Measure | Value | Test floor |
|---|---|---|
| Boathouse base to open channel | 0.57 | 0.50 |
| Pear cottage base to open channel | 1.33 | — |
| Weaver's loft base to open channel | 2.75 | — |
| Fish pond sand rim to open channel | 0.53 | 0.50 |
| Cells in the survey window matching the 8f84d90 survey | 3,777 (was 3,397) | Exact |
| Cells in the window changed by shaping | 2,120 (was 2,500) | Exact |

**TABLE IV. Suites**

| Check | Result |
|---|---|
| Node suites | 27 of 27 pass |
| `cargo test` | 16 pass |
| Browser walkthroughs, dev server | 12 of 12 pass: walks, residents, inspection, orchard, grazing, care, runoff, freight, mountains, lake, drainage, waterline |
| Browser walkthroughs, built copy under a subpath | 4 of 4 pass: walks, care, orchard, residents |

![Old town with the village level around its well, whole footpaths, the river running east of the houses and a footbridge below the Boathouse](90-old-town.png)

*Fig. 1. Old town on the working tree, same view as Fig. 2 of report 89. The well, the path ring and all five houses are visible and the river passes between the village and the Wind pass.*

The only console error in every run is a 404 for `/favicon.ico`, which predates this work.

## V. Discussion and limitations

The seat restores the ground that Old town was built for. It does not make Old town follow terrain: the renderer still draws the village at fixed heights, so any later reshaping inside the seat would bury it again. The new test is the guard.

The foothill now begins about 12 units north of the well and climbs over the 9-unit blend. The east bank of the river meets the Wind pass hill in one step, from 0.25 to 2.50 or more. Both are steeper than the land of experiment 87 at those places.

The Boathouse stands 0.57 from open water and the pond rim 0.53. Nothing models flooding, so these gaps are geometric only. Three Boathouse samples still touch a 0.25 rise that was there before the watershed.

Only Old town was surveyed. Every path west of x 20 is painted at the datum, and those outside the seat were not compared with their ground. Sampling is discrete at 0.25 units.

Two things changed outside the experiment at Paul's direction. The island's displayed name is now Caldera Keep, because Pearlight was taken; the survey file was renamed `caldera-keep-heights.csv` afterward, and earlier reports keep the island's old name in their datelines. A prebuilt copy of the game is in `pages/`, made by `make pages` with relative paths, and a workflow publishes that folder to GitHub Pages. It was tested locally under a subpath, not on GitHub. The folder is a build output and goes stale until `make pages` is run again.

## VI. Conclusion and next experiment

Old town meets the backlog criterion: no path segment is buried and every base is within 0.25 of its ground. Next, P1: survey every datum-painted path outside Old town against its ground, starting with the farm lanes at x −42 and z 9. Success is a count of buried samples per path and a decision for each: move the land, or draw the path on the terrain.

## References

[1] [Village seat and river reaches](../watershed-land.js)

[2] [Old town seat checks](../village.test.mjs) and [height attribution](../terrain.test.mjs)

[3] [Pond bend footbridge](../walks.js) and [crossing checks](../walks.test.mjs)

[4] [Pages build target](../Makefile) and [publishing workflow](../.github/workflows/pages.yml)

[5] [Experiment 89](#89--do-the-walking-routes-stay-on-land-or-on-a-deck-across-the-new-riverbeds)

# 91 · Can shared building corners and a lower divide coexist with the new crossings?

Runneth Over · 2026-12-28 · Baseline 5ddcca2

*AI development record from Paul's height observations, Git history, terrain sampling and Chrome captures.*

**Abstract—** The review recovered 51 untracked film sources and exposed conflicts at rotated building corners. Using the lower shared grade supported 91 building footprints. The bean bank and eastern spur now peak at 4.5 and 15 units. Both runoff paths retained their outlets in the fixed storm trial.

**Index Terms—** terrain grading, foundations, drainage, source integration

## I. Objective

Unify the two checkouts and lower the relief beside the pond without burying buildings or losing water delivery.

## II. Equipment and materials

| Item | Role |
|---|---|
| Git, Python 3 | Compare main and lab-films, resolve local links |
| Node, Cargo, Vite, Chrome at 1520 × 940 | Geometry, simulation, local build and inspection |

## III. Procedure

### A. Establish the baseline

1. Compare 5ddcca2 and 3e7ea97 with `git rev-list --left-right --count`. The latter was 44 commits behind. Inspect untracked files separately. Preserve the reports, forms and tools in ef2e0c0 and merge in 0b21344. Keep generated media and queue state local.
2. Run `node village.test.mjs`. Three Boathouse samples were 0.25 above the floor. Compare the rotated footprint against each intersected cell. Assigning the last building's grade left 83 mismatched contacts across 52 pads in the intermediate trial.

### B. Change

3. Grade shared cells to the lower floor and extend stone bases to reach it [1]. Reduce the short bank and the local eastern spur while retaining the pass. Recalibrate west and east rain transfer to preserve the storm fixture [2].
4. Repair two renamed survey links. Replace the film preview's session-specific directory and blanket deletion with a fresh temporary directory per invocation.

### C. Verify

5. Run `for f in village terrain walks drainage freight; do node "$f.test.mjs" || exit 1; done` and `make pages`. Open Old town and East city from a fresh local game. Rust tests ran before the terrain edits. For each series entry compare the form name with its slug and resolve the Markdown file targets relative to the report folder.

## IV. Results

**TABLE I. Focused checks**

| Check | Observation |
|---|---|
| Film sources | 51 pairs, 283 local file references resolved |
| Building support | 80 city homes, six civic buildings and five village homes passed |
| Bank and eastern spur | Peaks of 4.5 and 15 terrain units |
| Walks | 936 wet samples across four footbridges |
| Drainage | Both outlets and 30 pulse budgets passed. Dry and full trials delivered 3 and 6 loads |
| Local release | Pages built. Vite warned about the main chunk size |

![Fish farm, lowered riverbank, eastern spur and bean farm](91-river.png)

*Fig. 1. The road crosses the eastern saddle above the low spur. The pond and fields are visible together.*

![East city foundations on the hillside](91-city.png)

*Fig. 2. East city after grading the overlapping lots.*

## V. Discussion and limitations

The shared bridge geometry is a strength. Center samples alone missed corner intersections. The foundation check shares its footprint helper with construction, so it cannot independently guarantee rendered doorway clearance. Rain coefficients preserve gameplay and have no physical calibration. The film renderer was not run. The Pages workflow can publish stale assets when a source change omits a rebuild.

## VI. Conclusion and next experiment

Retain the lower relief. Sample western painted paths against terrain and count buried points by segment before changing their grade.

## References

[1] [Foundation grading](../terrain.js) and [building checks](../village.test.mjs)

[2] [Divide](../divide.js) and [drainage trial](../drainage.test.mjs)

[3] [Film series](../tools/films/series.json)

# 92 · Where do the western paths disappear and how high is the step to each door?

Runneth Over · 2026-12-28 · Baseline 2b5cd76

*AI development record from Paul's request, source comparisons, numerical surveys and local Chrome views.*

**Abstract—** Sampling the width and rounded ends of western paths revealed 588 buried points. Adjusted paths cleared all 372,472 revised samples. Graded entrances at 86 buildings limited changes between consecutive tread heights and the ground at the exit center to 0.25 units.

**Index Terms—** paths, terrain sampling, stair grading

## I. Objective

Preserve paddy banks while exposing the painted farm lanes. Connect hillside thresholds to street level without a large final drop.

## II. Equipment and materials

| Item | Role |
|---|---|
| Node, Three.js | Shared path geometry and sample positions [1] |
| Vite, Chrome, 1520 × 940 | Firehouse and Farm belt views |

## III. Procedure

### A. Establish the baseline

1. Push and verify the integrated baseline on main. Reconstruct the original western curves and straight segments in the survey [1]. Sample laterally and along the run at intervals up to 0.05 units. Include the starting semicircle. A centerline survey missed the east lane cap.
2. Compare original home elevations with street center heights. The largest difference was 2.25 units.

### B. Change

3. Shift the pass turn and east lane start, narrow the falls path beside the dike and retain the flat field and freight lanes. Leave the bank elevations intact.
4. Read street targets before regrading floors. Grade complete footprints and cut ground under stone treads. An intermediate center-only adjustment left a tall exposed side at a raised house.

### C. Verify

5. Run `for f in paths terrain village walks freight drainage; do node "$f.test.mjs" || exit 1; done` and `make pages`. Inspect East city → Firehouse and Farm belt from the home view.

## IV. Results

**TABLE I. Buried surface samples [1]**

| Path | Original | Revised |
|---|---:|---:|
| High Pass | 358 | 0 |
| Falls | 91 | 0 |
| Farm east | 139 | 0 |
| Farm north and all six field and freight groups | 0 | 0 |

All six targeted checks and the release build passed. The 80 home and six civic approaches use 407 treads [2]. The five Old town homes retain their separately checked porches.

![Firehouse and hillside thresholds](92-entrances.png)

*Fig. 1. The firehouse steps descend toward the well.*

![Farm belt junction and narrow trail beside the paddies](92-paths.png)

*Fig. 2. The farm lane meets the trail east of the lower dike.*

## V. Discussion and limitations

The survey counts sampled points, including overlaps. It cannot exclude smaller gaps. The tread test includes lateral ground support but checks the street join only at the center. The change adds physical scenery without routing residents into buildings.

## VI. Conclusion and next experiment

Keep the corrected paths. Check the outer edges of the wide Firehouse apron against the rendered plaza and flag any step above 0.25 units.

## References

[1] [Survey](../paths.test.mjs) and [western routes](../western-paths.js)

[2] [Entrance layout](../approaches.js) and [foundation grading](../terrain.js)

# 93 · Do both sides of the Firehouse steps meet visible paving?

Runneth Over · 2026-12-28 · Baseline 2c92d83

*AI development record from Paul’s request for smaller controls and an entrance review, source inspection and local Chrome captures.*

**Abstract—** Centerline checks missed a 1.75-unit ground drop at the west corner of the Firehouse. The revised survey found visible paving across 86 entrances with a maximum sampled height difference of 0.24 units. Smaller controls and an optional unobstructed view leave the island easier to inspect.

**Index Terms—** terrain grading, street geometry, game interface

## I. Objective

Keep the transition to street paving within 0.25 units across each threshold. Reduce visual clutter while preserving camera controls.

## II. Equipment and materials

| Item | Role |
|---|---|
| Node and Three.js | Shared street slabs, rounded ends, landings and well plazas [1] |
| Vite, Chrome and Playwright | Local Pages build at 1440 × 900 and 390 × 844 |

## III. Procedure

### A. Establish the baseline

1. Verify the prior push at 2c92d83. Compare ground at the center and ends of the final tread. At the Firehouse the ground at the western edge was 7 units high against an 8.75-unit grade. Adding the tread surface gave a 1.81-unit difference.
2. Reconstruct the original road and plaza surfaces from the renderer. At offsets 0.001, 0.12 and 0.24, 44 entrances had a missing painted surface or exceeded the height tolerance.

### B. Change

3. Share street geometry with the test, cut landings, support the Firehouse bays beside the well and widen the estate lane. Add a fourth row just beyond each landing. A separate visibility check exposed paving under ground at 33 entrances in an intermediate version. Adjust the cuts and slab heights.
4. Reduce headings, badges and action buttons, hide performance readings by default and add an eye button. Suppress colliding labels on small screens.

### C. Verify

5. Run `for f in streets paths terrain village walks freight drainage; do node "$f.test.mjs" || exit 1; done` and `make pages`. Serve locally with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Open /pages/, toggle F3 twice, hide with H and restore with Escape. Visit East city → Firehouse. Return to Island and test the eye twice at phone width.

## IV. Results

**TABLE I. Street transitions and controls**

| Measure | Observation |
|---|---|
| 41 points across four rows at 86 doors | 14,104 samples with exposed paving |
| Maximum absolute height difference | 0.24 units |
| Home action panel | 405 × 135 desktop, 299 × 163 phone viewport, CSS pixels |
| Checks | Seven focused suites and local build passed. No page errors recorded |

![Firehouse with graded stone wings at the well](93-firehouse.png)

*Fig. 1. The two engine bays meet the plaza on either side of the well.*

![Compact home controls and island overview](93-island.png)

*Fig. 2. Desktop controls with performance readings hidden.*

## V. Discussion and limitations

The survey compares shared geometric surfaces at discrete locations [2]. It omits moving feet, evaluates the plaza as a disk and does not model every rendered triangle. The phone check used a resized viewport. Touch comfort remains unmeasured. The release build retained the existing large-chunk warning.

## VI. Conclusion and next experiment

Keep the new landings. Compare resident foot positions with the revised street surface along all five loops, starting at the Firehouse.

## References

[1] [Street layout](../streets.js) and [landing grading](../terrain.js)

[2] [Transition survey](../streets.test.mjs) and [controls](../index.html)

# 94 · Can residents hold a foot on the paving while the cape gains a tidal shore?

Runneth Over · 2026-12-28 · Baseline f469454

*AI development record from Paul’s footing and beach request, simulation traces and local browser captures.*

**Abstract—** The old figures followed ground height with a bobbing coat. The revised figures hold a stance foot on the upper surface through each step. All 71,680 sampled poses passed contact checks. The new shore adds 626 land cells and 11 tidal pools outside the protected courses.

**Index Terms—** foot placement, instanced animation, tidal pools, dune terrain

## I. Objective

Keep planted soles on the visible street across all five neighborhoods. Add a dune belt and shallow rock basins while preserving both Willow Lake race directions.

## II. Equipment and materials

| Item | Role |
|---|---|
| Node and Three.js | Terrain, slab contacts and rendered figure transforms |
| Vite and Chrome at 1440 × 900 | Local release walkthrough |

## III. Procedure

### A. Establish the baseline

1. Push the previous revision and verify GitHub main at f469454. Reconstruct the former lower coat center against the highest street surface, using 112 phases per resident and a 0.01-unit tolerance. The coat is a proxy because the old figures had no shoes.
2. A first direct foot placement left a reach over two units near a Firehouse ledge. Search nearby arcs on the same street to reduce leg extension.

### B. Change

3. Index terrain, paving, well plazas and steps. Keep one sole fixed while lifting the other over the surface [1]. Render legs and shoes as instanced geometry.
4. Extend the cape beyond reserved cells. Add wind-shaped dune ridges, grass, rocks and water moving between −0.85 and −0.47 units. Close low rim cells found at the coast [2].

### C. Verify

5. Run `for f in street-walk beaches streets terrain walks residents riding lake oval; do node "$f.test.mjs" || exit 1; done` and `make pages`. Sample 16 midpoints per stance to avoid ambiguity at the exact change of feet. Check low and high tide against all orthogonal pool boundaries.
6. Serve the release at /pages/. Open East city → Firehouse, then Island → South cape → Tide pools → Willow Lake → Grass oval.

## IV. Results

**TABLE I. Old coat center and new foot contact samples**

| District | Below grade | Above grade | New poses passed |
|---|---:|---:|---:|
| Firehouse | 2683 | 578 | 14336 |
| Courthouse | 2280 | 840 | 14336 |
| Library | 2643 | 614 | 14336 |
| Museum | 2351 | 775 | 14336 |
| Police station | 2518 | 675 | 14336 |

All nine focused suites passed. Both Willow directions completed their gates in 35.27 simulated seconds each. The 11 basins cover 396 cells. Chrome reported no page errors.

![Residents around the Firehouse](94-feet.png)

*Fig. 1. Firehouse neighborhood. The numerical contact traces provide the evidence for the soles.*

![Rock pools, dune ridges and grass below the Willow Lake pier](94-tide.png)

*Fig. 2. The western group of pools at the southern cape.*

## V. Discussion and limitations

The old coat and new soles are different contact models. The checks establish sampled support, with an independent paving scan at each stance. They do not prove collision-free movement between residents or smooth motion at every frame. The tide is a local 48-second animation with no sediment transport or exchange with the irrigation simulation. The build retained its large-chunk warning.

## VI. Conclusion and next experiment

Keep the revised footing and coast. Measure how closely residents pass each other on the adjusted arcs, starting with Firehouse turns.

## References

[1] [Street gait](../street-walk.js) and [cycle checks](../street-walk.test.mjs)

[2] [Shore generator](../beaches.js) and [pool checks](../beaches.test.mjs)

# 95 · Can street residents turn without colliding and walk the hillside in small steps?

Runneth Over · 2026-12-28 · Baseline 8803cae

*AI development record from Paul's Firehouse and road requests, route comparisons and local Chrome walkthrough.*

**Abstract—** In a two-minute simulation, 53 Firehouse pairs came within one coat width. Separate lanes and bounded turnarounds eliminated those encounters across five loops. Grading the paving reduced the largest sampled step from 1.965 to 0.25 units.

**Index Terms—** pedestrian spacing, foot contact, street grade

## I. Objective

Keep the 160 residents moving without crossing one another. Preserve entrance clearance and keep sampled steps within a quarter unit.

## II. Equipment and materials

| Item | Role |
|---|---|
| Node, Three.js | Independent route comparisons and surface samples |
| Chrome, Playwright, Vite | Local release at 1440 × 900 |

## III. Procedure

### A. Baseline

1. Verify 8803cae on GitHub. For each district compare all 32 residents at 30 Hz for 120 seconds, counting distinct pairs closer than 0.66 horizontally. The closest Firehouse pair was 29 and 31, using zero-based local indices.
2. Sample each ring at 2,048 intervals on its center and both walking lanes. Count absolute height changes above 0.251 units using the sole support function.

### B. Change

3. Offset the two lanes by ±0.43 and reserve 0.14 radians between neighboring turns. Fit smaller arcs where needed for foot contact. Compare independent positions on each arc and subtract a displacement allowance for unsampled positions [1].
4. Interpolate stair levels between residential thresholds. The first grade ran beneath the Firehouse well and left an abrupt step at the Museum. Fit a landing to the well and keep two residential treads at the street level. Check the final step against the walking surface above the cut ground [2].

### C. Verify

5. Run `for f in pedestrian-spacing street-grade street-walk paths streets terrain village walks residents freight drainage stable riding lake; do node "$f.test.mjs" || exit 1; done` and `make pages`.
6. Serve /pages/ locally. Inspect East city → Firehouse. Return to Island and choose South cape → South stable → Stable. Pet, groom, wait for Fern, fit bridle and saddle, mount, choose Willow trail, canter and halt.

## IV. Results

**TABLE I. Two-minute pair counts and sampled steps**

| District | Overlapping pairs before | After | Abrupt rises or drops before | Largest final step |
|---|---:|---:|---:|---:|
| Firehouse | 53 | 0 | 57 | 0.25 |
| Courthouse | 55 | 0 | 34 | 0.25 |
| Library | 72 | 0 | 38 | 0.15625 |
| Museum | 66 | 0 | 35 | 0.25 |
| Police station | 65 | 0 | 35 | 0.25 |

For all 12,720 pairs, the smallest conservative center separation was 0.7533 units against a 0.66 coat width. The largest sampled shoe radius from body center was 0.3245. All 86 entrance joins passed. The ride reached Willow trail at a canter and halted without page errors.

![Firehouse with separated walkers before regrading](95-firehouse.png)

*Fig. 1. Intermediate spacing pass.*

![Firehouse with new steps around both sides of the well](95-streets.png)

*Fig. 2. Graded loop in the local release.*

## V. Discussion and limitations

The spacing bound uses the present street formula and coat dimensions. Shoes and step heights were sampled. Some residents have shorter walks to keep the turning areas separate. This work covers neighborhood loops. The mountain cart road still needs a separate crossing review. A checklist count of 104 completed and 27 open does not estimate remaining effort.

## VI. Conclusion and next experiment

Keep the graded pedestrian routes. Locate the first shared mountain crossing and measure the gap between the cart supports and the walking route before installation.

## References

[1] [Lane selection](../street-walk.js) and [spacing comparison](../pedestrian-spacing.test.mjs)

[2] [Street grading](../street-grade.js) and [step survey](../street-grade.test.mjs)

# 96 · Can a player undo a terrain edit after reload and recover it after Reset?

Runneth Over · 2026-12-28 · Baseline 188294f
*Development record written by AI from source, test output and Chrome capture. Paul chose island persistence as the priority.*

**Abstract—** One checkpoint preserved a brush stroke, food and stable progress. Reload retained Undo. Reset cleared the basket, then manual restore recovered the pear, Undo and Mount. The trial covered one browser profile.

**Index Terms—** island persistence, terrain replay, checkpoint, browser storage

## I. Objective

Let a player return after closing the game and keep a separate fallback while experimenting. Check that undo history still works and Reset leaves the fallback available.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64 | Build and model checks | Node v26.15.1 |
| Chrome with playwright-core | UI run | Fresh profile, 1280 × 800 |
| Island | Fixture | Two picks, one shared pear, Fern saddled, one brush stroke |

## III. Procedure

### A. Establish the baseline

1. In the repository root, inspect the prior reload behavior with `git show 188294f:README.md | grep reload` (reconstruction). The previous instructions said reload discarded edits and familiarity.

### B. Change one condition

2. Add separate versioned autosave and manual slots [1]. Reapply strokes through the sculpt tool so each operation rebuilds its undo data. Run `node island-save.test.mjs` to compare heights before and after replay [2].
3. Serve the root with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `node island-save.browser.mjs` [3]. Save the fixture, reload, undo, reset, confirm restore and revisit the stable. The first capture exposed plural labels for single items. Correct the labels.

### C. Verify

4. Run `make pages`, then `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/96-checkpoint.png node island-save.browser.mjs` in a fresh profile. Compare stock and available actions with the development run.

## IV. Results

**TABLE I. Recovery by operation**

| Condition | Observation | Evidence |
|---|---|---|
| Three model strokes | Replay matched edited heights exactly. Undo recovered original heights. | [2] |
| Malformed input, unsupported version or failed write | Stored bytes unchanged | [2] |
| Reload in both builds | 1 pear, 2 fish, 1 meal. One Undo exhausted the history. | [3] |
| Reset then restore | Pear count went from 0 to 1. Undo and Mount available. No page errors. | [3] |

![Save island panel showing one edit, one meal and Fern at 3/3](96-checkpoint.png)

*Fig. 1. Release build checkpoint before reload. The panel shows the saved counts and explains what survives Reset.*

## V. Discussion and limitations

Reset updated the automatic slot independently. Browser storage is specific to the site and profile. Clearing it removes both copies. Restore returns to the overview and ends active rides and trials. The fixture did not exercise concurrent tabs or every simulation subsystem.

## VI. Conclusion and next experiment

Both recovery paths passed this fixture. The P2 follow-up in the [backlog](../BACKLOG.md) is to modify one island from two tabs and confirm that the stale tab pauses saving until the player resolves the conflict. The next P1 task is to locate the first cart support crossing a mountain walking route.

## References

[1] [Storage and controls](../island-save.js)
[2] [Model checks](../island-save.test.mjs)
[3] [Browser scenario](../island-save.browser.mjs)

# 97 · Can walkers and loaded carts clear the mountain crossing?

Runneth Over · 2026-12-28 · Baseline f3446b5

*Development record written by AI from geometry probes and Chrome capture. Paul selected mountain crossings and clearance.*

**Abstract—** Eight proposed posts intersect the original climb. The trial deck route avoids them. Moving the irrigation crossing 2.5 units east and delaying its descent cleared 18 loaded sweeps and both walking profiles. Shared traffic remains untested in this scene.

**Index Terms—** switchback, flume, clearance, freight

## I. Objective

Keep the rice terraces connected visually while leaving room for the loaded cart, driver and a 2.2-unit walker. Locate the first support conflict before altering the mountain.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node v26.15.1, macOS arm64 | Geometry checks | Three bays at each end, both directions |
| Chrome, playwright-core | Release view | 1280 × 800, fresh profile |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node crossing.test.mjs` [1]. Sample routes every 0.025 units with a 0.4-radius walker against 0.15-wide square posts. The first post encountered uphill was index 8 at x −42.33, z −12.71.
2. Reconstruct the original nine flume sections from x −56 and a 0.16 fall per section. Sweep the first loaded run against rails and water. The driver and cargo both intersected the channel.

### B. Change one condition

3. Keep the trial deck and terrain fixed. Move the channel to x −53.5 and step the water down beyond the south shoulder [2]. Use the same boxes for drawing and testing.
4. The first revision cleared carts but left 2.175 units of padded walking room. Raise the span 0.12 and repeat with the obstacle bottoms extended down 0.05.

### C. Verify

5. Repeat step 1. Run `make pages` and serve the repository with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/97-flume.png node crossing.browser.mjs` [3]. Open the crossing and restore the hillside.

## IV. Results

**TABLE I. Sampled clearances in world units and collision counts**

| Condition | Observation | Evidence |
|---|---|---|
| Original climb with proposed posts | 8 intersecting posts | [1] |
| Trial deck climb | Minimum lateral margin 0.829 for vertically relevant posts | [1] |
| Original flume, first run | 37 cargo and 34 driver sample hits | [1] |
| Revised flume | 18 of 18 runs clear, zero off-deck wheel samples | [1] |
| Padded headroom | Original walk 2.900, deck walk 2.295 | [1] |
| Release view | Returned to Caldera, channel cover 5.10, no page errors | [3] |

![Stepped timber flume spanning the trial deck beside the rice fields](97-flume.png)

*Fig. 1. Water crosses above the switchback before dropping toward the lower terrace.*

## V. Discussion and limitations

The eight conflicts arise when superimposing two layouts. Keep the existing trial walk on the deck whenever the supports are visible. No terrain excavation was needed. The checks use sampled geometry. They do not establish safe simultaneous movement, structural strength or simulated water discharge.

## VI. Conclusion and next experiment

The revised span passes the focused checks. For the next P1 [backlog](../BACKLOG.md) experiment, hold a loaded cart at High pass and log the minimum separation as a walker approaches the refuge. Require zero overlaps before releasing traffic.

## References

[1] [Clearance comparison](../crossing.test.mjs)

[2] [Shared flume geometry](../rice-flume.js)

[3] [Browser check](../crossing.browser.mjs)

# 98 · Can a loaded wagon follow a walker safely, and can townspeople show delivery progress?

Runneth Over · 2026-12-28 · Baseline 9f87262

*Development record written by AI from simulation output and Chrome captures. Paul requested shared crossings, skill growth, emojis and hats.*

**Abstract—** A fast walker returned from the refuge into the wagon’s path in the initial model. Reserving future visits increased the minimum measured center gap to 3.27 units across four runs. Accepted farm deliveries also produce crop-specific uniforms and short celebrations. The guided crossing runs uphill only.

**Index Terms—** pedestrian priority, refuge, freight, delivery skills

## I. Objective

Park one cart at the Rim while its pedestrian guide continues to Quartz. Require a center gap above 2.6 units, a safe refuge stop and both arrivals. Give residents visible crop specialties and award progress only for accepted deliveries.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| macOS arm64, Node v26.15.1 | Model checks | First uphill run, two walking speeds |
| Chrome and playwright-core | Interaction | Fresh 1280 × 800 page |
| Farm fleet | Rank control | Three crops, blocked and accepting depot |

## III. Procedure

### A. Establish the baseline

1. From the repository root run `node shared-crossing.test.mjs` [1]. The early distance-only implementation admitted a 0.132-unit gap at hurry speed. The current test reproduces the corrected trial. To reconstruct the early control, omit the future-visit condition in the cart step.

### B. Change one condition

2. Reserve each wagon station until the walker has left every nearby section of the hike [2]. Hold for the first four walking units and on pause. Compare normal and hurry speeds at 1/60 and 0.083 seconds per frame with 30 paused frames at the refuge.
3. For town, derive crew rank from the saved accepted-delivery counter. Run `node delivery-skills.test.mjs`, `node freight.test.mjs` and `node island-save.test.mjs`. Block the depot before allowing six handoffs per crop [3].

### C. Verify

4. Run `make pages`. With `node_modules/.bin/vite --host 127.0.0.1 --port 4173` serving the repository, run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=1 node shared-crossing.browser.mjs` [4]. Assign Ira, inspect the crew, start Walk with cart, hurry, pause, resume and restore the hillside.

## IV. Results

**TABLE I. Observed gap and delivery milestones**

| Condition | Result | Evidence |
|---|---|---|
| Walk, 1/60 and 0.083 s | Minimum gaps 3.311 and 3.295 units | [1] |
| Hurry, same steps | Minimum gaps 3.295 and 3.275 units. All four runs parked and reached Quartz. | [1] |
| Depot blocked | Zero ranks earned across three crops | [3] |
| 1, 3 and 6 accepted | Hat, band and pin. 5, 10 and 15 residents per crop qualify. | [3] |
| Release UI | Ira reached Apprentice. Wagon waited at 4.6 units. No page errors. | [4] |

![Cart waiting behind the guide on a switchback](98-crossing.png)

*Fig. 1. Pause holds the loaded wagon short of the guide.*

![Wheat hat and crop badge by the firehouse](98-crew.png)

*Fig. 2. First accepted wheat delivery unlocks a gold hat and a temporary wheat badge.*

## V. Discussion and limitations

The guided route reserves future crossings for one walker. It does not handle reversals or opposing traffic. The cart is a trial vehicle and does not add pantry stock. The browser check covered the early bend. Full arrivals were verified in simulation. Residents have assigned specialties and share their crew’s progress. Skills are cosmetic and derive from delivery totals, so checkpoint compatibility needs no additional fields.

## VI. Conclusion and next experiment

The guided uphill trip and town milestones passed focused checks. The next P1 [experiment](../BACKLOG.md) should release a downhill cart only after an uphill walker reaches the refuge. Check both arrivals and the same gap threshold.

## References

[1] [Crossing simulation](../shared-crossing.test.mjs)

[2] [Reservation logic](../shared-crossing.js)

[3] [Crew checks](../delivery-skills.test.mjs)

[4] [Browser scenario](../shared-crossing.browser.mjs)

# 99 · Can the island support an opposing wagon, individual skills and a mounted supply run to a longer coast?

Runneth Over · 2026-12-28 · Baseline 6c58f0f

*Development record written by AI from model checks and Chrome captures. Paul requested two-way mountain travel, individual specialties, a trainer and a wooded southern ranch.*

**Abstract—** A downhill cart passed an uphill walker at a minimum sampled center gap of 3.50 units. Individual records for 160 residents preserved earlier XP through reassignment. An additional 28 rows carry a stream, pine ridge and ranch. Fern stopped for saddlebags and completed a 95.51-unit guided ride to a beach hut. Freight remains a single-wagon trial and the spring has a fixed water profile.

**Index Terms—** mountain dispatch, crop skills, stable training, coastal terrain, riding

## I. Objective

Keep the walker safe during an opposing pass. Preserve residents’ earlier work when a favorite changes. Extend the island about ten percent south without shifting existing routes, then ride from South stable to the new shore and complete a useful task.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node v26.15.1, macOS arm64 | Geometry and state | Fixed north origin, original 352 × 272 survey |
| Playwright Core, Chrome | Playable UI | 1280 × 800 fresh browser profile |
| Mountain and ranch routes | Controls | Both walking speeds, two frame intervals, walk and canter in both riding directions |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect `git show 6c58f0f:shared-crossing.js` and `git show 6c58f0f:delivery-skills.js`. The prior guided wagon followed the walker. Hats depended on crew totals. The map ended at z = 135.

### B. Change one condition at a time

2. Hold the downhill wagon until the walker reaches the turnout. Disable Resume until the wagon parks at High pass. Run `node shared-crossing.test.mjs` to compare the existing uphill route with the new opposing run [1].
3. Give each resident an assignment, favorite and three XP totals. Carry prior crew ranks into older saves. Test a handoff, reassignment and favorite change on the same helper [2].
4. Keep 136 rows north of the origin. Add 28 rows to the south and generate a bridle trail, wooded ridge, spring, sand and wet shoreline [3]. The first ridge rose 8.75 units between z = 133 and 134 at x = 25. Taper the ridge over seven rows and compare the seam again.
5. Add Nell, a stall and a supply lesson. Follow the new path, stop at the ranch, load the bags and unload at the beach hut. An accepted handoff adds one pantry meal. Save the lesson stage separately from the active ride.

### C. Verify

6. Run `for f in south shared-crossing terrain beaches walks riding stable lake island-save delivery-skills crossing; do node "$f.test.mjs" || exit 1; done`. The southern test samples planted hooves, checks downhill water heights, migrates an older record and round-trips a new checkpoint [2].
7. Run `make pages` and serve with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=1 node south.browser.mjs` in a separate shell [4]. Check the trainer, stall, delivery, reassignment, reload and refuge controls. Afterward inspect **Watershed** at 1280 × 800. The initial framing cropped the northern peaks, prompting a wider overview.

## IV. Results

**TABLE I. Measurements and observations**

| Condition | Result | Evidence |
|---|---|---|
| Four opposing runs | 3.500–3.501 minimum center gap. Cart parked and walker reached Quartz in all four. | [1] |
| Four following controls | Minimum gap 3.275 or more, rounded to three decimals | [1] |
| Personal progress | 160 distinct names. Ada kept 2 wheat XP after selecting beans and reloading. | [2], [4] |
| Map | 352 × 300 cells, 10.29% longer. Largest rise across the join for x = −48 to 47 was 0.75. | [2], [3] |
| Riding | 95.51 units. All sampled planted hoof positions on level ground. All 11 existing tide pools retained. | [2], [5] |
| Release playthrough | Hay offered, ranch stop reached, supplies delivered, new preference saved, opposing cart passed. No page errors. | [4] |

![Loaded cart passing the walker in the pink mountain refuge](99-pass.png)

*Fig. 1. The downhill wagon has the road while the guide waits.*

![Ada Brook’s skill record after changing from wheat to beans](99-skills.png)

*Fig. 2. Changing favorites preserves earlier crop XP.*

![Trainer Nell beside Fern in the ring](99-trainer.png)

*Fig. 3. Nell introduces the horse before the first handling action.*

![Fern resting with hay and water under the stable roof](99-stall.png)

*Fig. 4. The stall provides a separate hay interaction.*

![Pine ranch and its fenced paddock between pine stands](99-ranch.png)

*Fig. 5. The trail runs beside the barn and paddock.*

![Ridge stream widening across the beach](99-beach.png)

*Fig. 6. The spring mouth opens onto layered sand and shallow water.*

![Mounted rider at the beach hut after unloading](99-delivery.png)

*Fig. 7. Completed supply lesson at the end of Pine trail.*

![Watershed view from the northern peaks to the new southern beach](99-overview.png)

*Fig. 8. The revised overview includes the full ridge and southern beach at 1280 × 800.*

## V. Discussion and limitations

The passing rule protects one wagon and a designated walker. It does not dispatch simultaneous opposing wagons. Crossing checks use center distances at sampled intervals. The browser shortcut approaches the refuge directly. The route simulations cover the full hike.

One helper per participating district receives XP for an accepted farm handoff. Assignments change who receives credit, not the physical destination of depot carts. Earlier saves can reconstruct crew ranks but lack personal delivery histories. The shore lesson is a one-time task. The spring descends to the sea independently of the rain budget.

## VI. Conclusion and next experiment

The opposing pass, personal skills and mounted delivery passed their focused checks. Next, queue an uphill wagon at High pass during a downhill run. Require clear bays, no simultaneous entry and both arrivals before expanding dispatch [6].

## References

[1] [Mountain traffic checks](../shared-crossing.test.mjs)

[2] [Southern ride, helper and migration checks](../south.test.mjs)

[3] [Terrain generator](../south.js)

[4] [Browser scenario](../south.browser.mjs)

[5] [Beach checks](../beaches.test.mjs)

[6] [Priorities](../BACKLOG.md)

# 100 · Can two wagons pass safely while Fern earns skills on repeat deliveries?

Runneth Over · 2026-12-28 · Baseline c7f4358

*Development record written by AI from route samples, save fixtures and Chrome playthroughs. Paul requested simultaneous mountain traffic and repeatable jobs for Fern.*

**Abstract—** A passing lane allowed loaded wagons to travel in opposite directions at the same time. The smallest sampled separation was 3.50 units. Seven simulated supply and mail cycles credited both skills once per successful handoff. Blocked and repeated handoffs gave no extra XP. The trial covers a designated pair of bays.

**Index Terms—** cart dispatch, passing lane, refuge, ranch jobs, skill progression

## I. Objective

Send two loaded wagons through a shared mountain road, keep the walker at the refuge during the pass and release the walker after both arrivals. Give Fern a reason to ride home and retain progress across saves.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node v26.15.1, macOS arm64 | Simulation | First uphill route and its reverse, 1/60 and 0.083 s steps |
| Chrome, playwright-core | Controls and screenshots | Fresh profiles at 1280 × 800 |
| Pine trail | Job fixture | Empty bags, ranch pickup, beach hut and stable |

## III. Procedure

### A. Establish the baseline

1. In the repository root inspect `git show c7f4358:shared-crossing.js`. One wagon could follow or oppose the walker. The original shore lesson ended with one meal and a badge.

### B. Change one condition at a time

2. Widen the south edge of the upper deck above the rice bench. Ease out to a 3.5-unit offset over nine units, hold parallel for three units and ease back. Synchronize both approaches at the midpoint. Keep the pedestrian gate closed until both wagons park [1].
3. Run `node shared-crossing.test.mjs`. Check wheel contacts, terrain, cart separation, pedestrian clearance, pause and arrival. In Chrome, choose **Two-way carts → Refuge approach** and pause the pair at the pass [2].
4. Add a mail pickup at the hut and a handoff to Nell. Run `node ranch-jobs.test.mjs`. The first validator rejected an in-progress second supply job because it expected zero prior XP. Preserve earlier XP during loading and repeat the checkpoint test [3].

### C. Verify

5. Run `for f in ranch-jobs island-save south shared-crossing crossing stable riding mountain-staging; do node "$f.test.mjs" || exit 1; done`. Serve the repository with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=1 CARTS_ONLY=1 node paired-jobs.browser.mjs` for the development trial.
6. Run `make pages` followed by `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=1 JOBS_ONLY=1 node paired-jobs.browser.mjs` for the release ride [4].

## IV. Results

**TABLE I. Paired runs and skill checks**

| Condition | Observation | Evidence |
|---|---|---|
| 1/60 s and 0.083 s | Minimum cart gaps 3.501 and 3.500. Walker gaps 2.836 and 2.837. Both wagons parked and the walker reached Quartz. | [2] |
| Downhill lane | Zero off-deck samples and terrain hits. Minimum radius 3.672. Maximum wheel crossfall 0.130. | [2] |
| Seven model round trips | 7 meals, 7 Packing XP and 7 Homing XP. Second-load and mail checkpoints preserved progress. | [3] |
| Previous shore lesson | Existing badge credited 1 Packing XP | [3] |

![Loaded carts traveling in opposite directions on the widened bend](100-pass.png)

*Fig. 1. Pausing both wagons on approach held their separation at 5.9 units. The minimum came later in the pass.*

![Fern at South stable with one star in Packing and Homing](100-jobs.png)

*Fig. 2. After the first return, Fern has 1 XP in each skill. Reload retained both. The next delivery reached 2 Packing XP.*

## V. Discussion and limitations

An added endpoint check measured 26.83 and 26.89 simulated seconds of concurrent movement and confirmed that both carts reached the other’s starting bay. These sampled distances apply to the selected pair. The synchronized trial does not handle arbitrary departures, structural loading or live inventory orders.

The first Chrome job script timed out after skipping Pine ranch. Correcting the menu path let the release playthrough complete. Each matching star adds 4% speed while carrying that cargo. The three thresholds are 1, 3 and 6 successful handoffs. Loaded rides resume at the pickup point after reload. Returning mail earns Homing XP independently of the pantry.

## VI. Conclusion and next experiment

Both simultaneous travel and repeatable progress passed the focused checks. The next proposed [backlog experiment](../BACKLOG.md) is a paired foundry order. Count each handoff exactly once after a pause, arrival or early exit.

## References

[1] [Paired travel and passing lane](../two-way.js)

[2] [Crossing and wheel checks](../shared-crossing.test.mjs)

[3] [Ranch handoff and checkpoint checks](../ranch-jobs.test.mjs)

[4] [Chrome playthrough](../paired-jobs.browser.mjs)

# 101 · Can a paired mountain trip settle a foundry order exactly once?

Runneth Over · 2026-12-28 · Baseline 60fb496

*Development record written by AI from source, simulation logs and Chrome. Paul requested live foundry orders and return cargo.*

**Abstract—** Two loaded wagons exchange one electrum for one tin. Three model orders survived a restore between wagon arrivals and supplied all three sluice repairs. A browser order survived an early hold and reload, then supplied a bronze casting. The exchange supports one active order.

**Index Terms—** foundry, mountain freight, inventory, save recovery

## I. Objective

Use the established electrum trade to fund real mountain shipments. Require one stock deduction at dispatch and one tin credit at the Rim. Repeated arrival reports, pauses and reloads must preserve inventory.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node v26.15.1, macOS arm64 | Route and inventory checks | 0.083 s steps, first paired bays |
| Chrome with playwright-core | UI verification | Fresh 1280 × 800 profile |
| Foundry | Stock control | Six copper, four iron and three electrum lots in the ground |

## III. Procedure

### A. Establish the baseline

1. From the repository root inspect `git show 60fb496:geology.js` and `git show 60fb496:two-way.js`. The manual trade exchanged one lot per shipment. The paired trial moved carts independently of inventory.

### B. Change one condition

2. Reserve electrum on dispatch. Track elapsed route time, each arrival and completed pairs [1]. Render silver tin and gold electrum as separate loads. Remove each load at its destination.
3. Run `node foundry-orders.test.mjs` [2]. Start from an older save, attempt an empty order, mine electrum and dispatch. Attempt duplicate dispatch and manual trade. Replay each arrival twice. Save after the first arrival, restore and finish. Mine the matching copper and iron, cast, smelt and repair. Repeat until the vein is exhausted.

### C. Verify

4. Serve the root with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=1 node foundry-orders.browser.mjs`. Hold the first order, reload, resume and pause the passing carts. Finish the exchange and cast bronze. Reload again and check inventory and order count [3].
5. Run `for f in shared-crossing island-save terrain walks; do node "$f.test.mjs" || exit 1; done` and `make pages`.

## IV. Results

**TABLE I. Inventory observations and simulated arrival times**

| Condition | Observation | Evidence |
|---|---|---|
| Dispatch and hold | Electrum 0, tin 0. Reserved ore unavailable for another trade. | [2], [3] |
| First and second arrivals | 26.892 s and 35.312 s. Restoring between them reproduced the same wagon positions. | [2] |
| Three paired orders | Three repairs. No additional dispatch with empty stock. | [2] |
| Browser after second reload | 1 order complete, 1 bronze, 0 tin and 0 electrum | [3] |

![Silver tin and gold electrum on opposite wagons at the upper passing lane](101-freight.png)

*Fig. 1. Order 1 paused on the passing lane. Both loads are still in transit.*

## V. Discussion and limitations

The High pass merchant supplies tin against the reserved electrum. The merchant has no separate inventory model. A shipment runs only while its view is active. Holding the shipment keeps its progress, and practice runs leave stock untouched. The browser checked one order, while the repeated repairs and restores between arrivals ran in the model.

## VI. Conclusion and next experiment

The paired route now feeds bronze casting without duplicate credits. The next proposed [backlog item](../BACKLOG.md) is to display Nell’s job rewards and remaining pantry capacity before a ride. Check the full-pantry case first.

## References

[1] [Order ledger](../foundry-orders.js)

[2] [Inventory and route checks](../foundry-orders.test.mjs)

[3] [Browser handoff scenario](../foundry-orders.browser.mjs)

# 103 · Can Fern take a job when the pantry is full?

Runneth Over · 2026-12-29 · Baseline 4026db1

*Development record written by AI from model checks and Chrome. Paul requested delivery choices, rewards, Fern’s skills and available pantry space.*

**Abstract—** Nell’s board shows both deliveries, current skills and remaining pantry space. With 12 meals stored, Fern set aside supplies and earned one Homing XP by delivering mail. The pantry remained full. A separate model check verified that mail can be the first job.

**Index Terms—** ranch jobs, pantry capacity, skill progress, delivery selection

## I. Objective

Let the rider compare rewards before departure. Keep the mail route usable independently of pantry capacity and avoid granting XP for undelivered supplies.

## II. Equipment and materials

| Item | Role | Configuration |
|---|---|---|
| Node and Vite | Model checks and build | Repository root |
| Chrome and playwright-core | Interaction | Fresh profile, 1280 × 800 and 375 × 680 |
| Disposable save | Full pantry control | 12 meals, supplies loaded, 3 Packing XP and 1 Homing XP |

## III. Procedure

### A. Establish the baseline

1. Inspect `git show 4026db1:ranch-jobs.js`. Picking up mail required a completed supply lesson. A full pantry could block that first handoff.

### B. Change one condition

2. Separate the mail pickup from the lesson prerequisite. Use the same saved XP, cargo and meal values in the job board and ride controls [1]. Disable supplies when the pantry fills. Allow the rider to set aside the load without taking a reward.
3. Run `node ranch-board.test.mjs` for all 13 pantry counts. In the first Chrome run an immediate assertion fired during the mounting animation. Wait for the enabled ride button before starting the trail.

### C. Verify

4. Serve with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=1 node ranch-board.browser.mjs`. Start a supply ride, return to the ring, then load the full-pantry fixture. Set aside supplies, switch to a narrow viewport, ride to the beach and deliver mail to Nell [2].
5. Run `for f in ranch-board ranch-jobs stable riding island-save; do node "$f.test.mjs" || exit 1; done`. Update Nell’s mail-first hint and run `make pages`.

## IV. Results

**TABLE I. Job availability and progress**

| Condition | Observation | Evidence |
|---|---|---|
| Empty pantry | 12 spaces free. Supply ride started after mounting. | [2] |
| Full pantry | Supplies disabled. Mail available after setting the load aside. | [2] |
| Returned letters | Homing increased from 1 to 2 XP. Zero free spaces before and after. | [2] |
| Narrow view | No horizontal dialog overflow at 375 px | [2] |
| First job is mail | Valid handoff with zero Packing XP | [3] |

![Nell’s job board with a full pantry, supply and mail rewards and Fern’s skills](103-board.png)

*Fig. 1. Shore mail remains available while the supply button reports a full pantry.*

## V. Discussion and limitations

The board reports current capacity. It does not reserve a slot against other deliveries. The full-pantry fixture models a load blocked after departure. It does not measure a concurrent arrival by another driver.

## VI. Conclusion and next experiment

Mail provides a full-pantry alternative. The next proposed [backlog item](../BACKLOG.md) is to show ore and shipments in village totals and compare them with foundry stock during each handoff.

## References

[1] [Job board](../ranch-board.js)

[2] [Chrome scenario](../ranch-board.browser.mjs)

[3] [Model checks](../ranch-board.test.mjs)

# 104 · Where is each lot of ore while the carts travel?

Runneth Over · 2026-12-30 · Baseline 76ed9e5

*AI development record from local checks. Paul requested village stock and shipment tracking.*

**Abstract—** Village totals now distinguishes reserves, stored ore, pack contents and cargo. After a reload, the first wagon delivered tin while the second still carried electrum. Both ended empty.

**Index Terms—** inventory, cart loads, delivery receipts

## I. Objective

Can a player account for the mined lot before dispatch, between arrivals and after delivery?

## II. Equipment and materials

| Equipment | Purpose | Setting |
|---|---|---|
| Node and Vite | Models and release | Local Pages build |
| Chrome via playwright-core | Save and resume | 1280 × 800 and 360 × 640 |

## III. Procedure

### A. Establish the baseline

1. Inspect the village summary at 76ed9e5. Household rows omitted the mine ledger and individual wagon receipts.

### B. Change one condition

2. Read existing stocks, loads and receipts in one panel [1]. Use each cart’s route distance for progress. Keep the underlying trade rules.

### C. Verify

3. Run `for f in inventory inspection freight foundry-orders shared-crossing; do node "$f.test.mjs" || exit 1; done` [2].
4. Run `make pages` and serve with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=1 node inventory.browser.mjs` [3]. Scope clicks to controls to distinguish Old town from its map marker. Hold, reload, resume and pause between receipts.

## IV. Results

**TABLE I. Observed inventory**

| Check | Observation |
|---|---|
| Before and after mining | 13 then 12 underground lots |
| First arrival | Tin 1 at Rim, electrum 1 on cart |
| Second arrival | Both empty, tin still 1 |
| Farm model | Paused and blocked carts retained the crate until acceptance |
| Narrow viewport | No horizontal panel overflow |

![Inventory after the first delivery](104-inventory.png)

*Fig. 1.* Tin has reached the Rim. The other wagon is 70% of the way to High pass.

## V. Discussion and limitations

Independent receipts prevent the display from clearing both loads at the first arrival. Progress is visible during active freight. Leaving the route holds the order. Farm backpressure was checked in the model only.

## VI. Conclusion and next experiment

The player can trace a trade through reload and both arrivals. Next, measure southern spring runoff at the river mouth in dry weather.

## References

[1] [Inventory view](../inventory.js)

[2] [Model checks](../inventory.test.mjs)

[3] [Browser scenario](../inventory.browser.mjs)

# 105 · Does the southern spring sustain flow between storms?

Runneth Over · 2026-12-30 · Baseline 60bb9fd

*Development record written by AI from model traces and Chrome. Paul requested seasonal runoff and more natural dry-season flow.*

**Abstract—** Farm overflow now feeds a spring and then the delta. In a one-minute trial, flow at the mouth peaked 12.6 seconds after the second storm and declined to 0.119 units/s before the next rain. The rates represent the spring contribution only.

**Index Terms—** seasonal runoff, groundwater, delta, irrigation

## I. Objective

Keep the cistern available to beans and account for excess water through the last dry tick. Check that the downstream peak follows recharge.

## II. Equipment and materials

| Equipment | Use | Setting |
|---|---|---|
| Node | Water balance | 60 Hz, six-unit tank, no withdrawals |
| Chrome and playwright-core | Controls and display | Local Pages build, 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Inspect the fixed disks in game.js and shared current animation in mountain-view.js at 60bb9fd. Farm overflow accumulated without a downstream outlet.

### B. Change one condition

2. Send new overflow through two stores with 28 and 7 game-second drainage times [1]. Vary the creek width and current speed with flow. Preserve previous saves by counting historical overflow as already discharged.

### C. Verify

3. Run `for f in spring drainage season island-save; do node "$f.test.mjs" || exit 1; done`. Track 3,600 ticks with storms at 0 and 15 seconds [2]. Check manual recharge, pause, linked storage and old and new saves.
4. Run `make pages`, serve via `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=1 node spring.browser.mjs`. Visit the spring, start the season, switch to the mouth, pause and resume [3].

## IV. Results

**TABLE I. First cycle, spring contribution in game units/s**

| Elapsed seconds | Spring | Mouth |
|---|---:|---:|
| 15.02 | 0.449 | 0.023 |
| 30 | 0.263 | 0.283 |
| 60 | 0.090 | 0.119 |

The mouth peaked at 0.286 on tick 1,655. Groundwater, channel storage and cumulative discharge matched overflow within 0.000000001 unit at each tick. The tank held six units and overflow totaled 13. Chrome confirmed pause and resume.

![Spring bridge and live dry-season readings](105-spring.png)

*Fig. 1.* Water passes under the bridge with 39 seconds until rain. The mouth still receives less than the source releases.

## V. Discussion and limitations

The delay comes from two simulated stores. The travel times are gameplay choices. The delta includes an independent mountain current. Its banks stay fixed while current marks slow and fade. The spring itself narrows. Historical saves lack timing for past overflow.

## VI. Conclusion and next experiment

The spring sustains declining discharge through the first dry interval without consuming stored irrigation water. Next check autosave conflicts across two tabs.

## References

[1] [Spring model](../spring.js)

[2] [Seasonal measurements](../spring.test.mjs)

[3] [Browser scenario](../spring.browser.mjs)

# 106 · Can two tabs overwrite the same island?

Runneth Over · 2026-12-30 · Baseline d2bf130

*AI development record from code inspection and local Chrome runs. Paul requested protection from conflicting tab saves.*

**Abstract—** Two game tabs queued saves from the same starting point. The first save survived. The second tab could save a checkpoint, load newer progress and resume saving. Chrome provided Web Locks for this test.

**Index Terms—** autosave, concurrency, recovery, Web Locks

## I. Objective

Keep a stale tab from silently replacing a newer island. Allow recovery and cancel outdated replacement confirmations.

## II. Equipment and materials

| Equipment | Use | Setting |
|---|---|---|
| Node and Vite | Storage tests and release build | Local Pages assets |
| Chrome via playwright-core | Two game tabs | One disposable context, 960 × 640 |

## III. Procedure

### A. Establish the baseline

1. Inspect d2bf130 in island-save.js. The revision check and write were separate operations. A post-write read could also adopt another tab’s revision. This identified a possible race by inspection.

### B. Change one condition

2. Serialize save operations under one origin lock [1]. Compare the actual serialized revision inside it. Listen for storage changes and bind recovery confirmations to the reviewed revision.

### C. Verify

3. Run `node island-save.test.mjs`, `make pages` and serve with `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Set `export GAME_URL=http://127.0.0.1:4173/pages/`. Run `node island-save.browser.mjs` [2].
4. Run `CAPTURE=1 node tab-save.browser.mjs` [3]. Hold the lock, queue two synthetic pagehide events and release it. Save a checkpoint from the stale tab. Start replacing the autosave, change the first tab again, then load the latest island. Reset the second tab and reload the first.
5. The first concurrent run stalled. A smaller viewport with progress logs completed. The cause of the stall was undetermined. The earlier process was stopped.

## IV. Results

**TABLE I. Shared browser profile**

| Action | Observed outcome |
|---|---|
| Queue one pear then zero | Autosave retained one pear |
| Checkpoint in stale tab | Serialized autosave unchanged |
| First tab saves two pears | Replacement confirmation cancelled |
| Load latest in second tab | Two pears visible |
| Second tab resets, first reloads | Zero pears, saving available |
| Original regression scenario | Terrain undo, reset, restore and saddle passed |

![Conflict warning in the older orchard tab](106-tabs.png)

*Fig. 1.* The stale orchard tab offers a checkpoint or the latest island before replacing progress.

## V. Discussion and limitations

A checkpoint keeps a separate copy. There is no automatic merge. Browsers without Web Locks retain the revision check but lack mutual exclusion. Synthetic lifecycle events exercise the queued handlers while the tab stays alive. Abrupt closure may interrupt a pending write.

## VI. Conclusion and next experiment

The queued writers preserved the newer revision and both recovery paths worked. Next compare the committed Pages assets against a clean build. Record any differing paths before release.

## References

[1] [Save controls](../island-save.js)

[2] [Checkpoint regression](../island-save.browser.mjs)

[3] [Two-tab scenario](../tab-save.browser.mjs)

# 107 · Do the published game files match a clean build?

Runneth Over · 2026-12-30 · Release f598713

*AI development record from GitHub Actions, local builds and Chrome. Paul requested a freshness check before deployment.*

**Abstract—** The four published files matched the committed release and an isolated rebuild. A modified copy failed verification. The revised workflow requires a read-only verification job before deployment. Its hosted run is pending.

**Index Terms—** GitHub Pages, reproducibility, WebAssembly, release verification

## I. Objective

Detect missing, extra or changed assets before upload. Preserve the release directory during verification.

## II. Equipment and materials

| Equipment | Purpose | Setting |
|---|---|---|
| macOS, Node 26.15.1, npm 11.21.3 | Isolated build | Vite 7.3.8, Rust 1.93.1 |
| GitHub Pages and Chrome | Live check | Disposable profile, 1200 × 750 |

## III. Procedure

### A. Establish the baseline

1. Push f598713. Run `gh run view 52805550989 --json status,conclusion,url` [1]. While deployment ran, the public HTML referenced index-rX42S6sg.js. Wait for success before comparing.
2. For each file listed in Table I, set `f` to its relative path and run `curl -fsSL "https://vonglurt.github.io/runnethover/$f" -o /tmp/pages107-file && cmp "pages/$f" /tmp/pages107-file`. Open the site in Chrome and wait for Old town.

### B. Change one condition

3. Add `make check-pages` [2]. Copy Git-listed inputs into a temporary folder, run the normal release recipe there and compare both trees with `diff -qr`. Require the verify job before deploy [3].

### C. Verify

4. Run `make check-pages`. In a disposable checkout with the checker, rename pages/.nojekyll to pages/extra and append one line to pages/index.html. Repeat the check. Inspect the workflow dependency with a YAML parser.

## IV. Results

**TABLE I. Published release after deployment**

| File | Live versus Git | Rebuild versus Git |
|---|---|---|
| index.html | Identical | Identical |
| assets/index-CXSsmbYq.js | Identical | Identical |
| care.wasm | Identical | Identical |
| .nojekyll | Identical | Identical |

The damaged copy returned a nonzero exit and reported all three differences. Chrome loaded the matching JavaScript bundle.

![Live game after the save protection release](107-pages.png)

*Fig. 1.* The published game rendered the island overview and navigation controls.

## V. Discussion and limitations

The existing deployment succeeded before the new prerequisite was added. The local check used fresh dependencies and outputs with cached downloads and compiler libraries. Linux runner parity remains unverified. Future releases can change the public files.

## VI. Conclusion and next experiment

The published release matched the local build. After the workflow is pushed, confirm verify succeeds before deploy starts. The next terrain experiment measures the east bank approach to Wind pass.

## References

[1] [Release run 52805550989](https://github.com/vonglurt/runnethover/actions/runs/52805550989)

[2] [Release checker](../tools/check-pages.mjs)

[3] [Pages workflow](../.github/workflows/pages.yml)

# 108 · Can pedestrians leave Pond bend without a steep step?

Runneth Over · 2026-12-30 · Baseline eef9dd5

*AI development record from route sampling and Chrome. Paul requested a gentler eastern riverbank approaching Wind pass.*

**Abstract—** A curved gravel slope replaces the abrupt climb off the bridge. Peak rise per unit of horizontal travel fell from 1.00 to 0.342. The river mask stayed unchanged and the summit remained at 4.5. Chrome completed both directions.

**Index Terms—** voxel terrain, footpath, grade, pedestrian clearance

## I. Objective

Remove the abrupt rise at the east landing without burying the footpath edges or shifting the channel, bridge or summit.

## II. Equipment and materials

| Equipment | Method | Setting |
|---|---|---|
| Node | Route survey | 0.01 horizontal spacing from x=21 |
| Chrome via playwright-core | Trail walk | 1200 × 750, local Pages build |

## III. Procedure

### A. Establish the baseline

1. At eef9dd5, sample the koi-to-divide route using the survey at the end of [1]. Compare the center with deck or terrain height. Probe terrain at lateral offsets ±0.58. Save copies of the heights and reserve arrays. Confirm hosted verification succeeded before deployment [2].

### B. Change one condition

2. Grade the hillside around the saddle [3]. Ease the first and last unit of the climb, blend the shoulder and protect the bed from sculpting. Pitch the gravel strips along the walking surface with fill below [4].
3. The first interpolated endpoint was 4.499948. Evaluate the grade directly on the approach so the endpoint meets the 4.5 landing exactly.

### C. Verify

4. Run `for f in walks terrain drainage village; do node "$f.test.mjs" || exit 1; done`. Compare the terrain arrays to baseline. Extend the edge checks to ±0.60 and include quarter-width samples.
5. Run `make pages`, serve via `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=1 node wind-pass.browser.mjs` [5]. Check the icon, pause on the approach and return from Wind pass. Run `make check-pages` with the icon tracked.

## IV. Results

**TABLE I. East approach measurements**

| Measure | Before | After |
|---|---:|---:|
| Maximum rise per horizontal unit | 1.000 | 0.342 |
| Largest ground step beneath path | 0.75 | 0.50 |
| Highest sampled terrain above walking line at path edges | 0.480 | <0.007 |
| Summit elevation | 4.50 | 4.50 |

The terrain changed in 190 cells. The reserve array was byte-identical. All 38 directed walks passed. Chrome completed the uphill and downhill legs and loaded the new icon. The release matched the clean rebuild.

![Walker above the eastern bridge landing](108-wind-pass.png)

*Fig. 1.* The gravel climb begins beside the timber span. The walker is paused with 11 units remaining.

## V. Discussion and limitations

The before and after edge probes used slightly different widths. The final model test samples the full 1.2-unit tread. The screenshot and browser round trip preceded the endpoint precision fix. The final route and release checks include that fix. This trial covers the marked trail, leaving exposed voxel steps off the path.

## VI. Conclusion and next experiment

The approach now gains height continuously from the level landing. Next move the Mill gap sign and verify that both directions clear the bridge deck.

## References

[1] [Route survey](../walks.test.mjs)

[2] [Hosted verification and release](https://github.com/vonglurt/runnethover/actions/runs/52806468604)

[3] [Bank shaping](../watershed-land.js)

[4] [Gravel surface](../walk-view.js)

[5] [Round trip](../wind-pass.browser.mjs)

# 109 · How much walking space is there beside the Mill gap sign?

Runneth Over · 2026-12-30 · Baseline cbb38ba

*AI development record from geometry checks and Chrome. Paul requested a clear landing in both directions.*

**Abstract—** Moving the sign east onto grass increased minimum clearance from 0.125 to 1.665 game units. The bridge and trails stayed in place.

**Index Terms—** pedestrian clearance, wayfinding, footbridge

## I. Objective

Keep the board outside the deck width and the southern landing. Verify every trail into and out of Mill gap.

## II. Equipment and materials

| Equipment | Method | Setting |
|---|---|---|
| Node | Walk simulation | 0.01 second steps, 0.425 half tread |
| Chrome via playwright-core | Release view | 1200 × 750 |

## III. Procedure

### A. Establish the baseline

1. Inspect the Mill gap position in [1] at cbb38ba. Farm lane follows x = −20 past the board. Subtract half the board width (0.41) and the half tread from the 0.96 center offset.

### B. Change one condition

2. Place the sign at (−17.5, 21.5) and anchor the post to local ground [2]. Share the board width between the renderer and clearance test.

### C. Verify

3. Run `node walks.test.mjs` [3] and `node mountain-staging.test.mjs`. Check all four sign corners on dry ground and walk both directions between Mill gap and each of Rice terraces, Spring bridge and Farm lane.
4. Run `make pages` and `make check-pages`. Serve using `node_modules/.bin/vite --host 127.0.0.1 --port 4173`. Run `CAPTURE=1 node mill-gap.browser.mjs` [4].

## IV. Results

**TABLE I. Farm lane clearance in game units**

| Measure | Original | Relocated |
|---|---:|---:|
| Centerline to board edge | 0.550 | 2.090 |
| Space beyond half tread | 0.125 | 1.665 |

All six directions passed. Chrome reached the landing from Spring bridge and Farm lane and crossed back north. The staging checks and clean build comparison passed.

![Walker on the open landing with the sign on the right](109-mill-gap.png)

*Fig. 1.* The sign stands on the eastern shoulder beyond the end of the rail.

## V. Discussion and limitations

The original board stood just beyond the planks but inside the projected deck width. The survey measures one walker against a fixed sign. It does not simulate two walkers passing simultaneously.

## VI. Conclusion and next experiment

The relocated sign clears the approaches without rerouting pedestrians. Next trace the northern village river to both southern outlets and identify uphill steps or disconnected crossings.

## References

[1] [Trail positions](../walks.js)

[2] [Sign renderer](../walk-view.js)

[3] [Clearance checks](../walks.test.mjs)

[4] [Browser scenario](../mill-gap.browser.mjs)

# 110 · Can the village river reach both outlets and receive rice overflow?

Runneth Over · 2026-12-30 · Baseline b03b72f

*AI development record from voxel surveys and Chrome. Paul requested a downhill trace, crossing checks and irrigation verification.*

**Abstract—** The existing river reached both outlets. A revised flume and seven spillways now connect the stepped rice fields to the western farm channel. Three releases through three open gates returned three units to the river. Closing the middle gate prevented that return.

**Index Terms—** river connectivity, spillways, irrigation, bridge clearance

## I. Objective

Verify a connected path over level or descending water cells from the northern headwaters to each outlet. Check bridge coverage and account for field overflow separately from other spills.

## II. Equipment and materials

| Equipment | Method | Setting |
|---|---|---|
| Node | Four-neighbor search and route samples | Final voxel map, quarter-unit heights |
| Chrome | Guided river tour | Disposable profile, 1280 × 800 |

## III. Procedure

### A. Establish the baseline

1. Sample the five village reaches in landscape.flows [1]. The design point was 32 but the generated start cell measured 31.75. Use that measured value. Check the old flume endpoint at x −53.5 beside the second tier. Inspect the raised dikes along x −56.5.

### B. Change one condition

2. Retain the existing lake lift and upper beds. Turn the flume west to the top tier, notch each downstream dike and show a pulse on a new lower-gate discharge. Count returned units within spill. Initialize previous saves at zero historical returns [2].
3. Add eight camera stops. Restore the play guide accidentally replaced during experiment 107 and retain the release instructions in a separate documentation repair.

### C. Verify

4. Run `for f in river walks terrain crater irrigation freight crossing island-save island-batch; do node "$f.test.mjs" || exit 1; done`. Compare open and closed gates after three four-unit diversions. Check adjacent water pieces and all seven field elevations [1, 3].
5. Run `make pages`, serve with `node_modules/.bin/vite --host 127.0.0.1 --port 4173` and run `CAPTURE=1 node river-tour.browser.mjs`. Use a disposable three-repair save and release three batches. Visit both outlets [4]. Run `make check-pages` with new inputs staged.

## IV. Results

**TABLE I. Final terrain and delivery checks**

| Check | Observation |
|---|---|
| River, two farm arms and two outlets | 850 samples, no rise, both outlets at −1.25 |
| Footbridges | 936 wet samples on four decks |
| Farm carts | 80 wet samples each for beans and squash, all supported |
| Mountain crossing | 18 clear cart runs, minimum padded walking headroom 2.295 |
| Twelve units, gates open | Nine held, three spilled to river |
| Twelve units, middle closed | Three held, nine spilled, zero to lower flume |

Chrome reached all eight stops. The release matched the clean build.

![Rice return from the timber flume through seven notched terraces to the farm channel](110-river.png)

*Fig. 1.* The flume turns west above the highest flooded tier. The return channel passes down the center to the western arm.

## V. Discussion and limitations

The search allows level cells. It verifies connectivity without calculating velocity or flood depth. The lake lift and three beds use the existing water budget. The seven lower terraces convey overflow visually and have no independent storage yet. The pulse illustrates a release and does not measure travel time.

## VI. Conclusion and next experiment

The river and lower terrace return connect without moving buildings. Next compare flooded area and stored water during wet and dry periods.

## References

[1] [Voxel and crossing survey](../river.test.mjs)

[2] [Gate accounting](../irrigation.js)

[3] [Lift and diversion checks](../crater.test.mjs)

[4] [Browser tour](../river-tour.browser.mjs)

# 111 · How much of each paddy floods during a season?

Runneth Over · 2026-12-30 · Baseline 14d2734

*AI development record from simulation traces and Chrome. Paul requested seasonal flooding and separate water levels and storage in each field.*

**Abstract—** Seven independent reservoirs now determine which parts of the hillside flood. Two storms covered all 480 field cells. By the end of the first minute, 149 remained wet. A separate irrigation trial filled the highest field while leaving the lowest dry.

**Index Terms—** rice terraces, seasonal rainfall, water balance, flood extent

## I. Objective

Conserve rainfall and irrigation across storage, losses and river discharge. Keep a partially flooded island recoverable after reload.

## II. Equipment and materials

| Equipment | Method | Settings |
|---|---|---|
| Node | Fixed simulation | 60 ticks/s, 3,600 ticks, initially dry |
| Chrome via playwright-core | Seasonal and irrigation runs | Separate profiles, 1280 × 800 and 375 × 680 |

## III. Procedure

### A. Establish the baseline

1. Inspect game.js at 14d2734. Flume returns animated a pulse over fixed flooded ground. The upper beds recorded spill but the seven lower fields held no water.

### B. Change one condition

2. Derive capacities from the field footprints and low furrows. Use a 0.22-unit lip below the 0.25-unit dikes. Add direct rain to all fields and route irrigation to tier 1. Pass excess downhill once. Subtract seepage and evaporation [1].
3. Cover dry shelves with a rising plane at the calculated depth. Use the same volume curve for wet-cell counts [2]. Start older saves dry to avoid replaying historical spill.

### C. Verify

4. Run `for f in paddies season drainage spring irrigation crater river island-save; do node "$f.test.mjs" || exit 1; done`. Verify the volume curve, balance at every tick, overflow, previous saves and excess storage rejection [3].
5. Run `make pages`, serve via `node_modules/.bin/vite --host 127.0.0.1 --port 4173`, then run `node river-tour.browser.mjs` and `CAPTURE=1 node paddies.browser.mjs`. Compare a three-repair release without rain to a new island with storms at seconds 0 and 15. Pause, checkpoint, reload and resume [4]. Run `make check-pages` with new inputs tracked.

## IV. Results

**TABLE I. First rain-only cycle, cumulative discharge**

| Game seconds | Flooded cells | Stored units | To river |
|---:|---:|---:|---:|
| 1 | 355 | 1.748 | 0 |
| 3 | 476 | 5.125 | 0 |
| 15 | 429 | 2.843 | 0 |
| 18 | 480 | 7.441 | 0.436 |
| 60 | 149 | 0.272 | 0.436 |

Chrome restored identical paused readings and showed recession after the second storm. The narrow gauge fit. Irrigation alone covered 27 of 27 cells in tier 1 and 0 of 57 in tier 7, with zero river discharge. The release matched a clean build.

![Seven rice fields with partly flooded furrows and individual storage readings](111-paddies.png)

*Fig. 1.* Early in the first storm, 263 of 480 cells are wet. The higher brown shelves remain exposed.

## V. Discussion and limitations

Rainfall depth and soil losses are gameplay parameters. Direct rain on the paddies is separate from the bean cistern catchment. The system simulates flood extent within the seven field boundaries. It does not simulate riverbank overtopping or change harvest yields.

## VI. Conclusion and next experiment

Field area now changes with measured storage, and only the last field discharges into the river. Next compare terrain profiles across the north–south divide while checking access to settlements, mines and both Willow Lake race directions.

## References

[1] [Water balance](../paddies.js)

[2] [Surface and gauge](../paddy-view.js)

[3] [Numerical checks](../paddies.test.mjs)

[4] [Seasonal browser check](../paddies.browser.mjs) and [irrigation check](../river-tour.browser.mjs)

# 112 · Can Beacon Falls supply western terraces below a higher eastern city?

Runneth Over · 2026-12-30 · Baseline 5120145
*Development record written by AI from terrain samples, tests and game captures. Paul proposed the western diversion and distinct elevations.*

**Abstract—** A raised eastern slope and a branch of Juniper stream separate urban uplands from irrigated western fields. Stream flow alone wetted 26 cells in an early sample. All 86 door joins passed. The diversion uses a fixed capacity.

**Index Terms—** watershed, terrain grade, rice terraces, gravity irrigation

## I. Objective

Keep the falls running while filling seven relocated fields without mine repairs. Preserve access across the divide and keep existing water storage valid.

## II. Equipment

| Component | Configuration |
|---|---|
| Island | Generated voxel heights and four-neighbor drainage [1] |
| Client | Chrome, 1350 × 800, local Pages build |
| Measurements | Node tests and saved gauge [2]–[4] |

## III. Procedure

**A. Baseline.** Sample the east slope at x = 96 and export the capacity of each field. Trace the old upper-bed spill across the road.

**B. Change.** Lift the settled bench together, ease its coastal edge and carve a swale below the streets. Translate field contours 24 west and 9 north. Divert up to one quarter of Juniper flow above the falls, capped at 0.085 units/s. Retain the flume as a separate rim-bed drain.

**C. Verification.** Run `make pages`, then `node river.test.mjs`, `node streets.test.mjs`, `node mountain-access.test.mjs`, `node lake.test.mjs` and `node paddies.test.mjs`. Serve the project on port 4173. Run `node beacon.browser.mjs` with a fresh profile and `node river-tour.browser.mjs` with repaired sluices.

## IV. Results

**TABLE I. Terrain and water checks**

| Measure | Baseline | Revised |
|---|---:|---:|
| East at z = −14 | 10 | 13.5 |
| East at z = 0 | 6.25 | 9.75 |
| East at z = 11 | 3.75 | 7.25 |
| Western plain at (−35, 0) | 0 | 0 |
| Cells across seven fields | 480 | 480 |
| Wet cells before and after checkpoint reload | 475 | 475 |

![Island overview](112-divide.png)

*Fig. 1.* Western fields below the highlands and the raised eastern city.

![Stream only](112-stream.png)

*Fig. 2.* Before rainfall, 0.20 units wetted 26 cells with the intake open.

![Rainfall on seven terraces](112-beacon.png)

*Fig. 3.* The intake branches above the falls. Rain fills lower fields directly.

Every capacity matched the baseline. All 375 sampled points on the Juniper reaches were reachable downhill or level. Three repaired rim releases left the closed fields dry. Both lake race directions passed.

## V. Discussion and limitations

The first grade raised a Firehouse step above 0.25 and trapped east runoff. Lifting the streets together restored access and the swale restored drainage. The stream split models a gate with limited capacity. Water in the rendered ditch remains visible when closed. Wet counts vary with capture time.

## VI. Conclusion and next experiment

The western fields operate independently of mining. Check the supported road at shared crossings with opposing carts, then inspect the new banks at pedestrian height.

## References

[1] [Watershed geometry](../watershed-land.js) and [city grade](../districts.js)

[2] [Diversion and storage](../paddies.js)

[3] [Downhill connectivity](../river.test.mjs)

[4] [Gate and checkpoint trial](../beacon.browser.mjs)

# 113 · Can a permanent mountain road carry opposing carts and a shared hiking route?

Runneth Over · 2026-12-30 · Baseline 6b8c019

*Development record written by AI from source, test logs and Chrome captures. Paul requested the supported road and opposing traffic.*

**Abstract—** The road now stays installed when the player leaves the crossing. Regular hikers follow the deck and Quartz boardwalk. Two loaded carts passed with at least 3.50 units between centers in two simulations. Freight still pauses outside the mountain activity.

**Index Terms—** shared crossing, mountain freight, pier clearance, trail navigation

## I. Objective

Install the trial deck on the everyday island. Keep pedestrians clear of posts and require both wagons to park before the guide steps off the refuge.

## II. Equipment

| Component | Configuration |
|---|---|
| Simulation | Node 26.15.1, steps of 1/60 and 0.083 seconds |
| Game | Local Pages build, Chrome at 1280 × 800 |
| Geometry | 18 loaded runs, 527 road and bypass cells [1] |

## III. Procedure

**A. Baseline.** The trial hid its road on exit. The original climb crossed eight posts in experiment 97. After adding the outer supports, replaying that same path intersected nine [2].

**B. Change.** Keep the road layer in place, protect its foundations from sculpting and hide the activity actors separately. Add eleven passing-lane posts and timber edging. A pier initially fell 0.0197 units short at an overlapping approach. Sample the finished deck at each pier to set its rise. Preserve old save indices and convert progress by route length [1], [2].

**C. Verify.** Run `node crossing.test.mjs`, `node shared-crossing.test.mjs`, `node mountain-staging.test.mjs` and `node foundry-orders.test.mjs`. Run `make pages` and `make check-pages`. Serve the repository on port 4173. In fresh Chrome profiles run `GAME_URL=http://127.0.0.1:4173/pages/ node mountain-network.browser.mjs` and `GAME_URL=http://127.0.0.1:4173/pages/ CARTS_ONLY=1 node paired-jobs.browser.mjs` [3], [4].

## IV. Results

**TABLE I. Crossing checks**

| Measure | Observed |
|---|---:|
| Piers seated within 0.01 units | 291 / 291 |
| Post conflicts on installed climb | 0 |
| Loaded routes clearing the flume | 18 / 18 |
| Minimum cart center spacing | 3.50 units |
| Minimum cart to guide center spacing | 2.836 units |
| Simultaneous motion | 26.83–26.89 s |
| Wheel samples off passing deck | 0 |

![Installed switchbacks, flume and boardwalk](113-overview.png)

*Fig. 1.* The road controls opened from Trails after a paused climb was saved and restored.

![Opposing wagons entering the wide section](113-pass.png)

*Fig. 2.* Both carts paused during the pass. The display shows instantaneous distances. Table I reports minima over the complete run.

## V. Discussion and limitations

The close-up confirms lane use. The numerical sweeps check wheel contact and post clearance. The guide waits on the refuge until both carts park. Regular hiking and active freight currently run in separate views. Earlier saves restore relative route progress, which may change the exact world position.

## VI. Conclusion and next experiment

The permanent route clears the supports in both directions. Next leave an active foundry exchange for town and check whether both deliveries can finish exactly once across a reload while protecting regular hikers.

## References

[1] [Road installation](../island-road.js) and [hiking network](../mountain-network.js)

[2] [Pier and flume checks](../crossing.test.mjs)

[3] [Opposing traffic simulation](../shared-crossing.test.mjs)

[4] [Hike restore](../mountain-network.browser.mjs) and [passing trial](../paired-jobs.browser.mjs)

# 114 · Can both mountain deliveries finish while the player visits town?

Runneth Over · 2026-12-30 · Baseline 3ac0078

*Development record written by AI from test logs and Chrome captures. Paul requested offscreen freight and safe pedestrian crossings.*

**Abstract—** A live foundry order now advances on the island clock. Village inventory recorded separate arrivals and one completed order. Five approaches stayed at least 3.79 units from sampled cart paths outside their gates. A hiker already on the shared road must leave before the wagons move.

**Index Terms—** freight, reservations, autosave, trail access

## I. Objective

Leave the road, keep both loads moving and resume a saved order without duplicating receipts.

## II. Equipment

| Tool | Configuration |
|---|---|
| Node | Installed mountain network and both cart paths |
| Chrome | Clean profiles on the local Pages build |

## III. Procedure

**A. Baseline.** The road camera previously owned the shipment clock. Leaving held both carts.

**B. Change.** Give orders their own guide, persist explicit holds and restore elapsed travel. Let hikers inside the shared road exit first. Cap incoming walkers at the approaches even when skipping [1].

**C. Verify.** Run `node freight-crossing.test.mjs`, `node foundry-orders.test.mjs` and `node shared-crossing.test.mjs`. Serve the built project on port 4173. Run `GAME_URL=http://127.0.0.1:4173/pages/ node freight-crossing.browser.mjs`. Initial real-time runs exceeded browser timeouts. The smaller viewport test waits for the saved pause state before reload. Set `NEAR=1` to seed 25 seconds of travel before the first arrival [2].

## IV. Results

**TABLE I. Movement and receipt checks**

| Check | Result |
|---|---|
| Gates stopping fast travel | 5 of 5 |
| Closest sampled path outside reserved area | 3.799 units |
| Tin on first arrival | 1 |
| Restored electrum progress in seeded trial | 71% |
| Completed orders after both arrivals | 1 |

![Old Town inventory with tin delivered and electrum aboard](114-village.png)

*Fig. 1.* Paused in town after the first receipt. The downhill cart still carries its lot.

## V. Discussion and limitations

Both the full run and seeded run verified the receipt split, automatic release and reload. Separate numerical tests completed all three exchanges and rejected duplicate receipts [3]. The gates conservatively reserve the entire road. The clock runs during gameplay and stops when the game closes.

## VI. Conclusion and next experiment

The player can explore while the order runs. Next test a separate harbor timber route without disturbing the northeastern river outlet.

## References

[1] [Hiking gates](../freight-crossing.js) and [clearance tests](../freight-crossing.test.mjs)

[2] [Town and reload trial](../freight-crossing.browser.mjs)

[3] [Receipt checks](../foundry-orders.test.mjs)

# 115 · Can East City reach a working fishing harbor beside Cloudwater?

Runneth Over · 2026-12-30 · Baseline 87b4f95

*Development record written by AI from game captures and route tests. Paul specified the harbor, forest industry, household farms and urban connection.*

**Abstract—** A sheltered pier and spruce mill now join the eastern street ring by a 102.41-unit road. A coach follows the coastal route. A fishing boat delivered a meal after reload. The current fishing action sends only the lead boat.

**Index Terms—** harbor, street grade, boatbuilding, coastal settlement

## I. Objective

Keep the northeastern river open, extend homes toward the sea and connect city streets to the timber road. Verify the cart reaches the dock and a saved boat can return with food.

## II. Equipment

| Tool | Configuration |
|---|---|
| Terrain | Quarter-unit voxel heights, existing Cloudwater channel |
| Browser | Chrome, 1280 × 800, fresh local profile |
| Simulation | Node, 1,001 samples per vehicle route [1], [2] |

## III. Procedure

**A. Baseline.** Sample the northeastern slopes and river cells. The city ring ended near (128, −1). The first harbor layout connected only the mill and pier.

**B. Change.** Extend a headland around the anchorage and grade five household plots south of the city. Add eight waterfront cottages below the bluff. Fit a curved road from the city paving to the mill bend, spanning the river. Early samples found a buried wheel at the urban join and a raised shoulder across the timber road. Hold the city level across the shoulder and trim the final junction after both earthworks [1].

**C. Verify.** Run `node harbor.test.mjs`, `node terrain.test.mjs`, `node streets.test.mjs` and `make check-pages`. Serve the project on port 4173. Use `GAME_URL=http://127.0.0.1:4173/pages/ node harbor.browser.mjs` to mill two trees, haul four boards, build a boat, fish, visit the farms, follow the coach and reload [3].

## IV. Results

**TABLE I. Observed checks**

| Measure | Result |
|---|---:|
| City ring to mill junction | 102.41 units |
| Maximum sampled road grade | 24.89% |
| Road samples above reserved river cells | 13, all on bridge |
| Existing city entrance joins passing | 86 / 86 |
| Boats built from six trees in simulation | 3 |
| Meals after saved trip in Chrome | 1 |

![The eastern street ring and harbor](115-road.png)

*Fig. 1.* The route descends past the cottages and crosses the estuary to the port.

![Mill, timber cart, dock and boat](115-harbor.png)

*Fig. 2.* The cart returns to the mill after delivering timber. The lighthouse marks the outer headland.

![Five cottages with individual garden plots](115-farms.png)

*Fig. 3.* The southern neighborhood connects to a lane above the beach.

## V. Discussion and limitations

The cart and fishing trip advance while exploring. A full pantry defers the catch. The coach is a visual shuttle. The new homes and garden plots have no household simulation yet. The six harvestable trees supply three berths without regrowth. The two additional boats remain moored.

## VI. Conclusion and next experiment

The city reaches the harbor and fishing contributes food. Next walk a resident from one cottage to the pier and back, checking coach clearance on the bridge.

## References

[1] [Coastal road](../coast-road.js) and [harbor production](../harbor.js)

[2] [Geometry and inventory tests](../harbor.test.mjs)

[3] [Browser trial](../harbor.browser.mjs) and [scenery](../harbor-view.js)

# 116 · Can a waterfront resident walk to the pier and back safely?

Runneth Over · 2026-12-31 · Baseline 4316df7

*AI development record from game captures and geometry tests. Paul requested the next backlog item.*

**Abstract—** Isla follows a 79.24-unit walkway each way. An 87.46-second cycle crossed the river twice. The closest sampled vehicle clearance exceeded the 0.40-unit center-to-edge target.

**Index Terms—** pedestrian, waterfront, clearance

## I. Objective

Connect cottage one to the pier while the coast coach and lumber cart operate.

## II. Equipment and materials

Node route simulation and Chrome at 1280 × 800 on the local Pages build.

## III. Procedure

**A. Baseline.** The initial shoulder doubled back where the bridge met a curve. The first smoothed path came within 0.246 units of the coach envelope.

**B. Change.** Average the heading over 3.7 units and widen the offset near the bridge. Use one plank profile for scenery and walking [1].

**C. Verify.** Run `node waterfront.test.mjs` and `make pages`. Serve port 4173 and run `GAME_URL=http://127.0.0.1:4173/pages/ node waterfront.browser.mjs`. The fresh browser fixture sets island time to 59 seconds for the inbound crossing [2].

## IV. Results

**TABLE I. Minimum sampled distance from walker center to envelope**

| Object | Units |
|---|---:|
| Coach | 0.454 |
| Cottage | 0.459 |
| Bridge rail | 0.722 |
| Lumber cart | 2.203 |

![Isla crossing alongside the coach](116-crossing.png)

*Fig. 1.* The coach passes Isla on the inbound leg.

## V. Discussion and limitations

The simulation sampled one full round trip at 25 ms intervals. Clearance uses rectangular envelopes. Isla follows the saved island clock and currently rests at the pier.

## VI. Conclusion and next experiment

The crossing passed. Next verify independent departures from all three berths.

## References

[1] [Walk profile](../waterfront.js)

[2] [Sweep](../waterfront.test.mjs) and [browser check](../waterfront.browser.mjs)

# 117 · Can all three boats leave the pier safely?

Runneth Over · 2026-12-31 · Baseline 067295b

*AI development record from prototype tests and Chrome captures. Paul requested continued improvements.*

**Abstract—** Three boats rotate through one fishing route. The revised hulls passed the sampled channel checks and a pending delivery kept its vessel through restore. Cut spruce pairs grow back in 90 seconds.

**Index Terms—** fleet, regrowth, save migration

## I. Objective

Give each built boat a turn without overlapping parked boats or losing a catch on reload. Restore harvested trees without exceeding three berths.

## II. Equipment and materials

Node geometry and state checks, local Pages build and Chrome at 1280 × 800.

## III. Procedure

**A. Baseline.** The original lead boat ran every trip. An initial three-berth turn clipped the bank below the promenade.

**B. Change.** Position all three boats along the seaward side. Scale hulls to 84 percent, curve the exit and reverse along it on return. Advance the roster only after delivery. Track the age of each cut pair separately [1].

**C. Verify.** Run `node harbor.test.mjs`, `node waterfront.test.mjs`, `node island-save.test.mjs` and `make check-pages`. Serve port 4173 and use `GAME_URL=http://127.0.0.1:4173/pages/ node fleet.browser.mjs` with a fresh profile. The fixture resumes Teal with three seconds left [2].

## IV. Results

**TABLE I. Recorded checks**

| Check | Result |
|---|---|
| Boat paths sampled at 1,001 times each | 3 passed |
| Completed catches in rotation test | 3 |
| Spruce pairs reaching full height | 3 |
| Duplicate departure during Honey’s trip | Disabled |

![Three fishing boats beside the waterfront walk](117-fleet.png)

*Fig. 1.* Teal has landed the second catch and Honey is next.

## V. Discussion and limitations

The test samples plank corners against terrain, pier and neighboring berth bounds. Fishing uses one shared channel. Regrowth restores the forest visually and does not replenish the three-boat construction allowance.

## VI. Conclusion and next experiment

All three vessels can take turns. Next test one household garden through harvest, pantry saturation and reload.

## References

[1] [Harbor state and navigation](../harbor.js)

[2] [Numerical checks](../harbor.test.mjs) and [browser trial](../fleet.browser.mjs)

# 118 · Can five household gardens supply the village without losing a harvest?

Runneth Over · 2026-12-31 · Baseline 536699c

*AI development record from simulation and Chrome. Paul requested seasonal gardens and deliveries.*

**Abstract—** Five growers delivered distinct crops. A waiting basket survived reload and filled one vacancy after meal service.

**Index Terms—** gardens, seasonal harvest, pantry

## I. Objective

Keep a full pantry from consuming or duplicating a household harvest.

## II. Equipment

Node fixed-step simulation and Chrome at 1280 × 800.

## III. Procedure

**A. Baseline.** The five plots were scenery.

**B. Change.** Accumulate 360 rainy ticks per crop. Pick in the dry season and reserve the narrow lane for one carrier [1].

**C. Verify.** Run `node gardens.test.mjs` and `make pages`. Serve port 4173 and run `GAME_URL=http://127.0.0.1:4173/pages/ node gardens.browser.mjs`. A fresh profile starts the fixture 30 rain ticks before maturity. The first run missed the replacement prompt. Confirm replacement before reloading [2].

## IV. Results

**TABLE I. Recorded checks**

| Measure | Result |
|---|---:|
| Distinct simulated household deliveries | 5 |
| Pantry before and after serving and replacement | 12 / 12 |
| Accepted bean baskets after reload | 1 |

![Mira waiting at the market stall](118-gardens.png)

*Fig. 1.* Mira retains the beans while the pantry is full.

## V. Discussion and limitations

The delivery ends at the East City receiving stall connected to the shared pantry. The two showers are a gameplay rule. Pausing the shared season also pauses carriers.

## VI. Conclusion and next experiment

The waiting basket was accepted once. Next test changing the next household without disturbing the current carrier.

## References

[1] [Garden state](../gardens.js)

[2] [Simulation](../gardens.test.mjs) and [reload trial](../gardens.browser.mjs)

# 119 · Can a chosen household go next without displacing a carrier?

Runneth Over · 2026-12-31 · Baseline ec304b6

*AI development record from simulation and browser checks. Paul requested one-trip priorities.*

**Abstract—** A saved selection reserves the next trip. Mira finished her route before Lin left. Normal rotation then resumed with Otis.

**Index Terms—** delivery order, rotation, household gardens

## I. Objective

Allow a ready household to go next while protecting the current trip and the ordinary queue.

## II. Equipment

Node simulation and Chrome at 1280 × 800 on the local Pages build.

## III. Procedure

**A. Baseline.** A single cursor advanced when the carrier came home. Changing that cursor mid-trip would lose the selection on return.

**B. Change.** Advance the regular cursor at ordinary departure. Save a separate one-trip choice and consume it only at dispatch. Migrate older mid-trip saves [1].

**C. Verify.** Run `node gardens.test.mjs`, `node island-save.test.mjs` and `make check-pages`. Serve the project on port 4173. Run `GAME_URL=http://127.0.0.1:4173/pages/ node garden-order.browser.mjs`. The fixture pauses Mira four units into her trip, selects Kit then Lin, reloads and resumes [2].

## IV. Results

**TABLE I. Dispatch evidence**

| Check | Observed |
|---|---|
| Browser after reload | Mira carrying beans, Lin next |
| Browser after return | One delivery, Lin carrying carrots |
| Simulation with full pantry and reload | Mira, Lin, Otis, Bea, Kit |

![Mira on the way and Lin next](119-priority.png)

*Fig. 1.* The delivery menu disables the current carrier and identifies the next household.

## V. Discussion and limitations

One selection can be replaced or cleared before departure. Unharvested plots cannot reserve the lane. The simulation verified the full sequence. Chrome covered the first handoff.

## VI. Conclusion and next experiment

The requested handoff preserved the ordinary rotation. Next verify one household meal request through service and reload.

## References

[1] [Garden scheduling](../gardens.js) and [save migration](../island-save.js)

[2] [Simulation](../gardens.test.mjs) and [browser check](../garden-order.browser.mjs)

# 120 · Who eats, and can groups pass on town streets?

Runneth Over · 2026-12-31 · baseline e541ace
*AI development record from source, Chrome and simulation traces. Paul identified the demand and movement issues.*

**Abstract—** A delivered basket fed one home through reload. Opposing groups completed district circuits. Moving the coast coach stop removed a conflict at the police station.

**Index Terms—** Meal requests, pedestrian spacing, coach clearance.

## I. Objective

Verify one household handoff and allow people to pass without retracing short arcs or losing foot contact.

## II. Equipment and materials

Node 26.15.1 ran the simulations. Chrome used a fresh 1280 × 800 profile against the local Pages build.

## III. Procedure

### A. Baseline

Each walker reversed near one house. A full lap exposed a steep drop at the firehouse well. The first regrade left one failed doorstep join.

### B. Change

Spread the grade across two doorsteps. Offset foot phases in groups of four. Shorten the coach route by 2.4 units at the city end. A missing coach distance binding broke the first combined render and was restored. Derive household reservations from pantry order and completed servings [1].

### C. Verification

Run `node FILE.test.mjs` for streets, street-grade, street-walk, pedestrian-spacing, waterfront, island-save and inspection. Run `make pages`, serve the repository on port 4173 and run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/120-demand.png node demand.browser.mjs`. The isolated fixture starts Mira at the stall and omits the new overflow field [2].

## IV. Results

**TABLE I. Observed checks**

| Measure | Result |
|---|---:|
| Meals reserved then consumed | 1 |
| Homes short after service | 4 |
| Door joins passing | 86/86 |
| Smallest sampled center separation over 60 s | 0.818 |
| Coach roof envelope gap at revised stop | 0.263 |

![One basket reserved at Pottery](120-demand.png)

*Fig. 1.* Mira's beans cover the first request. Four homes still need deliveries.

![Passing groups around the firehouse](120-crowd.png)

*Fig. 2.* Firehouse after service and reload. The movement evidence comes from the 120 Hz sampling.

## V. Discussion

Foot support passed across 409,600 poses. The diagnostic clipping counts in the script describe the old height formula. Routes separate traffic geometrically. They do not respond to arbitrary new obstacles. The browser checked the first serving only. Service beyond 15 uses a saved overflow count.

## VI. Conclusion and next experiment

The Pottery stayed served and the Bakehouse still needed food. Next connect one visible pickup to a completed resident errand.

## References

[1] [Street movement](../street-walk.js), [coach](../coast-road.js) and [game](../game.js)

[2] [Browser fixture](../demand.browser.mjs) and [spacing check](../pedestrian-spacing.test.mjs)

# 121 · Can a street steward finish a cleanup round after reload?

Runneth Over · 2026-12-31 · baseline fce9c5a

*AI record from simulation and browser observations. Paul asked about cleanup and resident work.*

**Abstract—** A firehouse steward completed one bag after a checkpoint during collection. Five districts support the same scheduled errand.

**Index Terms—** Street upkeep, compost, checkpoint.

## I. Objective

Follow a pickup and deposit across a save boundary without duplicating the count.

## II. Equipment and materials

Node 26.15.1, local Chrome, 1280 × 800 and a new island.

## III. Procedure

### A. Baseline

Walkers followed a loop without carrying anything. Following a resident kept the camera at the initial position.

### B. Change

Follow the moving walker. Use the saved shift start and lap speed for leaf, basket and deposit phases [1]. Choose drop points by comparing street and verge heights.

### C. Verification

Run `node cleanup.test.mjs` and `make pages`. Serve the repository locally. Run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/121-cleanup.png node cleanup.browser.mjs` in a fresh Chrome profile [2].

## IV. Results

**TABLE I. Cleanup checks**

| Measure | Observed |
|---|---:|
| Bin sites within 0.16 units of walking grade | 5/5 |
| Simulated deposits per district after two drops | 2 |
| First firehouse deposit after reload | 1 |

![Ada carrying a basket of leaves near the firehouse](121-cleanup.png)

*Fig. 1.* Ada carries the basket before her first deposit.

## V. Discussion

Collection is automatic. Counts derive from elapsed simulation time. Compost does not affect crops. The close view initially showed an ambiguous brown ball, replaced by a handled basket.

## VI. Conclusion and next experiment

One shift survived reload. Check whether a courier can reach the next district without stepping through either walking ring.

## References

[1] [Shift logic](../cleanup.js)

[2] [Simulation](../cleanup.test.mjs) and [Chrome check](../cleanup.browser.mjs)

# 122 · Can the firehouse exchange mail with the library?

Runneth Over · 2026-12-31 · baseline 9fbf936

*AI development record from road sampling and Chrome. Paul proposed district mail and house calls.*

**Abstract—** The road between two walking loops supports a short return trip. A dedicated courier carries one letter at a time. The reply links to the village food requests.

**Index Terms—** District mail, pedestrian clearance, delivery state.

## I. Objective

Send a letter, leave the camera, reconnect from the library and read exactly one reply.

## II. Equipment and materials

Node 26.15.1 and Chrome, 1280 × 800, new island. The route uses the existing firehouse–library road [1].

## III. Procedure

### A. Baseline

The district walkers stay on their own circuits. Road support dropped sharply near both ends. At z = 2.8 the nearest lane came within 0.765 units.

### B. Change

Place stops at z = −4 and 2.4, center the courier on x = 67 and reserve two seconds at the library. Derive progress from saved simulation time. The initial browser run timed out looking for Library on East City's menu. Use Next landmark twice from Firehouse.

### C. Verification

Run `node district-post.test.mjs`, `node island-save.test.mjs` and `make pages`. Serve the repository locally and run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/122-post.png node district-post.browser.mjs` with Chrome [2].

## IV. Results

**TABLE I. Simulated postal route**

| Observation | Result |
|---|---:|
| Poses checked at 120 Hz including endpoints | 1,921 |
| Minimum sampled lane gap, world units | 1.163 |
| Return time, simulated seconds | 16 |
| Replies accepted from two read attempts | 1 |

![Pip with a sealed letter on the road between red boxes](122-post.png)

*Fig. 1.* The courier leaves the firehouse box toward the library.

## V. Discussion

A second browser attempt timed out after navigating through Home. The verified path used Leave post, Next landmark twice and District post directly. Chrome reported the library, the return, a Pottery shortage, five open requests and a saved read count of one. The reply is a live report. It does not preserve a historic inventory snapshot.

## VI. Conclusion and next experiment

Pip connects two roadside boxes. Regular residents remain on district loops. Check one visitor waiting at a doorstep without blocking passing walkers.

## References

[1] [District post](../district-post.js)

[2] [Route checks](../district-post.test.mjs) and [mail browser test](../district-post.browser.mjs)

# 123 · Where could a visitor wait?

Runneth Over · 2026-12-31 · baseline 7612a05

*AI record of a headless geometry check. Paul proposed house calls.*

**Abstract—** Twelve of 80 residential approaches met a preliminary waiting-space screen. Library lot 46 had the greatest lane clearance among the candidates.

**Index Terms—** Doorstep, pedestrian clearance, house calls.

## I. Objective

Find a waiting point clear of both lanes without changing traffic.

## II. Equipment and materials

Node 26.15.1 and the current residential paths. This numerical test has no UI. Table I records the trace.

## III. Procedure

### A. Baseline

Use the 80 lot paths, excluding civic entrances.

### B. Screen

Move 0.35 units from the first tread center toward the road. Reject short paths and edge rises above 0.26. Sample 2,048 points on each lane. Subtract a half-sample displacement bound and require more than 0.71 units of center separation [1].

### C. Verification

Run `node doorstep.test.mjs` from the repository root. No save or reset is required.

## IV. Results

**TABLE I. Best candidate gaps in world units**

| Zero-based lot | District | Lower bound, rounded |
|---|---|---:|
| 46 | Library | 0.787 |
| 14 | Firehouse | 0.762 |
| 30 | Courthouse | 0.750 |

## V. Discussion

The screen tests a stationary point. Nearby walls, other visitors and movement through the outer lane remain untested.

## VI. Conclusion and next experiment

Approach lot 46, wait and rejoin the lane while preserving a 0.71-unit separation throughout.

## References

[1] [Doorstep screen](../doorstep.test.mjs) and [walking lanes](../street-walk.js)

# 124 · Can a visitor return without stopping the crowd?

Runneth Over · 2026-12-31 · be2e74e baseline

*AI record from simulation and Chrome. Paul requested unobstructed house calls.*

**Abstract—** Four residents briefly leave their groups to visit Library lot 46. A curved path cleared the wall and both lanes.

**Index Terms—** House calls, walk cycles, spacing.

## I. Objective

Stop at the door and rejoin without moving another walker off course.

## II. Equipment and materials

Node 26.15.1 and Chrome at 1280 × 800 on a fresh island.

## III. Procedure

The straight approach left just 0.205 units to the wall. Curve toward the path and reserve each trailing walker’s slot during a 0.9 second stop [1]. Run `node house-call.test.mjs`, then `make pages`. Serve locally and run `GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/124-visit.png node house-call.browser.mjs` [2].

## IV. Results

**TABLE I. Minimum sampled distances in world units**

| Check | Distance |
|---|---:|
| Visitor center to wall | 0.389 |
| Walker centers at 120 Hz | 0.755 |
| Opposing lane across 2,048 phases | 0.746 |

![Luz Pine at the Library doorstep](124-visit.png)

*Fig. 1.* Chrome observed arrival and rejoining. The foreground roof partly obscures the lane.

## V. Discussion

The timing follows the fixed walking groups. Unexpected obstacles and other houses remain untested.

## VI. Conclusion and next experiment

Try the same clearance checks at Firehouse lot 14.

## References

[1] [Visit motion](../house-call.js)

[2] [Spacing](../house-call.test.mjs) and [Chrome](../house-call.browser.mjs)

# 125 · Firehouse visits

Runneth Over · 2026-12-31 · baseline 7d843a0

*AI record of Chrome and simulation results. Paul requested Firehouse visits.*

**Abstract—** Four visitors reached lot 14 and returned with room for passing traffic.

**Index Terms—** Pedestrians, doorstep, spacing.

## I. Objective

Keep both lanes moving during a visit.

## II. Equipment and materials

Node 26.15.1, Chrome and a fresh 1280 × 800 profile.

## III. Procedure

Start with the Library route. Apply its curved approach to lot 14 and compare both districts at 120 Hz [1]. Run `node house-call.test.mjs`, `make pages`, serve locally and run `DISTRICT=Firehouse GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/125-firehouse.png node house-call.browser.mjs`.

## IV. Results

**TABLE I. Minimum sampled distances in world units**

| District | Moving walkers | Opposing lane sweep | Wall |
|---|---:|---:|---:|
| Firehouse | 0.791 | 0.789 | 0.465 |
| Library | 0.755 | 0.746 | 0.389 |

![Firehouse visitor at the front door](125-firehouse.png)

*Fig. 1.* Chrome observed the doorway pause and return.

## V. Discussion

The routes assume fixed walking speeds. The red roof hides part of the lane.

## VI. Conclusion and next experiment

Review district views for foreground obstructions.

## References

[1] [Route](../house-call.js) and [checks](../house-call.test.mjs)

# 126 · Caldera Keep in 24 views

Runneth Over · 2026-12-31 to 2027-01-01 · baseline 415a5b2

*AI review from in-game captures and source changes. Paul requested the island review and visual refinements.*

**Abstract—** Roof details distinguish the civic buildings at town scale. Street views still need clearer signals of activity. The [illustrated review](126-island.html) pairs each location with a proposed improvement and includes two switchable comparisons.

**Index Terms—** Art direction, landmarks, village activity, camera.

## I. Objective

Assess the town at its normal play angles and improve visual identity without moving paths or doors.

## II. Equipment and materials

Chrome, Playwright Core and 1280 × 800 game captures. The captions describe the pictured state. Proposed changes are separate from the playable work.

## III. Procedure

### A. Baseline

Capture the Firehouse and Library on 415a5b2. Roof surfaces dominate both pictures.

### B. Change

Give East City houses ridge caps, lintels, window divisions and sills. Add civic details including paired skylights, a courthouse seal, a book above the Library entrance, a Museum lantern and a Police station canopy. Keep the changes above street level [1].

### C. Verification

At each revision run `make pages` and serve the repository root on port 4173. Run `BASELINE=1 GAME_URL=http://127.0.0.1:4173/pages/ node review.browser.mjs` on the baseline using the new capture script. Omit BASELINE on the revised build [2]. Open the gallery in Chrome, test both switches and inspect a 390-pixel viewport.

## IV. Results

**TABLE I. Coverage and principal findings**

| Area | Views | Finding |
|---|---:|---|
| East City | 6 | Roof details read at distance. Wells and approach layouts still repeat. |
| Old Town | 5 | The well organizes the village. Meal requests remain inside the panel. |
| Western watershed | 2 | The cascade is easy to follow. Small terrace inlets blend into the banks. |
| Farm belt | 5 | Crop colors work. Labels compete near the depot. |
| Eastern shore | 6 | Red roofs mark the port. Waterfront homes need individual cues. |

![Earlier Firehouse](126-before-firehouse.jpg)

*Fig. 1.* The earlier plain roof.

![Firehouse with twin skylights](126-firehouse.jpg)

*Fig. 2.* Roof lights now repeat the spacing of the engine bays.

![Library and surrounding houses](126-library.jpg)

*Fig. 3.* The roof ridge reads more clearly than the book over the door. [Open the complete gallery and comparisons](126-island.html).

## V. Discussion

All 24 current images and both comparison images loaded in Chrome. The gallery fit a 390-pixel viewport without horizontal scrolling. The report covers town districts and surrounding working areas, excluding remote wilderness and riding courses. Camera framing and moving walkers can differ between captures. The visual assessment is qualitative.

## VI. Conclusion and next experiment

Retain the roof cues. Compare two Firehouse doorstep angles during a full visit. Require an unobscured visitor and a visible passing lane from approach through return.

## References

[1] [Town rendering](../game.js)

[2] [Capture script](../review.browser.mjs) and [illustrated review](126-island.html)

# 127 · Can the Firehouse camera show the visit and passing lane together?

Runneth Over · 2027-01-01 · baseline bf10327

*AI record from game captures and simulation output. Paul requested the next backlog pass.*

**Abstract—** A steeper Firehouse view moved the roof below the pedestrian route in three sampled frames. The approach still has some visual overlap between walkers.

**Index Terms—** Camera framing, pedestrian visibility, house calls.

## I. Objective

Keep the visitor and through traffic visible in the default doorstep view.

## II. Equipment and materials

Node 26.15.1, Vite 7.3.8 and Chrome at 1280 × 800. The [earlier capture](125-firehouse.png) shows the original angle before the architectural refinements.

## III. Procedure

### A. Baseline

The roof obscured the inner lane at the original horizontal camera distance of 250 units.

### B. Change

Ease that distance toward 105 during Firehouse visits. Center the view 0.65 units farther down the path. Retain the existing Library angle [1].

### C. Verification

Run `node house-call.test.mjs` and `make pages`. Serve on port 4173. In a new Chrome profile run `DISTRICT=Firehouse GAME_URL=http://127.0.0.1:4173/pages/ CAPTURE=docs/127-door.png VISIT_STEPS=docs/127 node house-call.browser.mjs` [2].

## IV. Results

**TABLE I. Firehouse visit stages**

| Approach | Door | Return |
|---|---|---|
| ![Approach](127-approach.png) | ![Pause](127-door.png) | ![Rejoining](127-return.png) |

*Fig. 1.* Luz Hill in orange approaches the green-roofed house and returns to the moving group. The street remains visible above the red roof.

## V. Discussion

Minimum sampled opposing lane distances were 0.789 units at Firehouse and 0.746 at Library. The camera changes preserve pedestrian motion. The captures cover one desktop view. Manual orbit and portrait screens remain untested.

## VI. Conclusion and next experiment

The three default views clear the roof. Next test whether a basket at a village door can distinguish a waiting household from one with reserved food across reload.

## References

[1] [Camera and doorstep controls](../game.js)

[2] [Chrome capture](../house-call.browser.mjs) and [spacing test](../house-call.test.mjs)

# 128 · Can the front door show who needs a meal?

Runneth Over · 2027-01-01 · baseline e1fda48

*AI record from simulation and Chrome captures. Paul requested household baskets.*

**Abstract—** Five doorstep baskets reflect the same requests as Village totals. A Pottery reservation survived reload. Serving removed that basket and left the Bakehouse waiting.

**Index Terms—** Meal reservations, visual feedback, save continuity.

## I. Objective

Distinguish waiting, reserved and served homes from street level.

## II. Equipment and materials

Node 26.15.1, Chrome at 1280 × 800 and a fresh test profile.

## III. Procedure

### A. Baseline

The request list showed each household’s status. A lit lamp could persist across rounds.

### B. Change

Derive both the list and the basket from the served count and pantry queue [1]. Keep a reserved basket full during preparation and plating. Show the source on the home tour.

### C. Verification

Run `node village.test.mjs`, `node inspection.test.mjs` and `make pages`. Serve locally and run `GAME_URL=http://127.0.0.1:4173/pages/ BASKETS=docs/128 node demand.browser.mjs`. The fixture starts Mira at the receiving stall [2]. Reload before and after serving.

## IV. Results

**TABLE I. Pottery from the home tour**

| Waiting | Reserved | Reloaded | Served and reloaded |
|---|---|---|---|
| ![Empty](128-empty.png) | ![Reserved](128-full.png) | ![Restored](128-restored.png) | ![Served](128-served.png) |

*Fig. 1.* Mira’s beans cover one request. The Bakehouse keeps its empty basket.

## V. Discussion

The simulation covered five positions in the round and pantry counts from zero through twelve. Chrome covered one household handoff. Produce is symbolic across all sources. The tour text identifies the actual meal.

## VI. Conclusion and next experiment

The reservation stayed visible across reload without additional save fields. Next compare two different reserved crops at neighboring doors.

## References

[1] [Meal state](../village.js) and [basket rendering](../game.js)

[2] [Simulation](../village.test.mjs) and [browser fixture](../demand.browser.mjs)

# 129 · Does the last autosave survive when the tab closes?

Runneth Over · 2027-01-01 · baseline 788a7d4, branch `claude/backlog-loop`

*AI record from Chrome trials. Paul asked for the backlog to be implemented. The item came from experiment 106.*

**Abstract—** With the Web Locks API present, the save made as a tab leaves was lost in all 24 trials that closed, navigated or froze the page, because the write waited for a lock callback that never ran. Without the API the same departures saved in all 12 trials. Writing at once on departure, under the existing revision check, saved all 36. A renderer crash still loses up to 30 seconds, as before.

**Index Terms—** Autosave, page lifecycle, Web Locks, local storage.

## I. Objective

The backlog asked for a check of abrupt tab closure with a queued autosave, and a comparison with browsers that lack Web Locks. Success means a pear picked seconds before leaving is present in storage afterward and resumes in a new tab, for every departure that sends the page an event.

## II. Equipment and materials

| Item and version | Role | Relevant configuration |
|---|---|---|
| macOS, Darwin 25.6.0 | Host | One machine |
| Node 26.15.1, playwright-core 1.56.1 | Test driver | Chrome channel, headless, 960 × 640 |
| Google Chrome 159 | Browser under test | Fresh context per trial |
| Vite 7.3.8 on port 4273 | Serves the checkout | `GAME_URL=http://127.0.0.1:4273/` |
| [`tab-close.browser.mjs`](../tab-close.browser.mjs) | Fixture | One pear picked, no earlier save |

## III. Procedure

### A. Establish the baseline

1. Start the game in a fresh context. Choose Old town, Orchard and Pick pear. Confirm `Pears 1` and that the resume slot is still empty, so only a departure can write it.
2. Open a second page on `caldera.svg`, which shares the origin but never starts the game. It reads storage after the first page has gone.
3. Leave in one of five ways: close the page, close it after `beforeunload`, navigate to `about:blank`, freeze the page and then close it, or crash the renderer with `Page.crash`. The crash is the control. It sends no event, so no departure save can run.
4. Repeat each departure under three lock conditions: the lock free, the lock held by the second page, and `navigator.locks` hidden by an init script to stand in for a browser without the API. Three trials each.
5. Run `BASELINE=1 GAME_URL=http://127.0.0.1:4273/ node tab-close.browser.mjs` against the unchanged save code.

Every event departure lost the pear when locks existed and kept it when they did not. The departure handler asked for the lock and returned. The page ended before the lock manager answered, so the write never happened. The browsers thought to be the risk were the only ones that saved.

### B. Change one condition

6. In [`island-save.js`](../island-save.js) the `pagehide` and `visibilitychange` handlers now call the commit directly. The commit still compares the stored text with the revision this tab last saw and stops with the existing warning if another tab has saved. Timed saves, checkpoints, restore and resume still take the lock.
7. The two-tab fixture from experiment 106 had used synthetic `pagehide` events to queue two writes behind a held lock. Those now write at once, so the fixture waits for both tabs' 30-second timed saves to queue instead, and loads the tabs in order so the first tab's save is first in line.

### C. Verify

8. `GAME_URL=http://127.0.0.1:4273/ node tab-close.browser.mjs` repeats all 45 trials and asserts 3 of 3 for each event departure and 0 of 3 for the crash. When a save is found, a new tab must show `Pears 1` with no save warning.
9. `node island-save.test.mjs`, `node tab-save.browser.mjs` and `node island-save.browser.mjs` passed. The last one had failed twice in two runs against unchanged main: it read the status line before the locked checkpoint finished. It now waits for `Checkpoint saved`.

## IV. Results

**TABLE I. Trials that kept the pear, of three**

| Departure | Locks free, before → after | Lock held elsewhere, before → after | No Web Locks, before → after |
|---|---|---|---|
| Close | 0 → 3 | 0 → 3 | 3 → 3 |
| Close after `beforeunload` | 0 → 3 | 0 → 3 | 3 → 3 |
| Navigate away | 0 → 3 | 0 → 3 | 3 → 3 |
| Freeze, then close | 0 → 3 | 0 → 3 | 3 → 3 |
| Renderer crash (control) | 0 → 0 | 0 → 0 | 0 → 0 |

![Orchard in a new tab after the first tab was closed, showing Pears 1 and a normal Save button](129-resumed.png)

*Fig. 1. A new tab after an abrupt close with the lock held elsewhere. The pear picked before closing is in the basket and autosave is active.*

## V. Discussion and limitations

The loss was deterministic, not a race: 0 of 24 before and 24 of 24 after with locks present. Earlier fixtures missed it because they dispatched `pagehide` by script and kept the page alive, which let the queued callback run.

The departure write does not take the lock. Two tabs that leave within the same instant could both pass the revision check and the later write would win. That window was not measured. It is the same check that browsers without the API already rely on.

Only Chrome ran. The no-locks condition hides the API in Chrome and is not a different engine. Freezing is a lifecycle emulation, not a phone discarding a background tab. Three trials per cell is enough for an all-or-nothing effect and too few to bound a rare failure. A crash or power loss still loses everything since the last timed or action save, up to 30 seconds.

## VI. Conclusion and next experiment

A departing tab must write before its handler returns. Next, save shortly after each accepted player action and rerun the crash row. Success is the crash control keeping the pear in 3 of 3 trials without a frame-time change on the F3 display.

## References

[1] [Departure fixture](../tab-close.browser.mjs) and [save controls](../island-save.js)

[2] [Two-tab fixture](../tab-save.browser.mjs), [checkpoint fixture](../island-save.browser.mjs) and [experiment 106](#106--can-two-tabs-overwrite-the-same-island)

# 130 · Can eight koi feed without swimming through each other?

Runneth Over · 2027-01-01 · baseline 788a7d4, branch `claude/backlog-loop`

*AI record from simulation and one Chrome capture. Paul asked for the backlog to be implemented. Experiment 86 set the baseline.*

**Abstract—** Eight feeding koi overlapped fins in 165 of 208 sampled frames. A feeding ring with one place per fish, giving way, a sideways drift between near-touching fish and a bank rule for the tail's sweep cut that to 25 of 208, and cruising overlap from 736 to 74 of 992. No fin vertex crossed the waterline in 7,200 consecutive steps. The fish now slide sideways a little, and the 2.6-second feeding often ends before the ring is complete.

**Index Terms—** Steering, crowding, containment, koi.

## I. Objective

The backlog asked for better spacing in crowded feeding turns, with fin clearance checked separately from center containment. Success means fewer feeding frames with projected fin overlap than experiment 86 recorded, no fin past the waterline, and no change to meals or saved fields.

## II. Equipment and materials

| Item and version | Role | Relevant configuration |
|---|---|---|
| Node 26.15.1, three 0.180.0 | Headless model and posed fins | `school()` start, 60 steps a second |
| [`koi-crowd.test.mjs`](../koi-crowd.test.mjs) | Measurement and limits | 120 s, feeding 2.6 s in every 15 s, every sixth step |
| [`island-batch.test.mjs`](../island-batch.test.mjs) | Independent copy of the experiment 86 measure | Unchanged |
| Chrome 159 at 1280 × 800, Vite on port 4273 | One pond capture | [`koi.browser.mjs`](../koi.browser.mjs) |

## III. Procedure

### A. Establish the baseline

1. Pose each fish, project its eight fin triangles onto the pond plane and count frames in which any two fish overlap. Count separately any fin vertex outside the shoreline, and how far.
2. On the unchanged model, two, four and eight fish overlapped in 2, 56 and 165 of 208 feeding frames, matching experiment 86. The same measure while cruising gave 15, 173 and 736 of 992. The closest pair of centers came within 0.071 units. No fin crossed the shore.

Every feeding fish steered for a point within 1.25 units of the food and kept swimming, so eight bodies about 1.8 long circled one spot. Cruising was already crowded, so each feeding began with fish overlapped.

### B. Change one condition at a time

3. **Ring.** Give each fish a place on an ellipse around the food, spaced evenly by arc length and assigned in the fish's current order around the food. Nothing is stored, so saves are unchanged. Eight fish: 136 of 208. The fish reached their places but circled them.
4. **Park and pivot.** A fish moves only along its nose. Advance as far as that closes the gap, then turn the nose to the food. Top views showed a clean ring in the first feeding, yet 139 of 208. Later feedings ran out of time and pairs still crossed.
5. **Wider ring, spread heads, give way.** About 113 of 208.
6. **Sideways drift.** Fish closer than 1.65 drift apart without turning. Eight fish fell to 19 to 25 frames, but fin tips now passed the bank by up to 0.088 units. Tracing showed the tail's side sweep at the two inlet points, where the shore turns inward.
7. **Bank rule.** Measure depth under the nose, the tail and both ends of its sweep. Ease the fish toward open water when that depth is small, and refuse a step, drift or turn that makes it worse.

### C. Verify

8. `node koi-crowd.test.mjs` runs two to eight fish for 120 s, then eight fish at every step. `node island-batch.test.mjs` repeats the experiment 86 measure with its own code. `node swimming.test.mjs` keeps the center, turn-rate, step and travel limits.
9. Ten-minute runs for two to eight fish, and `CAPTURE=… GAME_URL=http://127.0.0.1:4273/ node koi.browser.mjs`, which picks six pears, feeds six and captures the pond.

## IV. Results

**TABLE I. Frames with projected fin overlap, 120 s, every sixth step**

| Fish | Feeding before | Feeding after | Cruising before | Cruising after | Closest centers after |
|---|---|---|---|---|---|
| 2 | 2 / 208 | 0 / 208 | 15 / 992 | 0 / 992 | 1.478 |
| 4 | 56 / 208 | 1 / 208 | 173 / 992 | 8 / 992 | 1.118 |
| 6 | not run | 11 / 208 | not run | 10 / 992 | 1.102 |
| 8 | 165 / 208 | 25 / 208 | 736 / 992 | 74 / 992 | 0.858 |

Eight fish at every step of 120 s: 161 of 1,248 feeding frames and 428 of 5,952 cruising frames overlapped, and no fin vertex left the water. Over ten minutes eight fish overlapped in 153 of 1,040 feeding frames and no run from two to eight fish put a fin ashore. The independent batch test reported 0, 1 and 25 for two, four and eight fish. Least distance traveled in 120 s went from 137.5, 120.6 and 98.3 to 129.5, 108.3 and 91.6 for two, four and eight fish.

![Eight koi gathered around the middle of the fish pond, none lying across another](130-koi-ring.png)

*Fig. 1. The pond about 2.4 seconds after the sixth pear. Eight koi hold separate places around the food. Six feedings in quick succession restarted the ring, so it is not yet even.*

## V. Discussion and limitations

The ring alone changed little. Most of the gain came from letting near-touching fish drift apart, which also thinned the cruising school that each feeding starts from. The cost is sideways motion: with eight fish the mean is 0.25 units a second and 41 percent of fish-steps exceed 0.25. No person has judged whether that reads as a koi sculling or as sliding.

The bank finding answers the second half of the backlog item. Center containment keeps a fish's middle 1.03 inside the shore, but the tail reaches 1.16 and sweeps 0.45 to the side. The earlier model never crossed because its fish never stopped or drifted. Once they could, fins crossed at the inlet until the tail's sweep was checked directly.

The model is deterministic from one starting school, so these are single trajectories per fish count, and small rule changes moved the eight-fish count between 19 and 30. Overlap is a view from above, not a collision in depth. The test limits are loose on purpose: 45 feeding and 120 cruising frames for eight fish. Meal counts, the ledger and the save format did not change.

## VI. Conclusion and next experiment

Spacing improved by a factor of six for eight fish and fins stay in the water. Next compare the 2.6-second feeding window with 4 seconds. Success is at least seven of eight fish within 0.3 of their place and 20 degrees of the food at the end of four of five feedings.

## References

[1] [Swimming model](../swimming.js) and [koi geometry](../koi.js)

[2] [Crowding test](../koi-crowd.test.mjs), [batch test](../island-batch.test.mjs) and [pond fixture](../koi.browser.mjs)

[3] [Experiment 86](#86--which-of-six-island-checks-reveal-a-problem)

# 131 · Can walkers take turns past a handcart that closes one lane?

Runneth Over · 2027-01-01 · baseline 788a7d4, branch `claude/backlog-loop`

*AI record from a headless model. Paul asked for the backlog to be implemented. No game screen exists for this trial.*

**Abstract—** District walkers keep apart because each direction has its own lane. A handcart closing one lane for 30 to 120 seconds removes that guarantee. With no rule, walkers met head-on in all 180 schedules. With permits for the open lane, granted to one direction at a time in groups of four, the nearest pair stayed 0.79 apart, the longest wait fell from 119.8 to 46.9 seconds against waiting for the cart to leave, and every walker was back on the timetable within 48.4 seconds. The trial is not wired into the game.

**Index Terms—** Pedestrian yielding, shared lane, mutual exclusion, timetable recovery.

## I. Objective

The backlog asked for a check of automatic yielding at a temporarily blocked district lane. Success means that in every schedule no two walkers come within a coat width plus 0.05, all 32 walkers of the ring return to their closed-form timetable so saves and the existing walk still hold, and waiting is shorter than standing until the cart leaves.

## II. Equipment and materials

| Item and version | Role | Relevant configuration |
|---|---|---|
| Node 26.15.1 | Headless model | 60 steps a second |
| [`lane-yield.js`](../lane-yield.js) | Trial | One ring, 16 walkers each way, one cart |
| [`lane-yield.test.mjs`](../lane-yield.test.mjs) | Batch and limits | `FULL=1` for 180 schedules per rule, 40 by default |
| [`street-walk.js`](../street-walk.js), [`districts.js`](../districts.js) | Timetable and ring geometry | Lanes 0.43 either side of center, coat 0.66 |

## III. Procedure

### A. Establish the baseline

1. Each walker follows a fixed timetable around the ring. The trial keeps that timetable as the plan and lets a walker fall behind it, never ahead. A walker behind plan hurries at 1.5 times its pace and stays 0.15 radians behind the one in front.
2. The cart takes 0.18 radians of one lane. It is set down only when nobody in that lane is on the approach. Walkers in the closed lane cross to the open lane over 0.17 radians, pass, and cross back. That shared stretch is 0.62 radians, about 4.5 units.
3. With no rule (`barge`), closed-lane walkers enter the open lane whenever they arrive. Two walkers occupied the same point in all 180 schedules. Waiting for the cart to leave (`wait`) never clashes, but one walker stood for 119.8 seconds and the ring took 239.6 seconds to regain its timetable.

By the timetable's group offsets a walker meets an oncoming one every 1 to 3.4 seconds, and borrowing the open lane takes about 6 at a normal pace. No gap in the oncoming lane is long enough, so the open lane has to be shared by turns rather than by gaps.

### B. Change one condition

4. A walker asks for a permit 0.04 radians before the shared stretch. It is refused while a walker from the other direction holds one. A direction keeps its turn until it has admitted its limit while the other side is waiting. Limits of 1, 4, 8 and none were compared.
5. First failure: two walkers from opposite directions asked in the same step and both entered, because the permit counted walkers already inside. The permit is now held from the moment it is granted.
6. Second failure: with one per turn, 21 of 180 schedules brought a returning walker within 0.61 to 0.68 of the first walker waiting on the other side. Walkers had been asking only as they crossed into the stretch, so they waited on its edge. They now ask and wait a short step back.

### C. Verify

7. `FULL=1 node lane-yield.test.mjs` runs five rings, either lane, six cart positions and stays of 30, 60 and 120 seconds under each rule. It requires every schedule to regain the timetable, no pair within a coat width for every rule but `barge`, and the nearest pair, less 0.038 for motion between steps, to exceed 0.71.
8. `node street-walk.test.mjs` and `node pedestrian-spacing.test.mjs` passed with the lane width now exported.

## IV. Results

**TABLE I. 180 schedules per rule**

| Rule | Head-on schedules | Nearest pair | Longest wait, s | Mean wait per walker, s | Longest line | Timetable regained within, s |
|---|---|---|---|---|---|---|
| No rule | 180 | 0.00 | 0.0 | 0.0 | 0 | 6.2 |
| Wait for the cart to leave | 0 | 0.82 | 119.8 | 26.6 | 16 | 239.6 |
| One per turn | 0 | 0.79 | 84.3 | 33.7 | 13 | 152.5 |
| Four per turn | 0 | 0.79 | 46.9 | 9.0 | 12 | 48.4 |
| Eight per turn | 0 | 0.79 | 49.2 | 9.3 | 13 | 57.6 |
| No limit | 0 | 0.79 | 45.2 | 9.3 | 12 | 48.4 |

![Top view of the Firehouse ring with a handcart in the outer lane, four walkers passing it in the inner lane and a line of oncoming walkers waiting](131-turns.png)

*Fig. 1. A diagram drawn from the model at 36.5 seconds, not a game screen, because the trial has no view yet. Four closed-lane walkers borrow the open lane while six oncoming walkers wait for their turn.*

## V. Discussion and limitations

Strict alternation is worse than doing nothing: its mean wait of 33.7 seconds exceeds the 26.6 of simply waiting, because the shared stretch empties between every pair. Groups of four match how the residents already walk, four to a group, and cost little against no limit. Four per turn also bounds how long the other side can be kept, which no limit does not.

Every schedule regained the timetable, so the existing closed-form walk and saved shift clock remain valid once the cart has gone. During the stay and the recovery, positions depend on history. A save in that interval would need the cart, each walker's lag and the permits, and none of that exists yet.

The model is one-dimensional along the ring with a fixed lane-change shape. Feet, steps at raised slabs, house-call visitors, the steward, the courier and the coach are not in it. The cart sits where it is put, including beside doors and wells. The line count includes only closed-lane walkers. The trial uses one cart and measures no case with two.

## VI. Conclusion and next experiment

Turn-taking in groups of four is safe in this model and halves the worst wait. Next, place the cart on the Firehouse ring in the game as a watchable trial. Success is a Chrome capture of the line and the pass, the pedestrian spacing check passing on the drawn positions including feet, and a reload during the stay restoring the same line.

## References

[1] [Trial model](../lane-yield.js) and [batch](../lane-yield.test.mjs)

[2] [Street timetable](../street-walk.js), [spacing check](../pedestrian-spacing.test.mjs) and [experiment 120](#120--who-eats-and-can-groups-pass-on-town-streets)
