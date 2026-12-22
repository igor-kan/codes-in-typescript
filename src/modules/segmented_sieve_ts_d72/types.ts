export interface PrimeSegment {
  readonly low: number;
  readonly high: number;
  readonly primes: readonly number[];
}

export interface PrimeCount {
  readonly bound: number;
  readonly count: number;
}

export const MODULE_SLUG = "segmented_sieve_ts_d72" as const;
