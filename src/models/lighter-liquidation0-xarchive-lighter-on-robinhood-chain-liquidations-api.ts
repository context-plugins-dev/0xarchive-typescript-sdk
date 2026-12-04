import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timestampLighterLiquidationSchema,
  type TimestampLighterLiquidation,
} from "./unions/timestamp-lighter-liquidation.js";

/**
 * Native Lighter liquidation event. Raw ask/bid account fields are preserved instead of a derived
 * `liquidated_user`: the upstream payload does not reliably flag which side was liquidated, so the
 * liquidated side is derived at read time from position signs. Margin and fee integer fields are
 * raw upstream units.
 */
export type LighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApi = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Liquidation time. By default an integer, Unix milliseconds. With `0xArchive-Version:
   * 2026-10-01` an RFC 3339 UTC string with millisecond precision, and the integer moves to
   * `timestamp_ms`.
   */
  timestamp: TimestampLighterLiquidation;
  /** With `0xArchive-Version: 2026-10-01` only: `timestamp` as Unix milliseconds. */
  timestampMs?: number;
  /** Intra-block transaction time in microseconds */
  transactionTimeUs: number;
  /** Unique Lighter trade ID of the liquidation fill */
  tradeId: number;
  /** Upstream liquidation type */
  liquidationType: string;
  /** Execution price */
  price: number;
  /** Liquidated size in base units */
  size: number;
  /** Notional value of the liquidation in USD */
  usdAmount: number;
  /** Lighter account index on the ask side (serialized as a string) */
  askAccount: string;
  /** Lighter account index on the bid side (serialized as a string) */
  bidAccount: string;
  /** Order ID on the ask side */
  askOrderId: number;
  /** Order ID on the bid side */
  bidOrderId: number;
  /** True if the maker was on the ask side */
  isMakerAsk: boolean;
  /** Taker's signed position size before the fill (long positive, short negative) */
  takerPositionSizeBefore: number;
  /** Maker's signed position size before the fill */
  makerPositionSizeBefore: number;
  /** Taker's position entry quote value before the fill */
  takerEntryQuoteBefore: number;
  /** Maker's position entry quote value before the fill */
  makerEntryQuoteBefore: number;
  /** Taker's initial margin fraction before the fill (raw upstream units) */
  takerInitialMarginFractionBefore: number;
  /** Maker's initial margin fraction before the fill (raw upstream units) */
  makerInitialMarginFractionBefore: number;
  /** Taker's isolated-margin USDC allocation before the fill (raw upstream units) */
  takerAllocatedMarginUsdcBefore: number;
  /** Taker's isolated-margin USDC allocation after the fill (raw upstream units) */
  takerAllocatedMarginUsdcAfter: number;
  /** Maker's isolated-margin USDC allocation before the fill (raw upstream units) */
  makerAllocatedMarginUsdcBefore: number;
  /** Maker's isolated-margin USDC allocation after the fill (raw upstream units) */
  makerAllocatedMarginUsdcAfter: number;
  /** Taker fee (raw upstream units) */
  takerFee: number;
  /** Maker fee (raw upstream units) */
  makerFee: number;
  /** True if the fill flipped the taker's position between long and short */
  takerPositionSignChanged: boolean;
  /** True if the fill flipped the maker's position between long and short */
  makerPositionSignChanged: boolean;
  /** Lighter L2 block height containing the liquidation */
  blockHeight: number;
  /** Lighter settlement transaction hash (fixed-width hex) */
  txHash: string;
  /**
   * Raw upstream payload as received from Lighter. Empty for rows backfilled from the venue's
   * finalized export (`source: "bucket"`, Lighter on Robinhood Chain).
   */
  rawJson: string;
  /**
   * Row provenance: `ws` for live capture; `bucket` for rows backfilled from the venue's finalized
   * export (Lighter on Robinhood Chain), which carry an empty `raw_json`.
   */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema: Schema<LighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApi> =
  s.object<LighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApi>(
    {
      symbol: s.string(),
      timestamp: timestampLighterLiquidationSchema,
      timestampMs: s.optional(s.int()),
      transactionTimeUs: s.int(),
      tradeId: s.int(),
      liquidationType: s.string(),
      price: s.float64(),
      size: s.float64(),
      usdAmount: s.float64(),
      askAccount: s.string(),
      bidAccount: s.string(),
      askOrderId: s.int(),
      bidOrderId: s.int(),
      isMakerAsk: s.boolean(),
      takerPositionSizeBefore: s.float64(),
      makerPositionSizeBefore: s.float64(),
      takerEntryQuoteBefore: s.float64(),
      makerEntryQuoteBefore: s.float64(),
      takerInitialMarginFractionBefore: s.int(),
      makerInitialMarginFractionBefore: s.int(),
      takerAllocatedMarginUsdcBefore: s.int(),
      takerAllocatedMarginUsdcAfter: s.int(),
      makerAllocatedMarginUsdcBefore: s.int(),
      makerAllocatedMarginUsdcAfter: s.int(),
      takerFee: s.int(),
      makerFee: s.int(),
      takerPositionSignChanged: s.boolean(),
      makerPositionSignChanged: s.boolean(),
      blockHeight: s.int(),
      txHash: s.string(),
      rawJson: s.string(),
      source: s.string(),
      _keysMap: {
        timestampMs: "timestamp_ms",
        transactionTimeUs: "transaction_time_us",
        tradeId: "trade_id",
        liquidationType: "liquidation_type",
        usdAmount: "usd_amount",
        askAccount: "ask_account",
        bidAccount: "bid_account",
        askOrderId: "ask_order_id",
        bidOrderId: "bid_order_id",
        isMakerAsk: "is_maker_ask",
        takerPositionSizeBefore: "taker_position_size_before",
        makerPositionSizeBefore: "maker_position_size_before",
        takerEntryQuoteBefore: "taker_entry_quote_before",
        makerEntryQuoteBefore: "maker_entry_quote_before",
        takerInitialMarginFractionBefore: "taker_initial_margin_fraction_before",
        makerInitialMarginFractionBefore: "maker_initial_margin_fraction_before",
        takerAllocatedMarginUsdcBefore: "taker_allocated_margin_usdc_before",
        takerAllocatedMarginUsdcAfter: "taker_allocated_margin_usdc_after",
        makerAllocatedMarginUsdcBefore: "maker_allocated_margin_usdc_before",
        makerAllocatedMarginUsdcAfter: "maker_allocated_margin_usdc_after",
        takerFee: "taker_fee",
        makerFee: "maker_fee",
        takerPositionSignChanged: "taker_position_sign_changed",
        makerPositionSignChanged: "maker_position_sign_changed",
        blockHeight: "block_height",
        txHash: "tx_hash",
        rawJson: "raw_json",
      },
    },
    { additionalProperties: s.json() },
  );
