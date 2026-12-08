import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerLevelSchema, type TriggerLevel } from "./trigger-level.js";

/**
 * One historical trigger-levels snapshot (15-minute cadence). levels is omitted when summary=true.
 */
export type TriggerLevelsHistoryItem = {
  /**
   * UTC snapshot time. By default a UTC string in `YYYY-MM-DD HH:MM:SS.mmm` form. With
   * `0xArchive-Version: 2026-10-01` an RFC 3339 UTC string with millisecond precision, and
   * `snapshot_ts_ms` carries the instant as Unix milliseconds.
   */
  snapshotTs: string;
  /** With `0xArchive-Version: 2026-10-01` only: `snapshot_ts` as Unix milliseconds. */
  snapshotTsMs?: number;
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
      snapshotTsMs: s.optional(s.int()),
      midPrice: s.float64(),
      totalBidSize: s.float64(),
      totalAskSize: s.float64(),
      levels: s.optional(s.array(s.lazy(() => triggerLevelSchema))),
      _keysMap: {
        snapshotTs: "snapshot_ts",
        snapshotTsMs: "snapshot_ts_ms",
        midPrice: "mid_price",
        totalBidSize: "total_bid_size",
        totalAskSize: "total_ask_size",
      },
    },
    { additionalProperties: s.json() },
  );
