export interface Fraction {
  readonly numerator: number;
  readonly denominator: number;
}

export interface ContinuedFraction {
  readonly coefficients: readonly number[];
  readonly fraction: Fraction;
}

export const MODULE_SLUG = "continued_fraction_ts_d72" as const;
