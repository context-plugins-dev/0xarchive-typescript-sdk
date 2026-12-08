import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationLevelBucketSchema, type LiquidationLevelBucket } from "./liquidation-level-bucket.js";
import {
  source0XarchiveHip3LiquidationsApiSchema,
  type Source0XarchiveHip3LiquidationsApi,
} from "./source0-xarchive-hip3-liquidations-api.js";

/**
 * Projected forced-liquidation levels computed from clearinghouse positions and margin state
 * (positions plus maintenance-margin tiers), aggregated into price buckets around the snapshot mark
 * price. Snapshots are computed roughly every 5 minutes; snapshot_ts identifies the snapshot
 * served.
 */
export type LiquidationLevelsData = {
  /** Mark price at the snapshot, center of the requested range. */
  midPrice: number;
  /**
   * UTC snapshot time the levels reflect. Treat snapshots older than 2 hours as stale. By default a
   * UTC string in `YYYY-MM-DD HH:MM:SS.mmm` form. With `0xArchive-Version: 2026-10-01` an RFC 3339
   * UTC string with millisecond precision, and `snapshot_ts_ms` carries the instant as Unix
   * milliseconds.
   */
  snapshotTs: string;
  /** With `0xArchive-Version: 2026-10-01` only: `snapshot_ts` as Unix milliseconds. */
  snapshotTsMs?: number;
  /** Hyperliquid block height the snapshot reflects. */
  blockNumber: number;
  /** Total long notional at risk across the whole book, not only the returned window. */
  totalLong: number;
  /** Total short notional at risk across the whole book. */
  totalShort: number;
  /**
   * Notional reported in totals but computed approximately or not assigned to a returned bucket.
   * For HIP-3, cross-margined exposure is reported here and excluded from buckets.
   */
  flaggedNotional: number;
  /**
   * Snapshot storage form used to answer the request. raw means query-time bins over stored
   * fine-grained levels; histogram means proportional re-binning of a retained base histogram.
   */
  source: Source0XarchiveHip3LiquidationsApi;
  /** Stored source-bin width in price units. Present only when source is histogram. */
  sourceBinWidth?: number;
  levels: LiquidationLevelBucket[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liquidationLevelsDataSchema: Schema<LiquidationLevelsData> = s.object<LiquidationLevelsData>(
  {
    midPrice: s.float64(),
    snapshotTs: s.string(),
    snapshotTsMs: s.optional(s.int()),
    blockNumber: s.int(),
    totalLong: s.float64(),
    totalShort: s.float64(),
    flaggedNotional: s.float64(),
    source: source0XarchiveHip3LiquidationsApiSchema,
    sourceBinWidth: s.optional(s.float64()),
    levels: s.array(s.lazy(() => liquidationLevelBucketSchema)),
    _keysMap: {
      midPrice: "mid_price",
      snapshotTs: "snapshot_ts",
      snapshotTsMs: "snapshot_ts_ms",
      blockNumber: "block_number",
      totalLong: "total_long",
      totalShort: "total_short",
      flaggedNotional: "flagged_notional",
      sourceBinWidth: "source_bin_width",
    },
  },
  { additionalProperties: s.json() },
);
