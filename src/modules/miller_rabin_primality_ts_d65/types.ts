export interface PrimalityReport {
  readonly value: bigint;
  readonly prime: boolean;
  readonly witnesses: number;
}

export const MODULE_SLUG = "miller_rabin_primality_ts_d65" as const;
