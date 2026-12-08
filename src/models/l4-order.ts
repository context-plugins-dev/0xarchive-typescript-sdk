import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XarchiveHip3BuilderPerpsL4OrderBookApiSchema,
  type Side0XarchiveHip3BuilderPerpsL4OrderBookApi,
} from "./side0-xarchive-hip3-builder-perps-l4-order-book-api.js";
import {
  timestamp0XarchiveHip3BuilderPerpsL4OrderBookApiSchema,
  type Timestamp0XarchiveHip3BuilderPerpsL4OrderBookApi,
} from "./unions/timestamp0-xarchive-hip3-builder-perps-l4-order-book-api.js";

/** Individual resting order in a Hyperliquid-family L4 snapshot. */
export type L4Order = {
  /** Hyperliquid order identifier. */
  oid: number;
  /** Address attributed to the resting order. */
  userAddress: string;
  /** Book side: B for bid or A for ask. */
  side: Side0XarchiveHip3BuilderPerpsL4OrderBookApi;
  /** Venue-native resting order price. */
  price: number;
  /** Venue-native remaining order size. */
  size: number;
  /**
   * Queue-join time: when the order joined the queue at its price. By default an integer, Unix
   * milliseconds. `0` when unknown. With `0xArchive-Version: 2026-10-01` an RFC 3339 UTC string
   * with millisecond precision (`null` when unknown), and the integer moves to `timestamp_ms`.
   */
  timestamp: Timestamp0XarchiveHip3BuilderPerpsL4OrderBookApi;
  /**
   * With `0xArchive-Version: 2026-10-01` only: `timestamp` as Unix milliseconds. `0` means unknown.
   */
  timestampMs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const l4OrderSchema: Schema<L4Order> = s.object<L4Order>(
  {
    oid: s.int(),
    userAddress: s.string(),
    side: side0XarchiveHip3BuilderPerpsL4OrderBookApiSchema,
    price: s.float64(),
    size: s.float64(),
    timestamp: timestamp0XarchiveHip3BuilderPerpsL4OrderBookApiSchema,
    timestampMs: s.optional(s.int()),
    _keysMap: {
      userAddress: "user_address",
      timestampMs: "timestamp_ms",
    },
  },
  { additionalProperties: s.json() },
);
