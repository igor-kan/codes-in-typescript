# Median-of-Three Hoare Quickselect in TypeScript (`quickselect_kth_ts_d69`)

> Category: **Selection** | Language: **TypeScript (ES2022 Strict)**

## Overview

Selects the k-th smallest array element in place with Hoare-style two-pointer partitioning and a median-of-three pivot, narrowing the active window until the rank is pinned.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `Expected O(N) in-place partition selection` |
| **Space Complexity** | `O(1) auxiliary storage` |

## Mathematical & Safety Invariants

- The selected value equals the fully sorted array at index k.
- The multiset of values is unchanged by selection.
- Out-of-range ranks are rejected.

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
