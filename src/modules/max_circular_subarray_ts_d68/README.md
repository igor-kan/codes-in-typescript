# Bidirectional Kadane Maximum Circular Subarray in TypeScript (`max_circular_subarray_ts_d68`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Finds the best non-empty circular subarray by pairing the maximum linear Kadane window with the total sum minus the minimum linear window, rejecting the empty wrap-around candidate when every value is negative.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) simultaneous maximum and minimum Kadane scans` |
| **Space Complexity** | `O(1) auxiliary scalars` |

## Mathematical & Safety Invariants

- The result is never below the maximum single element.
- Wrap-around is chosen only when it strictly exceeds the best linear window.
- All-negative input never wraps and reports its largest element.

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
