export interface VerhoeffResult {
  readonly digits: readonly number[];
  readonly checkDigit: number;
  readonly valid: boolean;
}

export const MODULE_SLUG = "verhoeff_checksum_ts_d73" as const;
