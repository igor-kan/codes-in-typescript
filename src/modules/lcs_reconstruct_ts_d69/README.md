# Suffix-Table Longest Common Subsequence Reconstruction in TypeScript (`lcs_reconstruct_ts_d69`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes the longest common subsequence length with a backward-filled dynamic program over suffixes, then reconstructs one concrete subsequence in linear time by walking the table from the front.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N * M) suffix-table DP with linear backtrack` |
| **Space Complexity** | `O(N * M) integer matrix` |

## Mathematical & Safety Invariants

- The reconstructed text is a subsequence of both inputs.
- The reconstructed text length equals the reported optimal length.
- Either input being empty yields length zero and empty text.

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
