# Recursive-Descent Precedence-Aware Arithmetic Expression Evaluator (`expr_eval_ts_d1223`)

> Category: **Parsing & Compilers** | Language: **TypeScript (ES2022 Strict)**

## Overview

Parses and evaluates parenthesized arithmetic expressions respecting unary minus and multiplicative/additive precedence without eval().

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(N) LL(1) single-pass expression evaluation` |
| **Space Complexity** | `O(depth) call stack` |

## Mathematical & Safety Invariants

- Evaluates nested operator precedence deterministically without dynamic code execution.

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
