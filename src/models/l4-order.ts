import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XArchiveHip3BuilderPerpsL4OrderBookApiSchema,
  type Side0XArchiveHip3BuilderPerpsL4OrderBookApi,
} from "./side0-xarchive-hip3-builder-perps-l4-order-book-api.js";

/** Individual resting order in a Hyperliquid-family L4 snapshot. */
export type L4Order = {
  /** Hyperliquid order identifier. */
  oid: number;
  /** Address attributed to the resting order. */
  userAddress: string;
  /** Book side: B for bid or A for ask. */
  side: Side0XArchiveHip3BuilderPerpsL4OrderBookApi;
  /** Venue-native resting order price. */
  price: number;
  /** Venue-native remaining order size. */
  size: number;
  /** Queue-join timestamp in Unix epoch milliseconds; 0 when unknown. */
  timestamp: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const l4OrderSchema: Schema<L4Order> = s.object<L4Order>(
  {
    oid: s.int(),
    userAddress: s.string(),
    side: side0XArchiveHip3BuilderPerpsL4OrderBookApiSchema,
    price: s.float64(),
    size: s.float64(),
    timestamp: s.int(),
    _keysMap: {
      userAddress: "user_address",
    },
  },
  { additionalProperties: s.json() },
);
