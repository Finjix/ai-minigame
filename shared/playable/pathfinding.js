// area 和 blocks 内的矩形用 [xMin, xMax, zMin, zMax]。blocks 已计入角色半径，边线允许贴着走。手动和自动沿用同一套线段碰撞。
import { clamp, dist } from './util.js';

const EPS = 1e-7;
const inside = (x, z, blocks) => blocks.some(([l, r, n, s]) =>
  x > l + EPS && x < r - EPS && z > n + EPS && z < s - EPS);

// 新建筑可能罩住角色。枚举边线投影和交点，连两个矩形重叠的角落也能脱困。
function nearest([x, z], blocks, area) {
  x = clamp(x, area[0], area[1]);
  z = clamp(z, area[2], area[3]);
  if (!inside(x, z, blocks)) return [x, z];
  const xs = [x], zs = [z];
  for (const [l, r, n, s] of blocks) {
    xs.push(l, r);
    zs.push(n, s);
  }
  let best = Infinity, point;
  for (const a of xs) for (const b of zs) {
    if (a < area[0] || a > area[1] || b < area[2] || b > area[3] || inside(a, b, blocks)) continue;
    const d = (a - x) ** 2 + (b - z) ** 2;
    if (d < best) { best = d; point = [a, b]; }
  }
  return point;
}

// 求线段首次进入矩形内部的位置。只擦过拐角，或沿着边线走，都不算命中。
function hit([x, z], dx, dz, blocks) {
  let first = 1, axis = -1;
  for (const [l, r, n, s] of blocks) {
    if (!dx && (x <= l + EPS || x >= r - EPS)) continue;
    if (!dz && (z <= n + EPS || z >= s - EPS)) continue;
    const tx = dx ? ((dx > 0 ? l : r) - x) / dx : -Infinity;
    const tz = dz ? ((dz > 0 ? n : s) - z) / dz : -Infinity;
    const enter = Math.max(tx, tz, 0);
    if (enter >= first - EPS) continue;
    const endX = dx ? ((dx > 0 ? r : l) - x) / dx : Infinity;
    const endZ = dz ? ((dz > 0 ? s : n) - z) / dz : Infinity;
    if (enter >= Math.min(endX, endZ) - EPS) continue;
    first = enter;
    axis = tx > tz ? 0 : 1;
  }
  return axis < 0 ? null : { t: first, axis };
}

export function walk(p, dx, dz, blocks, area) {
  if (inside(p[0], p[1], blocks)) [p[0], p[1]] = nearest(p, blocks, area);
  dx = clamp(p[0] + dx, area[0], area[1]) - p[0];
  dz = clamp(p[1] + dz, area[2], area[3]) - p[1];
  // 第一次碰墙保留切向位移，第二次碰墙说明到了内角。
  for (let i = 0; i < 2 && (dx || dz); i++) {
    const wall = hit(p, dx, dz, blocks);
    const t = wall ? wall.t : 1;
    p[0] += dx * t;
    p[1] += dz * t;
    if (!wall) break;
    dx = wall.axis === 0 ? 0 : dx * (1 - t);
    dz = wall.axis === 1 ? 0 : dz * (1 - t);
  }
}

const clear = (a, b, blocks) => !hit(a, b[0] - a[0], b[1] - a[1], blocks);

// 参考水下巨木的拐角可见图。先在转弯时留出少许余量，窄道再退回真实边界。
function around(start, end, blocks, area, margin) {
  const points = [start, end];
  for (const [l, r, n, s] of blocks) {
    for (const x of [l - margin, r + margin]) for (const z of [n - margin, s + margin]) {
      if (x < area[0] || x > area[1] || z < area[2] || z > area[3] || inside(x, z, blocks)) continue;
      points.push([x, z]);
    }
  }
  const d = points.map(() => Infinity), prev = [], done = [];
  d[0] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < points.length; i++) {
      if (!done[i] && d[i] < (u < 0 ? Infinity : d[u])) u = i;
    }
    if (u < 0) return null;
    if (u === 1) break;
    done[u] = true;
    for (let v = 1; v < points.length; v++) {
      if (done[v]) continue;
      const cost = d[u] + dist(points[u], points[v]);
      if (cost >= d[v] || !clear(points[u], points[v], blocks)) continue;
      d[v] = cost;
      prev[v] = u;
    }
  }
  const path = [];
  for (let i = 1; i !== 0; i = prev[i]) path.unshift(points[i]);
  return path;
}

export function route(from, to, blocks, area) {
  const start = nearest(from, blocks, area), end = nearest(to, blocks, area);
  const path = clear(start, end, blocks) ? [end]
    : around(start, end, blocks, area, 0.1) || around(start, end, blocks, area, 0) || [start];
  if (dist(from, start) > EPS) path.unshift(start);
  return path;
}
