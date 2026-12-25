# Agent Behavior Agent

Implement the decision policies that control entities inside the simulation.

## Owns

- The policy interface, policy selection, and policy-level tests.
- Initial idle, seeded random, and goal-seeking policies.

## Inputs and outputs

Accept an observation and a policy-specific random source. Return one proposed action for the current tick. Use only the information exposed in the observation. Use a documented direction order when two choices score equally. For goal seeking, wait when no route is known under the policy's observation model.

The engine commits movements and resolves interactions. Keep policy state explicit if a policy needs memory, and reset it between runs.

## Handoff

Provide the policy catalog, any required scenario configuration, and test results. Coordinate changes to observations or legal actions with the Simulation Engine Agent through the orchestrator.
