import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { l4OrderSchema, type L4Order } from "./l4-order.js";

/** Current or reconstructed Hyperliquid-family L4 orderbook snapshot. */
export type L4OrderBookSnapshot = {
  /** Trading pair or market symbol. */
  coin: string;
  /**
   * Time of the book (UTC). The latest book carries the block time of the last block applied to it;
   * a book read at a requested `timestamp` carries that instant.
   */
  timestamp: Date;
  /** Timestamp of the checkpoint used for this snapshot. */
  checkpointTimestamp: Date;
  /** Number of L4 diffs applied after the checkpoint. */
  diffsApplied: number;
  /** Last Hyperliquid block represented by this snapshot. */
  lastBlockNumber: number;
  /** Bid-side resting orders, best price first. */
  bids: L4Order[];
  /** Ask-side resting orders, best price first. */
  asks: L4Order[];
  /**
   * Number of bid orders in the full stored/reconstructed checkpoint before optional depth
   * truncates returned bids/asks.
   */
  bidCount: number;
  /**
   * Number of ask orders in the full stored/reconstructed checkpoint before optional depth
   * truncates returned bids/asks.
   */
  askCount: number;
  /**
   * Aggregate venue-native bid size in the full stored/reconstructed checkpoint before optional
   * depth truncates returned bids/asks.
   */
  totalBidSize: number;
  /**
   * Aggregate venue-native ask size in the full stored/reconstructed checkpoint before optional
   * depth truncates returned bids/asks.
   */
  totalAskSize: number;
  /**
   * True only when a reconstructed historical book has best bid greater than or equal to best ask;
   * omitted for clean snapshots.
   */
  isCrossed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const l4OrderBookSnapshotSchema: Schema<L4OrderBookSnapshot> = s.object<L4OrderBookSnapshot>(
  {
    coin: s.string(),
    timestamp: s.dateTime(),
    checkpointTimestamp: s.dateTime(),
    diffsApplied: s.int(),
    lastBlockNumber: s.int(),
    bids: s.array(s.lazy(() => l4OrderSchema)),
    asks: s.array(s.lazy(() => l4OrderSchema)),
    bidCount: s.int(),
    askCount: s.int(),
    totalBidSize: s.float64(),
    totalAskSize: s.float64(),
    isCrossed: s.optional(s.boolean()),
    _keysMap: {
      checkpointTimestamp: "checkpoint_timestamp",
      diffsApplied: "diffs_applied",
      lastBlockNumber: "last_block_number",
      bidCount: "bid_count",
      askCount: "ask_count",
      totalBidSize: "total_bid_size",
      totalAskSize: "total_ask_size",
      isCrossed: "is_crossed",
    },
  },
  { additionalProperties: s.json() },
);
