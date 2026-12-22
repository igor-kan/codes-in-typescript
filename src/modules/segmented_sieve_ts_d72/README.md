# Segmented Sieve of Eratosthenes Prime Enumerator (`segmented_sieve_ts_d72`)

> Category: **Number Theory** | Language: **TypeScript (ES2022 Strict)**

## Overview

Enumerates all primes inside an arbitrary interval [low, high] by sieving with base primes up to the square root of the upper bound and counting primes below a bound in fixed chunks.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O((H - L + 1) log log H + sqrt(H) log log H) per segment` |
| **Space Complexity** | `O(H - L + 1 + sqrt(H)) marking memory` |

## Mathematical & Safety Invariants

- Every value returned by a segment is prime and no prime in range is missed.
- Splitting a range at any midpoint yields the same concatenated prime list.
- Prime counts match the sieve over the full range for tested bounds.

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
