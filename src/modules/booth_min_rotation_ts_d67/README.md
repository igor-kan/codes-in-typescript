# Booth Lexicographically Minimal Rotation Engine (`booth_min_rotation_ts_d67`)

> Category: **String Algorithms** | Language: **TypeScript (ES2022 Strict)**

## Overview

Finds the lexicographically smallest cyclic rotation using Booth's algorithm, advancing two starting cursors by the length of any shared prefix comparison that loses.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) two-cursor Booth scan over the doubled string` |
| **Space Complexity** | `O(N)` |

## Mathematical & Safety Invariants

- The reported rotation equals the brute-force minimum over every cyclic shift and is exactly the slice of the input at the reported index.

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
