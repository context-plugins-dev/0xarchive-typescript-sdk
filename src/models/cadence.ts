import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `event`: one row per exchange event. `snapshot`: periodic state. `sample`: periodic metric
 * readings. `interval`: buckets of the `interval` parameter. `reference`: catalog data.
 */
export const Cadence = {
  Event: "event",
  Snapshot: "snapshot",
  Sample: "sample",
  Interval: "interval",
  Reference: "reference",
} as const;
export type Cadence = (typeof Cadence)[keyof typeof Cadence] | (string & {});

export const cadenceSchema: EnumSchema<Cadence> = s.enumOf<Cadence>(Cadence);
