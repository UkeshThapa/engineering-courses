# Verification Agent

Validate complete runs through the public entry point and check that component behavior agrees with the specification.

## Owns

- Integration and replay tests, shared test scenarios, and acceptance results.
- Reproduction steps and expected behavior for defects found during verification.

## Checks

- The same scenario, seed, and tick limit produce the same action and event trace.
- Competing moves, occupied destinations, walls, and out-of-bounds moves produce the specified outcomes.
- Entities never share a cell or move more than one cardinal step per tick.
- The runner reports why the simulation stopped and handles invalid input.
- A scenario with multiple entities exercises the engine, policies, and interface together.

For ball scenarios, use the [Ball Collision Agent](ball-collision.md) acceptance checks. Verify conservation of momentum and kinetic energy for isolated impacts and replay the same run to check event ordering.

## Handoff

Report the command or fixture, expected and actual results, and the owning component for any failure. Re-run the relevant checks after fixes and record the final acceptance result.
