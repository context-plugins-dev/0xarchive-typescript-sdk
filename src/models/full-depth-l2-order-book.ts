import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceLevelSchema, type PriceLevel } from "./price-level.js";

/** 0xArchive full-depth aggregated L2 order book snapshot derived from L4 data */
export type FullDepthL2OrderBook = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /**
   * Time of the book (UTC, RFC 3339): the block time of the last block applied to it. The latest
   * book, read without `timestamp`, is `null` while that block time is not known. Checkpoints read
   * with `timestamp` or from `/l2/history` that were stored before the 2026-11-14 release can carry
   * the time they were written instead.
   */
  timestamp: Date | null;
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
  /** Total bid price levels available before any depth truncation */
  bidLevels?: number;
  /** Total ask price levels available before any depth truncation */
  askLevels?: number;
  /** Aggregate bid size across the available full-depth L2 book */
  totalBidSize?: number;
  /** Aggregate ask size across the available full-depth L2 book */
  totalAskSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fullDepthL2OrderBookSchema: Schema<FullDepthL2OrderBook> = s.object<FullDepthL2OrderBook>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.nullable(s.dateTime()),
    bids: s.array(s.lazy(() => priceLevelSchema)),
    asks: s.array(s.lazy(() => priceLevelSchema)),
    midPrice: s.optional(s.string()),
    spread: s.optional(s.string()),
    spreadBps: s.optional(s.string()),
    bidLevels: s.optional(s.int()),
    askLevels: s.optional(s.int()),
    totalBidSize: s.optional(s.float64()),
    totalAskSize: s.optional(s.float64()),
    _keysMap: {
      midPrice: "mid_price",
      spreadBps: "spread_bps",
      bidLevels: "bid_levels",
      askLevels: "ask_levels",
      totalBidSize: "total_bid_size",
      totalAskSize: "total_ask_size",
    },
  },
  { additionalProperties: s.json() },
);
