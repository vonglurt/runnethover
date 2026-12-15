# Technical decision 01 · One simulation, two views

Commit to Rust, Cargo.lock and Make for the model. Start the browser view with Rust compiled to WebAssembly via wasm-bindgen, a thin JavaScript input shell and Three.js WebGPURenderer. Bundle pinned packages locally with Vite and npm ci. Serve static output. Keep the CLI as the replay and profiling harness. Defer a native wgpu renderer until a measured bottleneck or native deployment warrants a second backend. Direct wgpu offers control over compute and batching but would put picking, materials and scene tooling on the first milestone.

The initial executable combines rules and CLI in one file. The diagrams describe the proposed extraction. Keep browser handles, wall time and GPU resources outside the model.

## Domain UML

```mermaid
classDiagram
    class World {
      +tick
      +step(commands)
      +snapshot()
    }
    class Resident {
      +energy
      +curiosity
      +choose()
    }
    class Skill {
      +practice
      +efficiency
    }
    class FruitLot {
      +origin
      +owner
      +count
    }
    class Memory {
      +causeId
      +trustDelta
    }
    class Lantern {
      +makerId
      +motif
    }
    World "1" *-- "*" Resident
    World "1" *-- "*" FruitLot
    World "1" *-- "*" Lantern
    Resident "1" *-- "*" Skill
    Resident "1" *-- "*" Memory
    Resident --> Lantern : creates
    Memory --> FruitLot : recalls
```

## One gesture

```mermaid
sequenceDiagram
    actor Player
    participant Hand
    participant World
    participant Sol
    participant View
    Player->>Hand: Sweep tree and release over basket
    Hand->>View: Preview destination
    Hand->>World: Offer tree ID and tick
    alt Fruit still ripe
        World->>World: Transfer lot once
        Sol->>World: Claim meal when hungry
        World-->>Sol: Meal and giver identity
        Sol->>Sol: Remember and reconsider jobs
        Sol-->>World: Choose practice or gather
    else Already claimed
        World-->>Hand: Cancel stale offer
    end
    World-->>View: Snapshot and causal events
```

## Resident decisions

```mermaid
stateDiagram-v2
    [*] --> Evaluate
    Evaluate --> Seek : hungry
    Seek --> Eat : food available
    Seek --> Collapse : exhausted
    Collapse --> Eat : assisted
    Eat --> Evaluate
    Evaluate --> Gather : storage priority
    Evaluate --> Practice : inspired
    Evaluate --> Rest : no opportunity
    Gather --> Evaluate
    Rest --> Evaluate
    Practice --> Exhibit : work complete
    Practice --> Evaluate : unfinished
    Exhibit --> Evaluate
```

## Spatial contract

Use meters, Y up, one shared triangulated height field. Raycast from the camera through the pointer against objects and terrain, taking the nearest valid hit. Pin the drag anchor to its original world point. Separate a click from a drag at six CSS pixels. Capture the target on press. Escape and lost capture cancel. During a sweep, sample by distance and deduplicate tree IDs.

Hover the palm 0.35 m along the surface normal with a critically damped spring. The fingertip and shadow mark the exact hit. Residents move along walkable cells with slope limits and capsule separation. Released fruit falls at 9.81 m/s² with semi-implicit Euler, swept ground contact and low restitution. Use one authoritative ownership transfer on landing. Keep decorative particles outside the ledger.

Run movement at 60 fixed ticks per second, decisions every 480 ticks. Interpolate poses for display. Pause on hidden tabs and bound catch-up to five ticks per frame. Log commands by tick, sequence and target ID. Quantize hit coordinates. Verify equal end states at 30, 60 and 120 Hz display rates. Record snapshots in stable ID order.

## Build order and exit tests

1. Extract the model to a library. Replay the fixture through native and WASM builds and compare all 48 records.
2. Graybox the orchard with a palm and articulated fingers. Test pan, zoom, harvest and cancellation on mouse and trackpad. Double release must never duplicate fruit.
3. Animate the two residents and illuminate the bridge. Run the five-person test before adding another resource.
4. Profile 128 residents at 1080p on named Mac and Linux hardware. Target p95 frame time below 16.7 ms and simulation below 2 ms over 60 seconds after warmup. Record the GPU and active backend. These are targets, not benchmarks.
