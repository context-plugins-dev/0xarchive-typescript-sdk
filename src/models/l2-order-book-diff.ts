import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sideSchema, type Side } from "./side.js";

/** Full-depth L2 aggregate diff event derived from L4 deltas */
export type L2OrderBookDiff = {
  /**
   * Time of the block that produced the diff (UTC). Diffs stored before the 2026-11-14 release can
   * share one time for every diff written in the same minute.
   */
  timestamp: Date;
  /** Hyperliquid block number for the diff event */
  blockNumber: number;
  /** Book side: B for bid, A for ask */
  side: Side;
  /** Price level changed by this diff */
  price: number;
  /** Aggregate size at the price level after the diff */
  size: number;
  /** Number of orders at the price level after the diff */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const l2OrderBookDiffSchema: Schema<L2OrderBookDiff> = s.object<L2OrderBookDiff>(
  {
    timestamp: s.dateTime(),
    blockNumber: s.int(),
    side: sideSchema,
    price: s.float64(),
    size: s.float64(),
    count: s.int(),
    _keysMap: {
      blockNumber: "block_number",
    },
  },
  { additionalProperties: s.json() },
);
