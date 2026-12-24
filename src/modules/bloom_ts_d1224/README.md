# Compact Double-Hashing Bloom Filter with Zero False Negatives (`bloom_ts_d1224`)

> Category: **Probabilistic Membership** | Language: **TypeScript (ES2022 Strict)**

## Overview

Tracks approximate string membership using dual FNV-1a / Murmur-style hash combinations.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(K) bit probes inside Uint32Array bitset` |
| **Space Complexity** | `O(M) 32-bit words` |

## Mathematical & Safety Invariants

- Zero false negatives across all inserted strings.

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
