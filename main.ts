// Rubik's cube solver: Kociemba's two-phase algorithm, run until a node
// budget is spent, keeping the shortest solution found. Each cube is
// solved forwards and backwards (the inverse position), and the budget
// is one pool for the whole set: nodes an easy cube does not spend roll
// over to the harder ones after it.
//
//   mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The budget is counted in search nodes, never in wall time: the entry
// is executed twice and the two runs must write the same bytes, so the
// work is fixed, not cut off by a clock. The pool runs about half a
// minute for a set of ten on this machine, inside the 60-second wall,
// with room for a slower grader.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solveBoth } from './twophase.mjs';

const TOTAL_NODES = 500_000_000;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
const ids = readdirSync(I).sort();
let remaining = TOTAL_NODES;
ids.forEach((id, i) => {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const cubesLeft = ids.length - i;
  const budget = Math.min(remaining, Math.max(35_000_000, Math.floor((remaining / cubesLeft) * 1.4)));
  const { moves, nodes } = solveBoth(cube, { maxLength: MAX_LENGTH, nodes: budget });
  remaining -= nodes;
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
});
