export interface PolyPoint {
  readonly x: number;
  readonly y: number;
}

export interface Containment {
  readonly inside: boolean;
  readonly boundary: boolean;
}

export const MODULE_SLUG = "point_in_polygon_ray_ts_d68" as const;
