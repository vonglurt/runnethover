# The shepherd teaches the hand

**Design proposal.** The Deity Hand is the player's presence in the world. Husbandry is the work of caring for animals. Kinship is the bond that can grow through repeated care.

## The blocked trough

The shepherd notices a goat pacing beside a full trough. A hollow droplet appears. The shepherd rolls a stone out of the approach and sets it on a low wall. The goat chooses to drink. The droplet fills over the goat. A small matching ripple appears over the shepherd.

Pull back. A potter walks back and forth beside a full cistern. A fallen stone blocks the path. The same hollow droplet appears. Can the player work out what to do? After drinking, the potter might rest, return to the kiln or make a bowl for the trough. The player never selects the potter's next job.

## Five things to learn

| Cue | Shepherd sees | Deity Hand sees | Evidence of success |
|---|---|---|---|
| Drop | Goat cannot reach water | Potter cannot reach cistern | Someone actually drinks |
| Leaf | Sheep exhaust pasture | Workers lack meals | Hunger falls after eating |
| Moon | Horse lacks a quiet stall | Family sleeps beside busy mill | Uninterrupted rest increases |
| Open palm | Pony backs away from brush | Apprentice declines a lesson | Voluntary return after space |
| Spiral | Pony learns a turn | Potter learns a new shape | Independent repeat on a later day |

Use shape, movement and a short text label together. Inspection shows current need, reachable supply, obstacle, last outcome and who helped. At house scale count unmet needs. At workplace scale show travel time and missed breaks. At village scale show households with reliable access and voluntary festival attendance.

## Shared rule

Track hydration, nutrition, rest, familiarity and learned proficiency from 0 to 100 in prototype units. Preserve separate preferences and memories for each individual. Record each opportunity with actor, beneficiary, obstacle, tick and outcome. A cleared route creates an option. Only the beneficiary can complete it. Attribute feedback once per resolved need. Keep proficiency gains separate from gratitude.

```mermaid
sequenceDiagram
    participant Helper
    participant Ground
    participant Recipient
    participant Memory
    Helper->>Ground: Move stone to wall
    Ground-->>Recipient: Route available
    alt Thirsty and willing
        Recipient->>Ground: Reach water and drink
        Ground-->>Memory: Record relief and helper once
        Memory-->>Helper: Show filled drop
    else Satisfied or uneasy
        Recipient-->>Helper: Continue or step away
    end
```

## Terrain after the first test

Start with a grid of height, soil moisture, standing water, grass and stone occupancy. A furrow lowers one row and raises its bank by equal volume. Move water downhill using the old surface heights, cap total outgoing flow at available water and apply all transfers together. Count rainfall, drinking, infiltration and evaporation separately. Test a sealed basin before adding erosion. A stone wall can protect the path while drying the pasture below it.

## Test with five new players

Show the goat encounter once. Give no verbal hint at the cistern. Record first action, time to clear, whether the potter drank and the player's explanation. Keep the shared cue if four players solve it within 30 seconds and understand why clicking a full trough again earns nothing. If they refill it, distinguish a blocked route from an empty supply visually.

For the horse test, offer the brush, let the horse approach and stop when it withdraws. A later voluntary approach is the payoff. Let petting and grooming remain satisfying even for players who never ride.
