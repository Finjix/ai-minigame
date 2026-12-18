import * as nav from '../../../shared/playable/pathfinding.js';

const AREA = [-6.8, 5.2, -4.72, 8.9];
export const walk = (p, dx, dz, blocks) => nav.walk(p, dx, dz, blocks, AREA);
export const route = (from, to, blocks) => nav.route(from, to, blocks, AREA);
