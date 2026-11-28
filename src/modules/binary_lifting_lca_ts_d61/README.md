# Binary-Lifting Lowest Common Ancestor & Tree Distance Oracle (`binary_lifting_lca_ts_d61`)

> Category: **Trees & LCA** | Language: **TypeScript (ES2022 Strict)**

## Overview

Precomputes doubling ancestor tables from a rooted tree so lowest common ancestors and edge-count distances answer in logarithmic time.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) sparse ancestor table + O(log N) LCA query` |
| **Space Complexity** | `O(N log N)` |

## Mathematical & Safety Invariants

- distance(u, v) equals depth[u] + depth[v] - 2 * depth[lca(u, v)].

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
