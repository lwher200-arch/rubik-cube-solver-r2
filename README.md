# Rubik's Cube Solver — two-phase, node-budgeted

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/lwher200-arch/rubik-cube-solver-r2/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/lwher200-arch/rubik-cube-solver-r2/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A solver for the make.fun Rubik's cube bounty: Kociemba's two-phase
algorithm over a cubie model, with move tables and pruning tables built
at startup from the cube model itself.

- Phase 1 drives the cube into the subgroup G1 (oriented cubies, middle
  edges home); phase 2 finishes inside G1's moves. Both are
  iterative-deepening searches pruned by distance tables, trying the
  moves that get closest first.
- Each cube is solved forwards and backwards — the inverse position's
  solution, read in reverse with each turn undone, often beats the
  forward line.
- The search budget is counted in nodes, never in wall time, so two
  runs write byte-identical output. One node pool serves the whole set
  of ten; nodes an easy cube leaves unspent roll over to harder ones.

Run it the way the bounty does:

```
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Files: `main.ts` (entry), `cube.mjs` (cubie model, facelet parsing,
inverse), `twophase.mjs` (coordinates, tables, the search). MIT licensed.
