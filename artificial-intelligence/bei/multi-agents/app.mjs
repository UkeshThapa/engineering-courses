import { createScenario, step } from './physics.mjs';

const arena = document.querySelector('#arena');
const context = arena.getContext('2d');
const playButton = document.querySelector('#play');
const pauseButton = document.querySelector('#pause');
const stepButton = document.querySelector('#step');
const resetButton = document.querySelector('#reset');
const timeOutput = document.querySelector('#time');
const collisionStatus = document.querySelector('#collision');

const tickDuration = 1 / 60;
const colors = ['#80e2ff', '#ffc477', '#d8a8ff'];

let balls = createScenario();
let elapsed = 0;
let accumulated = 0;
let frame = null;
let previousFrame = null;

function drawVelocity(ball) {
  const speed = Math.hypot(ball.vx, ball.vy);
  if (speed === 0) return;

  const dx = ball.vx / speed;
  const dy = ball.vy / speed;
  const start = ball.radius + 4;
  const end = start + Math.max(12, Math.min(speed * 0.24, 70));
  const x = ball.x + dx * end;
  const y = ball.y + dy * end;

  context.beginPath();
  context.moveTo(ball.x + dx * start, ball.y + dy * start);
  context.lineTo(x, y);
  context.lineTo(x - dx * 8 + dy * 5, y - dy * 8 - dx * 5);
  context.moveTo(x, y);
  context.lineTo(x - dx * 8 - dy * 5, y - dy * 8 + dx * 5);
  context.stroke();
}

function draw() {
  context.clearRect(0, 0, arena.width, arena.height);
  context.lineWidth = 2;
  context.font = 'bold 16px system-ui';
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  for (const [index, ball] of balls.entries()) {
    const color = colors[index % colors.length];
    context.fillStyle = color;
    context.strokeStyle = color;
    context.beginPath();
    context.arc(ball.x, ball.y, ball.radius, 0, 2 * Math.PI);
    context.fill();
    context.fillStyle = '#101828';
    context.fillText(String(ball.id), ball.x, ball.y, ball.radius * 1.6);
    drawVelocity(ball);
  }
  timeOutput.value = elapsed.toFixed(2) + ' s';
}

function advance() {
  const next = step(balls, tickDuration);
  balls = next.balls;

  const collision = next.events.filter(event => event.ids.length >= 2).at(-1);
  if (collision) {
    const contactTime = (elapsed + collision.time).toFixed(2);
    collisionStatus.textContent = 'Collision at ' + contactTime + ' s between balls ' + collision.ids.join(' and ') + '.';
  }
  elapsed += tickDuration;
}

function animate(timestamp) {
  if (previousFrame !== null) {
    accumulated += Math.min((timestamp - previousFrame) / 1000, 0.15);
  }
  previousFrame = timestamp;
  while (accumulated >= tickDuration) {
    advance();
    accumulated -= tickDuration;
  }
  draw();
  frame = requestAnimationFrame(animate);
}

function setPlaying(playing) {
  playButton.disabled = playing;
  pauseButton.disabled = !playing;
  stepButton.disabled = playing;
  if (playing) {
    frame = requestAnimationFrame(animate);
    return;
  }
  if (frame !== null) cancelAnimationFrame(frame);
  frame = null;
  previousFrame = null;
  accumulated = 0;
}

playButton.addEventListener('click', () => setPlaying(true));
pauseButton.addEventListener('click', () => setPlaying(false));
stepButton.addEventListener('click', () => {
  advance();
  draw();
});
resetButton.addEventListener('click', () => {
  setPlaying(false);
  balls = createScenario();
  elapsed = 0;
  collisionStatus.textContent = 'No collisions yet.';
  draw();
});

draw();
