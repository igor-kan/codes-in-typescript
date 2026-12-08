# Jarvis March Gift-Wrapping Convex Hull Engine (`jarvis_march_hull_ts_d67`)

> Category: **Computational Geometry** | Language: **TypeScript (ES2022 Strict)**

## Overview

Wraps the point set by repeatedly choosing the most counter-clockwise successor of the current hull vertex, using the farthest collinear point so that straight hull edges are spanned exactly once.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(H * N) pivot selection with collinear farthest-point tie-breaking` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- The hull is convex and counter-clockwise, every input point lies inside or on it, and its doubled area matches an independent monotone-chain computation.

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
