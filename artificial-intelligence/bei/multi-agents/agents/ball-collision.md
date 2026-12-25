# Ball Collision Agent

Implement and verify frictionless, perfectly elastic collisions between balls. Model each ball as a circle with a continuous 2D position, velocity, positive radius, and positive mass.

## Inputs and outputs

Use the ball states and the time remaining in the engine tick. Return the earliest ball contact and the updated velocities, with the time and ball IDs for the engine's event stream.

## Collision rules

- Find the earliest time within the remaining tick when two circles touch and are approaching. Advance to that time so fast balls cannot pass through each other between snapshots.
- Let `n` be the unit normal pointing from ball A to ball B, and let `s = (vB - vA) · n`. Apply an impulse only when `s < 0`.
- With coefficient of restitution 1, compute `j = -2s / (1/mA + 1/mB)`. Update `vA` to `vA - (j/mA)n` and `vB` to `vB + (j/mB)n`. The velocity components tangent to the contact stay unchanged.
- Recompute contacts as the engine advances through the rest of the tick. Coordinate simultaneous contact handling with the engine and verify that its event order is reproducible.

## Handoff

Agree with the Simulation Engine Agent on ball state, tick duration, and collision events. Provide snapshots and collision events to the [Interface Agent](interface.md#elastic-ball-simulation) for the browser GUI. Share test scenarios with the Verification Agent.

## Acceptance checks

- Equal-mass balls exchange velocities in a head-on collision.
- An oblique collision preserves each ball's tangential velocity.
- An isolated collision between unequal masses conserves total linear momentum and kinetic energy within numerical tolerance.
- Fast balls collide when contact occurs between tick snapshots.
- Touching balls that are already separating receive no impulse.
