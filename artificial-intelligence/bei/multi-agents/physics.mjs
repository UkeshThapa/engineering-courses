export const WIDTH = 800;
export const HEIGHT = 440;

const VELOCITY_TOLERANCE = 1e-9;

export function createScenario() {
  return [
    { id: "A", x: 230, y: 220, vx: 150, vy: 0, radius: 24, mass: 1 },
    { id: "B", x: 570, y: 220, vx: -150, vy: 0, radius: 24, mass: 1 },
  ];
}

function axisContactTime(position, velocity, radius, boundary) {
  if (velocity > VELOCITY_TOLERANCE) {
    return Math.max(0, (boundary - radius - position) / velocity);
  }
  if (velocity < -VELOCITY_TOLERANCE) {
    return Math.max(0, (radius - position) / velocity);
  }
  return Infinity;
}

function ballContactTime(first, second) {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const dvx = second.vx - first.vx;
  const dvy = second.vy - first.vy;
  const radius = first.radius + second.radius;
  const projection = dx * dvx + dy * dvy;

  if (projection >= -VELOCITY_TOLERANCE * radius) {
    return Infinity;
  }

  const speedSquared = dvx * dvx + dvy * dvy;
  const distanceTerm = dx * dx + dy * dy - radius * radius;
  const discriminant = projection * projection - speedSquared * distanceTerm;
  if (discriminant <= (VELOCITY_TOLERANCE * radius) ** 2) {
    return Infinity;
  }

  // Use the smaller root in a form that stays accurate near contact.
  return Math.max(0, distanceTerm / (-projection + Math.sqrt(discriminant)));
}

function nextContact(balls, remaining) {
  let contact;
  let earliest = remaining;
  const consider = (time, candidate) => {
    if (time <= remaining && (contact === undefined || time < earliest)) {
      earliest = time;
      contact = { ...candidate, time };
    }
  };

  for (let i = 0; i < balls.length; i += 1) {
    const first = balls[i];
    consider(axisContactTime(first.x, first.vx, first.radius, WIDTH), {
      first, position: "x", velocity: "vx", boundary: WIDTH,
    });
    consider(axisContactTime(first.y, first.vy, first.radius, HEIGHT), {
      first, position: "y", velocity: "vy", boundary: HEIGHT,
    });
    for (let j = i + 1; j < balls.length; j += 1) {
      const second = balls[j];
      consider(ballContactTime(first, second), { first, second });
    }
  }
  return contact;
}

function advance(balls, dt) {
  for (const ball of balls) {
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
  }
}

function bounceBalls(first, second) {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const distance = Math.hypot(dx, dy);
  const nx = dx / distance;
  const ny = dy / distance;
  const normalSpeed = (second.vx - first.vx) * nx + (second.vy - first.vy) * ny;
  const impulse = (-2 * normalSpeed) / (1 / first.mass + 1 / second.mass);
  first.vx -= (impulse / first.mass) * nx;
  first.vy -= (impulse / first.mass) * ny;
  second.vx += (impulse / second.mass) * nx;
  second.vy += (impulse / second.mass) * ny;
}

export function step(initialBalls, dt) {
  if (!Number.isFinite(dt) || dt < 0) {
    throw new RangeError("Tick duration must be finite and nonnegative.");
  }

  const balls = initialBalls.map(ball => ({ ...ball }));
  const events = [];
  if (dt === 0) {
    return { balls, events };
  }

  let remaining = dt;
  for (let contact = nextContact(balls, remaining); contact; contact = nextContact(balls, remaining)) {
    advance(balls, contact.time);
    remaining -= contact.time;
    const { first, second, position, velocity, boundary } = contact;
    if (second) {
      bounceBalls(first, second);
      events.push({ time: dt - remaining, ids: [first.id, second.id] });
    } else {
      first[position] = first[velocity] > 0 ? boundary - first.radius : first.radius;
      first[velocity] *= -1;
    }
  }
  advance(balls, remaining);
  return { balls, events };
}
