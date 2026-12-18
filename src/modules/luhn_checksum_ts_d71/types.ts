export interface LuhnResult {
  readonly valid: boolean;
  readonly checkDigit: number;
  readonly length: number;
}

export const MODULE_SLUG = "luhn_checksum_ts_d71" as const;
