# Two-SAT Implication-Graph Satisfiability Solver (`two_sat_solver_ts_d64`)

> Category: **Constraint Satisfiability** | Language: **TypeScript (ES2022 Strict)**

## Overview

Decides two-literal clause satisfiability by building the skew-symmetric implication graph, extracting strongly connected components, and assigning each variable from the condensation topological order.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V + E) Kosaraju component decomposition over 2N literal nodes` |
| **Space Complexity** | `O(V + E)` |

## Mathematical & Safety Invariants

- A formula is declared satisfiable exactly when no variable shares a component with its negation, and every returned assignment satisfies all clauses.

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
