# A* Manhattan Heuristic Grid Pathfinder with Binary Heap (`astar_grid_ts_d62`)

> Category: **Shortest Paths** | Language: **TypeScript (ES2022 Strict)**

## Overview

Explores a four-neighbour obstacle grid with an admissible Manhattan heuristic and a binary min-heap open list, reconstructing a shortest Manhattan-length path or reporting unreachability.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V log V + E) A* expansion with an admissible Manhattan grid heuristic` |
| **Space Complexity** | `O(V)` |

## Mathematical & Safety Invariants

- Returned cost equals the path edge count and never falls below the Manhattan distance.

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
