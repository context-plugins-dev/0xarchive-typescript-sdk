import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerLevelSchema, type TriggerLevel } from "./trigger-level.js";

/**
 * Currently pending stop-loss and take-profit trigger orders grouped into price buckets around the
 * current mid/mark price. Voluntary trigger orders, not projected forced liquidations.
 */
export type TriggerLevelsData = {
  /** Current mid/mark price, center of the requested range. */
  midPrice: number;
  /**
   * UTC RFC3339 server time the pending-trigger state was read. The map is current-state; use this
   * to detect staleness.
   */
  asOf: string;
  /** Total pending bid size across the returned window. */
  totalBidSize: number;
  /** Total pending ask size across the returned window. */
  totalAskSize: number;
  levels: TriggerLevel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerLevelsDataSchema: Schema<TriggerLevelsData> = s.object<TriggerLevelsData>(
  {
    midPrice: s.float64(),
    asOf: s.string(),
    totalBidSize: s.float64(),
    totalAskSize: s.float64(),
    levels: s.array(s.lazy(() => triggerLevelSchema)),
    _keysMap: {
      midPrice: "mid_price",
      asOf: "as_of",
      totalBidSize: "total_bid_size",
      totalAskSize: "total_ask_size",
    },
  },
  { additionalProperties: s.json() },
);
