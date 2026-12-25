import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createScenario, step } from './physics.mjs';

function ball(id, x, y, vx, vy = 0, mass = 1) {
  return { id, x, y, vx, vy, mass, radius: 10 };
}

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-7,
    `Expected ${actual} to be within 1e-7 of ${expected}`);
}

test('equal masses exchange velocities at a head-on impact', () => {
  const { balls, events } = step([
    ball('A', 100, 200, 40),
    ball('B', 140, 200, -20),
  ], 0.5);

  near(balls[0].vx, -20);
  near(balls[1].vx, 40);
  assert.equal(events.length, 1);
  near(events[0].time, 1 / 3);
  assert.deepEqual([...events[0].ids].sort(), ['A', 'B']);
});

test('oblique contact preserves tangential velocities', () => {
  const { balls, events } = step([
    ball('A', 100, 200, 30, 12),
    ball('B', 120, 200, -10, -8),
  ], 0.25);

  assert.equal(events.length, 1);
  near(balls[0].vx, -10);
  near(balls[1].vx, 30);
  near(balls[0].vy, 12);
  near(balls[1].vy, -8);
});

test('an isolated unequal-mass collision conserves momentum and energy', () => {
  const initial = [
    ball('A', 100, 200, 30, 12, 2),
    ball('B', 120, 200, -10, -8, 5),
  ];
  const { balls, events } = step(initial, 0.25);
  assert.equal(events.length, 1);

  const total = (state, quantity) =>
    state.reduce((sum, body) => sum + quantity(body), 0);
  const momentumX = ({ mass, vx }) => mass * vx;
  const momentumY = ({ mass, vy }) => mass * vy;
  const energy = ({ mass, vx, vy }) => mass * (vx ** 2 + vy ** 2) / 2;

  near(total(balls, momentumX), total(initial, momentumX));
  near(total(balls, momentumY), total(initial, momentumY));
  near(total(balls, energy), total(initial, energy));
});

test('fast balls collide even when they would cross within one tick', () => {
  const { balls, events } = step([
    ball('A', 200, 200, 1000),
    ball('B', 400, 200, -1000),
  ], 0.2);

  assert.equal(events.length, 1);
  near(events[0].time, 0.09);
  near(balls[0].x, 180);
  near(balls[1].x, 420);
});

test('touching balls moving apart receive no impulse', () => {
  const { balls, events } = step([
    ball('A', 100, 200, -10),
    ball('B', 120, 200, 10),
  ], 0.25);

  assert.equal(events.length, 0);
  near(balls[0].vx, -10);
  near(balls[1].vx, 10);
});

test('the GUI preset records collisions and replays deterministically', () => {
  function replay() {
    let balls = createScenario();
    const trace = [];
    for (let tick = 0; tick < 600; tick += 1) {
      const snapshot = step(balls, 1 / 60);
      trace.push(snapshot);
      balls = snapshot.balls;
    }
    return trace;
  }

  const trace = replay();
  assert.ok(trace.some(({ events }) => events.some(({ ids }) => ids.length === 2)));
  assert.deepEqual(trace, replay());
});
