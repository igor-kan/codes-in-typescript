# Disjoint Sparse Table Range Minimum Query in TypeScript (`sparse_table_min_ts_d68`)

> Category: **Range Queries** | Language: **TypeScript (ES2022 Strict)**

## Overview

Precomputes doubling interval-minimum levels in Int32Array storage so every range minimum is a constant-time comparison of two overlapping power-of-two blocks covering the query.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N log N) construction with O(1) two-block queries` |
| **Space Complexity** | `O(N log N) typed-array levels` |

## Mathematical & Safety Invariants

- Every query equals the linear scan minimum of the same range.
- Level k covers windows of exactly 2^k elements.
- Single-element queries return the element unchanged.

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
