import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Freshness state for one Hyperliquid Spot data type. */
export type SpotFreshnessBucket = {
  /** Measured lag in milliseconds when available. */
  lagMs?: number | null;
  /** Most recent update timestamp when available. */
  lastUpdated?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFreshnessBucketSchema: Schema<SpotFreshnessBucket> = s.object<SpotFreshnessBucket>(
  {
    lagMs: s.optionalNullable(s.int()),
    lastUpdated: s.optionalNullable(s.dateTime()),
    _keysMap: {
      lagMs: "lag_ms",
      lastUpdated: "last_updated",
    },
  },
  { additionalProperties: s.json() },
);
