export interface FactorResult {
  readonly factors: readonly bigint[];
  readonly distinct: readonly bigint[];
}

export const MODULE_SLUG = "pollard_rho_factor_ts_d61" as const;
