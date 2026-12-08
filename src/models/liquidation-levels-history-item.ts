import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationLevelBucketSchema, type LiquidationLevelBucket } from "./liquidation-level-bucket.js";

/** One historical liquidation-levels snapshot. levels is omitted when summary=true. */
export type LiquidationLevelsHistoryItem = {
  /**
   * UTC snapshot time. By default a UTC string in `YYYY-MM-DD HH:MM:SS.mmm` form. With
   * `0xArchive-Version: 2026-10-01` an RFC 3339 UTC string with millisecond precision, and
   * `snapshot_ts_ms` carries the instant as Unix milliseconds.
   */
  snapshotTs: string;
  /** With `0xArchive-Version: 2026-10-01` only: `snapshot_ts` as Unix milliseconds. */
  snapshotTsMs?: number;
  blockNumber: number;
  midPrice: number;
  totalLong: number;
  totalShort: number;
  flaggedNotional: number;
  levels?: LiquidationLevelBucket[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liquidationLevelsHistoryItemSchema: Schema<LiquidationLevelsHistoryItem> =
  s.object<LiquidationLevelsHistoryItem>(
    {
      snapshotTs: s.string(),
      snapshotTsMs: s.optional(s.int()),
      blockNumber: s.int(),
      midPrice: s.float64(),
      totalLong: s.float64(),
      totalShort: s.float64(),
      flaggedNotional: s.float64(),
      levels: s.optional(s.array(s.lazy(() => liquidationLevelBucketSchema))),
      _keysMap: {
        snapshotTs: "snapshot_ts",
        snapshotTsMs: "snapshot_ts_ms",
        blockNumber: "block_number",
        midPrice: "mid_price",
        totalLong: "total_long",
        totalShort: "total_short",
        flaggedNotional: "flagged_notional",
      },
    },
    { additionalProperties: s.json() },
  );
