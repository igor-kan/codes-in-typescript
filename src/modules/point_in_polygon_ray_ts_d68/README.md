# Even-Odd Ray Crossing Point-in-Polygon Classifier in TypeScript (`point_in_polygon_ray_ts_d68`)

> Category: **Computational Geometry** | Language: **TypeScript (ES2022 Strict)**

## Overview

Classifies a query point against a polygon by counting edge crossings of a rightward ray with a half-open vertex rule, reporting boundary membership separately through exact collinear on-segment tests.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V) crossing-number scan with boundary side tests` |
| **Space Complexity** | `O(1) auxiliary storage` |

## Mathematical & Safety Invariants

- Boundary points are always reported as inside with the boundary flag set.
- Classification is invariant under integer translation of both polygon and query.
- For an axis-aligned rectangle the classifier agrees with the strict bounding box.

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
