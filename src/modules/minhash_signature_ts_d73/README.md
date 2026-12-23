# MinHash Permutation Signature and Jaccard Estimator (`minhash_signature_ts_d73`)

> Category: **Probabilistic Similarity** | Language: **TypeScript (ES2022 Strict)**

## Overview

Computes bottom-hash MinHash signatures for token sets using seeded FNV-1a hashing, estimates Jaccard similarity from signature agreement, and compares against exact set Jaccard similarity.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(K * |S|) hash evaluations for signature size K and token set S` |
| **Space Complexity** | `O(K) signature storage` |

## Mathematical & Safety Invariants

- Identical token sets always produce identical MinHash signatures.
- Signature agreement ratio lies between zero and one and is symmetric.
- Exact Jaccard similarity is symmetric and equals one for identical non-empty sets.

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
