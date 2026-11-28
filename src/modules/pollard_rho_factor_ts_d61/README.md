# Pollard-Rho Integer Factorization with Deterministic Miller-Rabin Primality (`pollard_rho_factor_ts_d61`)

> Category: **Number Theory** | Language: **TypeScript (ES2022 Strict)**

## Overview

Splits arbitrary positive 64-bit integers into prime factors by combining a deterministic Miller-Rabin primality oracle with Pollard-Rho cycle finding and Brent-free Floyd pointer doubling.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N^(1/4)) expected Pollard-Rho splitting with O(log^3 N) witness exponents` |
| **Space Complexity** | `O(log N)` |

## Mathematical & Safety Invariants

- The product of the returned prime factors reconstructs the input exactly and every factor passes deterministic primality testing.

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
