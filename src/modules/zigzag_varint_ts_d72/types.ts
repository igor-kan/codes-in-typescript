export interface DecodedVarint {
  readonly value: number;
  readonly length: number;
}

export interface DecodedSigned {
  readonly value: number;
  readonly length: number;
}

export const MODULE_SLUG = "zigzag_varint_ts_d72" as const;
