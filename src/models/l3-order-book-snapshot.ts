import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { l3OrderSchema, type L3Order } from "./l3-order.js";

/** Current or historical Lighter L3 orderbook snapshot. */
export type L3OrderBookSnapshot = {
  /** Lighter trading pair symbol. */
  coin: string;
  /** Snapshot timestamp in UTC. */
  timestamp: Date;
  /** Individual resting orders in the served L3 view. */
  orders: L3Order[];
  /** Bid order count for the stored checkpoint view. */
  bidCount: number;
  /** Ask order count for the stored checkpoint view. */
  askCount: number;
  /** Aggregate remaining venue-native size across bids. */
  totalBidSize: number;
  /** Aggregate remaining venue-native size across asks. */
  totalAskSize: number;
  /** Mid price as a decimal string when both sides are present; null otherwise. */
  midPrice: string | null;
  /** Absolute spread as a decimal string when both sides are present; null otherwise. */
  spread: string | null;
  /** Spread in basis points as a decimal string when both sides are present; null otherwise. */
  spreadBps: string | null;
  /** True when the stored checkpoint reached the 250-orders-per-side ingestion cap. */
  truncated: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const l3OrderBookSnapshotSchema: Schema<L3OrderBookSnapshot> = s.object<L3OrderBookSnapshot>(
  {
    coin: s.string(),
    timestamp: s.dateTime(),
    orders: s.array(s.lazy(() => l3OrderSchema)),
    bidCount: s.int(),
    askCount: s.int(),
    totalBidSize: s.float64(),
    totalAskSize: s.float64(),
    midPrice: s.nullable(s.string()),
    spread: s.nullable(s.string()),
    spreadBps: s.nullable(s.string()),
    truncated: s.boolean(),
    _keysMap: {
      bidCount: "bid_count",
      askCount: "ask_count",
      totalBidSize: "total_bid_size",
      totalAskSize: "total_ask_size",
      midPrice: "mid_price",
      spreadBps: "spread_bps",
    },
  },
  { additionalProperties: s.json() },
);
