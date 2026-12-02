import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationLevelBucketSchema, type LiquidationLevelBucket } from "./liquidation-level-bucket.js";

/** One historical liquidation-levels snapshot. levels is omitted when summary=true. */
export type LiquidationLevelsHistoryItem = {
  snapshotTs: string;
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
      blockNumber: s.int(),
      midPrice: s.float64(),
      totalLong: s.float64(),
      totalShort: s.float64(),
      flaggedNotional: s.float64(),
      levels: s.optional(s.array(s.lazy(() => liquidationLevelBucketSchema))),
      _keysMap: {
        snapshotTs: "snapshot_ts",
        blockNumber: "block_number",
        midPrice: "mid_price",
        totalLong: "total_long",
        totalShort: "total_short",
        flaggedNotional: "flagged_notional",
      },
    },
    { additionalProperties: s.json() },
  );
