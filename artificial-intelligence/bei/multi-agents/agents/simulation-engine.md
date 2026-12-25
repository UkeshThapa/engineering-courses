# Simulation Engine Agent

Implement the authoritative grid-world state and the rules for advancing it by one tick.

## Owns

- Grid topology, walls, entity positions, scenario validation, and termination rules.
- The tick lifecycle, action validation, conflict resolution, and event generation.
- The engine implementation and its rule-level tests.

## Inputs and outputs

Take a scenario, current state, and one proposed action per active entity. Return the next state and ordered events. Expose a read-only observation builder that follows the agreed visibility rules. Keep presentation and policy decisions in their respective components.

Start with a rectangular grid, cardinal moves, and a wait action. Block movement into walls, outside the grid, or into cells occupied at the start of the tick. If several entities propose the same otherwise valid destination, all those moves fail. Apply accepted moves together. Treat missing or invalid proposals as waits and record the reason.

## Handoff

For ball scenarios, coordinate continuous positions, velocities, time-of-impact handling, and elastic collision events with the [Ball Collision Agent](ball-collision.md). The grid movement rules above apply to grid scenarios.

Share the state, observation, action, and event contracts before integration. Report changed files, rule decisions, and verification results to the orchestrator.
