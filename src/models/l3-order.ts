import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XArchiveLighterL3OrderBookApiSchema,
  type Side0XArchiveLighterL3OrderBookApi,
} from "./side0-xarchive-lighter-l3-order-book-api.js";

/** Individual resting order in a Lighter L3 snapshot. */
export type L3Order = {
  /** Numeric order index assigned by Lighter. */
  orderIndex: number;
  /** Numeric Lighter account index associated with the resting order. */
  ownerAccountIndex: number;
  /** Book side. */
  side: Side0XArchiveLighterL3OrderBookApi;
  /** Lighter venue-native resting order price. */
  price: number;
  /** Remaining venue-native order size. */
  remainingSize: number;
  /** Original venue-native order size. */
  originalSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const l3OrderSchema: Schema<L3Order> = s.object<L3Order>(
  {
    orderIndex: s.int(),
    ownerAccountIndex: s.int(),
    side: side0XArchiveLighterL3OrderBookApiSchema,
    price: s.float64(),
    remainingSize: s.float64(),
    originalSize: s.float64(),
    _keysMap: {
      orderIndex: "order_index",
      ownerAccountIndex: "owner_account_index",
      remainingSize: "remaining_size",
      originalSize: "original_size",
    },
  },
  { additionalProperties: s.json() },
);
