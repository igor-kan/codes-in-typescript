export interface Lz78Token {
  readonly index: number;
  readonly next: string;
}

export interface Lz78Stats {
  readonly tokens: number;
  readonly inputLength: number;
}

export const MODULE_SLUG = "lz78_codec_ts_d64" as const;
