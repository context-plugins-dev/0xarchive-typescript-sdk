import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceLevelSchema, type PriceLevel } from "./price-level.js";

/** L2 order book snapshot */
export type OrderBook = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Snapshot timestamp (UTC) */
  timestamp: Date;
  /** Bid price levels (best bid first) */
  bids: PriceLevel[];
  /** Ask price levels (best ask first) */
  asks: PriceLevel[];
  /** Mid price (best bid + best ask) / 2 */
  midPrice?: string;
  /** Spread in absolute terms (best ask - best bid) */
  spread?: string;
  /** Spread in basis points */
  spreadBps?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderBookSchema: Schema<OrderBook> = s.object<OrderBook>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.dateTime(),
    bids: s.array(s.lazy(() => priceLevelSchema)),
    asks: s.array(s.lazy(() => priceLevelSchema)),
    midPrice: s.optional(s.string()),
    spread: s.optional(s.string()),
    spreadBps: s.optional(s.string()),
    _keysMap: {
      midPrice: "mid_price",
      spreadBps: "spread_bps",
    },
  },
  { additionalProperties: s.json() },
);
