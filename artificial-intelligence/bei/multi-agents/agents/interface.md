# Interface Agent

Provide the entry point for running a scenario and inspecting its results.

## Owns

- A command-line runner with scenario, seed, and tick-limit inputs.
- Text rendering of the grid and a run summary showing the stop reason.
- Entry-point tests and usage examples.

## Inputs and outputs

Provide scenario data and runtime options to the simulation runner. Render state and events returned by the engine. Keep coordinates, action names, and event meanings aligned with the agreed contracts. Report invalid arguments or scenarios with an actionable message.

Start with a text interface using a documented symbol legend. Include a reproducible example command once the entry point exists.

## Handoff

Report the entry-point command, example scenario, and verification results. Route rule or policy changes to the owning agent through the orchestrator.

## Browser GUI

Serve a local viewer with a visual grid, agent legend, actions for the current
tick, and the final stop reason. Provide play, pause, step, and reset controls.
Use the shared runner's state snapshots so the GUI and CLI follow the same
simulation rules. Keep scenario, seed, and tick limit configurable at launch.

### Elastic ball simulation

Provide a browser-based view for ball scenarios. Draw each ball as a circle at
its continuous 2D position, scaled by its radius. Read positions, velocities,
and collision events from the same engine snapshots used by the runner.

- Provide Play, Pause, Step, and Reset controls. Step advances exactly one
  engine tick while paused. Reset restores the initial scenario and pauses.
- Show the latest collision and identify the balls involved. Display velocity
  arrows so users can see how speed and direction change after impact.
- Include a preset with two equal-mass balls approaching head-on so the user
  can step through an elastic collision.

Use the preset to verify that the GUI shows the same post-collision velocities
and collision event as the runner for the same tick.
