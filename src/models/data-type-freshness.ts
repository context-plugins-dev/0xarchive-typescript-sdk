import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Freshness information for a single data type */
export type DataTypeFreshness = {
  /** When this data type was last updated for the coin */
  lastUpdated?: Date | null;
  /** Current lag in milliseconds between now and last update */
  lagMs?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTypeFreshnessSchema: Schema<DataTypeFreshness> = s.object<DataTypeFreshness>(
  {
    lastUpdated: s.optionalNullable(s.dateTime()),
    lagMs: s.optionalNullable(s.int()),
    _keysMap: {
      lastUpdated: "last_updated",
      lagMs: "lag_ms",
    },
  },
  { additionalProperties: s.json() },
);
