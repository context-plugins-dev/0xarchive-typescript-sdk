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
   * Block time (UTC, RFC 3339 with milliseconds) of the newest trigger-order event the map
   * reflects. A cached answer keeps the time of the data it was built from; an answer served while
   * the live trigger book re-syncs also carries `meta.stale: true` and repeats this time in
   * `meta.as_of`, which is absent when the time is unknown. Never the request time. `null` when
   * unknown. The map is current-state; use this to detect staleness.
   */
  asOf: string | null;
  /**
   * Last Hyperliquid block the map reflects. It can be later than the block of the `as_of` event
   * when no trigger order on this venue changed in the blocks after it. `null` when unknown.
   */
  asOfBlock: number | null;
  /** Total pending bid size across the returned window. */
  totalBidSize: number;
  /** Total pending ask size across the returned window. */
  totalAskSize: number;
  levels: TriggerLevel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const triggerLevelsDataProperties: s.Shape<TriggerLevelsData> = {
  midPrice: s.float64(),
  asOf: s.nullable(s.string()),
  asOfBlock: s.nullable(s.int()),
  totalBidSize: s.float64(),
  totalAskSize: s.float64(),
  levels: s.array(s.lazy(() => triggerLevelSchema)),
  _keysMap: {
    midPrice: "mid_price",
    asOf: "as_of",
    asOfBlock: "as_of_block",
    totalBidSize: "total_bid_size",
    totalAskSize: "total_ask_size",
  },
};

export const triggerLevelsDataInternalSchema: Schema<TriggerLevelsData> = s.object<TriggerLevelsData>(
  triggerLevelsDataProperties,
  { additionalProperties: s.json() },
);

export const triggerLevelsDataSchema: Schema<TriggerLevelsData> = s.lazySchema(() =>
  s.object<TriggerLevelsData>(
    {
      ...triggerLevelsDataProperties,
      asOfBlock: s.nullable(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
