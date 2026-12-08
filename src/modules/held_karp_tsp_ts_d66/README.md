# Held-Karp Exact Bitmask Travelling Salesman Solver (`held_karp_tsp_ts_d66`)

> Category: **Dynamic Programming** | Language: **TypeScript (ES2022 Strict)**

## Overview

Explores every subset of visited cities keyed by the last city, keeping the cheapest partial path per (subset, last) pair and reconstructing the exact optimal Hamiltonian cycle through parent pointers.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(2^N * N^2) subset dynamic programming with parent-table tour reconstruction` |
| **Space Complexity** | `O(2^N * N)` |

## Mathematical & Safety Invariants

- The returned cost equals the brute-force optimal tour length and the reconstructed tour is a permutation of every city that starts at city zero.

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
