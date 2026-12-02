import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerLevelSchema, type TriggerLevel } from "./trigger-level.js";

/**
 * One historical trigger-levels snapshot (15-minute cadence). levels is omitted when summary=true.
 */
export type TriggerLevelsHistoryItem = {
  snapshotTs: string;
  midPrice: number;
  totalBidSize: number;
  totalAskSize: number;
  levels?: TriggerLevel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerLevelsHistoryItemSchema: Schema<TriggerLevelsHistoryItem> =
  s.object<TriggerLevelsHistoryItem>(
    {
      snapshotTs: s.string(),
      midPrice: s.float64(),
      totalBidSize: s.float64(),
      totalAskSize: s.float64(),
      levels: s.optional(s.array(s.lazy(() => triggerLevelSchema))),
      _keysMap: {
        snapshotTs: "snapshot_ts",
        midPrice: "mid_price",
        totalBidSize: "total_bid_size",
        totalAskSize: "total_ask_size",
      },
    },
    { additionalProperties: s.json() },
  );
