# Non-Negative Weighted Graph Dijkstra Shortest Paths (`dijkstra_ts_d1224`)

> Category: **Shortest Paths** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes single-source shortest path distances across directed graphs with non-negative weights.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O((V + E) log V) priority frontier relaxation` |
| **Space Complexity** | `O(V + E)` |

## Mathematical & Safety Invariants

- Satisfies triangle inequality dist[v] <= dist[u] + w across reachable nodes.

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
