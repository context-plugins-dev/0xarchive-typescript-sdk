import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diffTypeSchema, type DiffType } from "./diff-type.js";
import {
  side20XArchiveHyperliquidSpotApiSchema,
  type Side20XArchiveHyperliquidSpotApi,
} from "./side20-xarchive-hyperliquid-spot-api.js";

/** A single L4 order book diff event. */
export type Datum0XArchiveHyperliquidSpotApi = {
  /** Event time in epoch milliseconds. */
  timestamp?: number;
  /** Hyperliquid block number of the event. */
  blockNumber?: number;
  /** Within-block sequence number. */
  seq?: number;
  /** Order ID. */
  oid?: number;
  /** Address that owns the order. */
  userAddress?: string;
  coin?: string;
  /** B = bid, A = ask. */
  side?: Side20XArchiveHyperliquidSpotApi;
  price?: number;
  /** new = order joined the book, update = resting size changed, remove = filled or canceled. */
  diffType?: DiffType;
  /** Resting size after the event; null on remove. */
  newSize?: number | null;
  /**
   * ALO queue priority: the resting order ID this new order is inserted ahead of within its price
   * level. null or absent means the order was appended at the queue tail. Populated on data from
   * 2026-07-21 onward; absent on earlier history.
   */
  insertBefore?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datum0XArchiveHyperliquidSpotApiSchema: Schema<Datum0XArchiveHyperliquidSpotApi> =
  s.object<Datum0XArchiveHyperliquidSpotApi>(
    {
      timestamp: s.optional(s.int()),
      blockNumber: s.optional(s.int()),
      seq: s.optional(s.int()),
      oid: s.optional(s.int()),
      userAddress: s.optional(s.string()),
      coin: s.optional(s.string()),
      side: s.optional(s.lazy(() => side20XArchiveHyperliquidSpotApiSchema)),
      price: s.optional(s.float64()),
      diffType: s.optional(s.lazy(() => diffTypeSchema)),
      newSize: s.optionalNullable(s.float64()),
      insertBefore: s.optionalNullable(s.int()),
      _keysMap: {
        blockNumber: "block_number",
        userAddress: "user_address",
        diffType: "diff_type",
        newSize: "new_size",
        insertBefore: "insert_before",
      },
    },
    { additionalProperties: s.json() },
  );
