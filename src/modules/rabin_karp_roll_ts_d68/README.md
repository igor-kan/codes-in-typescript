# Rabin-Karp Polynomial Rolling Hash Matcher in TypeScript (`rabin_karp_roll_ts_d68`)

> Category: **String Algorithms** | Language: **TypeScript (ES2022 Strict)**

## Overview

Scans a text for every pattern occurrence using a 32-bit polynomial rolling hash, subtracting the outgoing character scaled by the highest base power and folding in the incoming character with Math.imul on each shift.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N + M) rolling hash window scan with equality verification` |
| **Space Complexity** | `O(N) match positions plus O(1) hash state` |

## Mathematical & Safety Invariants

- Every reported position indexes a substring identical to the pattern.
- The rolling window hash equals a from-scratch recomputation after every shift.
- Empty or overlong patterns yield no positions.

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
