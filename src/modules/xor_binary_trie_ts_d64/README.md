# Binary-Trie Maximum XOR Pair and Partner Query Engine (`xor_binary_trie_ts_d64`)

> Category: **Bitwise Data Structures** | Language: **TypeScript (ES2022 Strict)**

## Overview

Stores non-negative integers in a shared binary trie so that greedy opposite-bit descent answers maximum-XOR partner queries and the global maximum-XOR pair across the stored multiset.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(B) per max-XOR query and O(N * B) construction over B-bit keys` |
| **Space Complexity** | `O(N * B)` |

## Mathematical & Safety Invariants

- Every max-XOR query equals the brute-force maximum XOR against the stored multiset and the global pair value is symmetric.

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
