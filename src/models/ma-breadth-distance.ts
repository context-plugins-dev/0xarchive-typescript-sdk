import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Quartiles of price / average - 1 over the eligible perps, to 6 decimals, linear interpolation.
 * Each is null when nothing is eligible, never 0.
 */
export type MaBreadthDistance = {
  p25: number | null;
  median: number | null;
  p75: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maBreadthDistanceSchema: Schema<MaBreadthDistance> = s.object<MaBreadthDistance>(
  {
    p25: s.nullable(s.float64()),
    median: s.nullable(s.float64()),
    p75: s.nullable(s.float64()),
  },
  { additionalProperties: s.json() },
);
