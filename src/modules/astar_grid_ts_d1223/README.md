# Manhattan-Heuristic A* Shortest Path Finder on 2D Obstacle Grids (`astar_grid_ts_d1223`)

> Category: **Pathfinding** | Language: **TypeScript (ES2022 Strict)**

## Overview

Finds optimal 4-connected shortest grid paths around blocked cells using admissible Manhattan distance heuristic.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(E log V) admissible f = g + h frontier expansion` |
| **Space Complexity** | `O(R * C)` |

## Mathematical & Safety Invariants

- Returned distance equals exact BFS shortest hop count on unweighted grids.

## Module Architecture

| File | Lifecycle Role |
| :--- | :--- |
| `types.ts` | Stage 01 |
| `errors.ts` | Stage 02 |
| `interface.ts` | Stage 03 |
| `core.ts` | Stage 04 |
| `validation.ts` | Stage 05 |
| `fast_path.ts` | Stage 06 |
| `concurrent.ts` | Stage 07 |
| `invariants.ts` | Stage 08 |
| `unit_tests.ts` | Stage 09 |
| `property_tests.ts` | Stage 10 |
| `benchmark.ts` | Stage 11 |
| `README.md` | Stage 12 |

## Verification & Execution Example

```text
tsc --strict --target ES2022 --module NodeNext --moduleResolution NodeNext *.ts --outDir /tmp/ts_build && node /tmp/ts_build/unit_tests.js
```

---
© 2026 Igor Kan
