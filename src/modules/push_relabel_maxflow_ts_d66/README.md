# FIFO Push-Relabel Preflow Maximum Flow Engine (`push_relabel_maxflow_ts_d66`)

> Category: **Network Flow** | Language: **TypeScript (ES2022 Strict)**

## Overview

Maintains a preflow with distance labels on the residual network, repeatedly discharging the oldest active vertex by admissible pushes and relabelling it when no admissible residual edge remains.

## Complexity Guarantees

| Metric | Asymptotic Bound |
| :--- | :--- |
| **Time Complexity** | `O(V^3) push-relabel preflow with FIFO active queue and relabelling` |
| **Space Complexity** | `O(V + E)` |

## Mathematical & Safety Invariants

- The final sink excess equals the maximum s-t flow and never exceeds the total capacity leaving the source.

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
