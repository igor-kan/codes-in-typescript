# Boyer-Moore-Horspool Substring Search Engine (`horspool_search_ts_d72`)

> Category: **String Matching** | Language: **TypeScript (ES2022 Strict)**

## Overview

Locates all occurrences of a pattern inside a text using a bad-character shift table built from the pattern prefix so mismatches skip multiple aligned positions at once.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N / M) average-case skip distance, O(N * M) worst case` |
| **Space Complexity** | `O(256) shift table plus output positions` |

## Mathematical & Safety Invariants

- Every reported occurrence matches the pattern at that offset.
- The set of reported offsets equals a naive left-to-right scan.
- An empty pattern is rejected with an error.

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
