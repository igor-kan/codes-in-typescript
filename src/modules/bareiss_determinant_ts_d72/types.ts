export interface DeterminantResult {
  readonly value: number;
  readonly singular: boolean;
  readonly pivotSwaps: number;
  readonly size: number;
}

export const MODULE_SLUG = "bareiss_determinant_ts_d72" as const;
