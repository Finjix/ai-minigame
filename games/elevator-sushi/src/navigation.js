import { dist, turnTo } from '../../../shared/playable/util.js';
import * as nav from '../../../shared/playable/pathfinding.js';
import { L } from './config.js';

const downstairs = [...L.blocks, L.beltBlock];
const obstacles = actor => actor.floor ? (actor.belt ? downstairs : L.blocks) : L.upperBlocks;
const bounds = actor => actor.floor ? L.floor : L.upper;

export function moveChar(actor, vx, vz, dt) {
  nav.walk(actor.p, vx * dt, vz * dt, obstacles(actor), bounds(actor));
}

export function route(actor, to) {
  return nav.route(actor.p, to, obstacles(actor), bounds(actor));
}

export function steer(actor, points, speed, dt) {
  const p = actor.p, q = points[0], d = dist(p, q);
  if (d < 1e-6 || (points.length === 1 && d < .065)) return;
  const angle = Math.atan2(q[0] - p[0], q[1] - p[1]);
  actor.heading = turnTo(actor.heading, angle, Math.min(1, dt * 13));
  const k = Math.min(speed / d, 1 / dt);
  moveChar(actor, (q[0] - p[0]) * k, (q[1] - p[1]) * k, dt);
}
