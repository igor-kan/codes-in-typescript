export interface TwoSatResult {
  readonly satisfiable: boolean;
  readonly assignment: Int8Array;
}

export const MODULE_SLUG = "two_sat_solver_ts_d64" as const;
