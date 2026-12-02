import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The smallest occurrence this type reports at all, below which nothing is detected. Null when the
 * type has no floor.
 */
export type CostFloor = {
  /** Metric the floor applies to. */
  metric: string;
  /** Lowest value still reported. */
  min: number;
  /** Unit of `min` when it is not the metric's own unit. */
  unit?: string;
  /** How the floor applies, when it needs saying. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costFloorSchema: Schema<CostFloor> = s.object<CostFloor>(
  {
    metric: s.string(),
    min: s.float64(),
    unit: s.optional(s.string()),
    note: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
