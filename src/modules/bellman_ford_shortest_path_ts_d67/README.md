# Bellman-Ford Negative-Cycle Shortest Path Engine (`bellman_ford_shortest_path_ts_d67`)

> Category: **Shortest Paths** | Language: **TypeScript (ES2022 Strict)**

## Overview

Relaxes every directed edge V-1 times from a single source, then performs one verification sweep that flags any still-relaxable edge as a reachable negative cycle.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V * E) edge relaxation with an early-exit convergence round` |
| **Space Complexity** | `O(V)` |

## Mathematical & Safety Invariants

- Distances agree with an independent Floyd-Warshall oracle whenever no negative cycle is reachable, and the negative-cycle flag agrees exactly with the oracle.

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
