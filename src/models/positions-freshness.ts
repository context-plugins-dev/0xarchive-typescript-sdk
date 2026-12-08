import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Freshness of one positions product. */
export type PositionsFreshness = {
  /** `hyperliquid`, `lighter`, or `rh_lighter`. */
  venue: string;
  /** `core`, `hip3`, `lighter`, or `rh_lighter`. */
  product: string;
  /** Latest live snapshot. */
  liveSnapshotTs: Date | null;
  /** Age of the latest live snapshot in seconds. */
  liveAgeSeconds: number | null;
  /** True when the latest live snapshot is older than 12 minutes, or there is none. */
  stale: boolean;
  /** Quality of the latest live snapshot. */
  liveQuality: string | null;
  /** Latest committed hourly snapshot. */
  hourlySnapshotTs: Date | null;
  /** Every event before this instant is built into the change log and as-of state. */
  builtThrough: Date | null;
  /** Every event before this instant is final and will not be re-derived. */
  finalizedThrough: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionsFreshnessSchema: Schema<PositionsFreshness> = s.object<PositionsFreshness>(
  {
    venue: s.string(),
    product: s.string(),
    liveSnapshotTs: s.nullable(s.dateTime()),
    liveAgeSeconds: s.nullable(s.int()),
    stale: s.boolean(),
    liveQuality: s.nullable(s.string()),
    hourlySnapshotTs: s.nullable(s.dateTime()),
    builtThrough: s.nullable(s.dateTime()),
    finalizedThrough: s.nullable(s.dateTime()),
    _keysMap: {
      liveSnapshotTs: "live_snapshot_ts",
      liveAgeSeconds: "live_age_seconds",
      liveQuality: "live_quality",
      hourlySnapshotTs: "hourly_snapshot_ts",
      builtThrough: "built_through",
      finalizedThrough: "finalized_through",
    },
  },
  { additionalProperties: s.json() },
);
