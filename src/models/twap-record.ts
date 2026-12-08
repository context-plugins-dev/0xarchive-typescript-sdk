import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XarchiveHip3BuilderPerpsOrdersApiSchema,
  type Side0XarchiveHip3BuilderPerpsOrdersApi,
} from "./side0-xarchive-hip3-builder-perps-orders-api.js";

/** One TWAP order status event. */
export type TwapRecord = {
  /** When the status event happened (RFC 3339, UTC). */
  timestamp: Date;
  /** Time of the block that carried the event (RFC 3339, UTC). */
  blockTime: Date;
  /** Hyperliquid block number. */
  blockNumber: number;
  /** TWAP order ID. Every event of one TWAP carries the same ID. */
  twapId: number;
  /** `activated`, `waitingForTrigger`, `finished`, `terminated`, `stopped`, or `error`. */
  status: string;
  /** Market symbol. */
  coin: string;
  /** Wallet that placed the TWAP, lowercase. */
  userAddress: string;
  /** `B` (buy) or `A` (sell). */
  side: Side0XarchiveHip3BuilderPerpsOrdersApi;
  /** Total TWAP size, in base units. */
  size: number;
  /** Size filled so far, in base units. */
  executedSize: number;
  /** Notional filled so far, in quote units. */
  executedNotional: number;
  /** TWAP duration in minutes. */
  minutes: number;
  /** True for a reduce-only TWAP. */
  reduceOnly: boolean;
  /** True when slice timing is randomized. */
  randomize: boolean;
  /** When the TWAP started (RFC 3339, UTC). */
  startedAt: Date;
  /** Activation trigger price. Omitted for a TWAP without a trigger. */
  triggerPx?: number;
  /**
   * True when the TWAP activates at or above `trigger_px`. Omitted for a TWAP without a trigger.
   */
  triggerAbove?: boolean;
  /**
   * Price bound that ends the TWAP: the highest price for a buy, the lowest for a sell. Omitted
   * when not set.
   */
  stopPx?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const twapRecordSchema: Schema<TwapRecord> = s.object<TwapRecord>(
  {
    timestamp: s.dateTime(),
    blockTime: s.dateTime(),
    blockNumber: s.int(),
    twapId: s.int(),
    status: s.string(),
    coin: s.string(),
    userAddress: s.string(),
    side: side0XarchiveHip3BuilderPerpsOrdersApiSchema,
    size: s.float64(),
    executedSize: s.float64(),
    executedNotional: s.float64(),
    minutes: s.int(),
    reduceOnly: s.boolean(),
    randomize: s.boolean(),
    startedAt: s.dateTime(),
    triggerPx: s.optional(s.float64()),
    triggerAbove: s.optional(s.boolean()),
    stopPx: s.optional(s.float64()),
    _keysMap: {
      blockTime: "block_time",
      blockNumber: "block_number",
      twapId: "twap_id",
      userAddress: "user_address",
      executedSize: "executed_size",
      executedNotional: "executed_notional",
      reduceOnly: "reduce_only",
      startedAt: "started_at",
      triggerPx: "trigger_px",
      triggerAbove: "trigger_above",
      stopPx: "stop_px",
    },
  },
  { additionalProperties: s.json() },
);
