export interface CronFields {
  readonly minute: number;
  readonly hour: number;
  readonly dom: number;
  readonly month: number;
  readonly dow: number;
}

export const MODULE_SLUG = "cron_match_ts_d1223" as const;
