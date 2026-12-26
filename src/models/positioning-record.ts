import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { windowSchema, type Window } from "./window.js";

/** One listed perp over the trailing window. */
export type PositioningRecord = {
  /** The market's symbol. */
  symbol: string;
  /** The requested window. */
  window: Window;
  /** Start of the window, inclusive. */
  windowStart: Date;
  /** `window_start` as Unix milliseconds. */
  windowStartMs: number;
  /**
   * End of the window, exclusive: the 5-minute close the cross-section is as of. Equal to
   * `meta.as_of`.
   */
  windowEnd: Date;
  /** `window_end` as Unix milliseconds. */
  windowEndMs: number;
  /**
   * Open interest in contracts at the 5-minute reading before the window. Null when that bucket has
   * no reading, never 0.
   */
  oiStart: number | null;
  /**
   * Open interest in contracts at the window's last 5-minute reading. Null when that bucket has no
   * reading.
   */
  oiEnd: number | null;
  /** Mark price at the 5-minute reading before the window. Null when that bucket has no reading. */
  markStart: number | null;
  /** Mark price at the window's last 5-minute reading. Null when that bucket has no reading. */
  markEnd: number | null;
  /** Number of 5-minute open interest readings inside the window. */
  oiBuckets: number;
  /** Taker buy notional in the window, USD to the cent. 0 means none. */
  buyUsd: number;
  /** Taker sell notional in the window, USD to the cent. 0 means none. */
  sellUsd: number;
  /** Notional of long positions liquidated in the window, USD to the cent. */
  liqLongUsd: number;
  /** Notional of short positions liquidated in the window, USD to the cent. */
  liqShortUsd: number;
  /** Long liquidations in the window. */
  liqLongCount: number;
  /** Short liquidations in the window. */
  liqShortCount: number;
  /**
   * Median absolute relative change of the mark over every window of this length in the last 2,000
   * five-minute buckets. Null under 288 counted windows.
   */
  typicalPrice: number | null;
  /**
   * Median absolute relative change of open interest over the same windows. Null under 288 counted
   * windows.
   */
  typicalOi: number | null;
  /**
   * Median absolute taker imbalance, (buy - sell) / (buy + sell), over the same windows. Null under
   * 288 counted windows.
   */
  typicalFlow: number | null;
  /** Windows counted for the `typical_*` figures. */
  typicalWindows: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positioningRecordSchema: Schema<PositioningRecord> = s.object<PositioningRecord>(
  {
    symbol: s.string(),
    window: windowSchema,
    windowStart: s.dateTime(),
    windowStartMs: s.int(),
    windowEnd: s.dateTime(),
    windowEndMs: s.int(),
    oiStart: s.nullable(s.float64()),
    oiEnd: s.nullable(s.float64()),
    markStart: s.nullable(s.float64()),
    markEnd: s.nullable(s.float64()),
    oiBuckets: s.int(),
    buyUsd: s.float64(),
    sellUsd: s.float64(),
    liqLongUsd: s.float64(),
    liqShortUsd: s.float64(),
    liqLongCount: s.int(),
    liqShortCount: s.int(),
    typicalPrice: s.nullable(s.float64()),
    typicalOi: s.nullable(s.float64()),
    typicalFlow: s.nullable(s.float64()),
    typicalWindows: s.int(),
    _keysMap: {
      windowStart: "window_start",
      windowStartMs: "window_start_ms",
      windowEnd: "window_end",
      windowEndMs: "window_end_ms",
      oiStart: "oi_start",
      oiEnd: "oi_end",
      markStart: "mark_start",
      markEnd: "mark_end",
      oiBuckets: "oi_buckets",
      buyUsd: "buy_usd",
      sellUsd: "sell_usd",
      liqLongUsd: "liq_long_usd",
      liqShortUsd: "liq_short_usd",
      liqLongCount: "liq_long_count",
      liqShortCount: "liq_short_count",
      typicalPrice: "typical_price",
      typicalOi: "typical_oi",
      typicalFlow: "typical_flow",
      typicalWindows: "typical_windows",
    },
  },
  { additionalProperties: s.json() },
);
