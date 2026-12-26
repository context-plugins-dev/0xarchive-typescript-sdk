import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XArchiveLighterOnRobinhoodChainTradesApiSchema,
  type Side0XArchiveLighterOnRobinhoodChainTradesApi,
} from "./side0-xarchive-lighter-on-robinhood-chain-trades-api.js";
import {
  source0XArchiveLighterOnRobinhoodChainTradesApiSchema,
  type Source0XArchiveLighterOnRobinhoodChainTradesApi,
} from "./source0-xarchive-lighter-on-robinhood-chain-trades-api.js";

/**
 * Lighter trade (fill) record. Canonical rows (`source: "bucket"`) come from the daily reconcile of
 * the deployment's published trade history (the Lighter Foundation export for Lighter mainnet, the
 * venue trade export for Lighter on Robinhood Chain) and carry full enrichment. The `/recent`
 * endpoint serves preliminary real-time rows (`source: "ws"`) without
 * fee/tx_hash/order_id/realized_pnl and the other bucket-only enrichment fields until the daily
 * reconcile finalizes them.
 */
export type LighterTrade = {
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Trading pair symbol */
  symbol: string;
  /** Trade side of the account this row belongs to: 'B' (buy) or 'A' (sell/ask) */
  side: Side0XArchiveLighterOnRobinhoodChainTradesApi;
  /** Execution price */
  price: string;
  /** Trade size in base units */
  size: string;
  /** Execution timestamp (UTC) */
  timestamp: Date;
  /** Lighter settlement transaction hash (fixed-width hex). Canonical rows only. */
  txHash?: string | null;
  /**
   * Unique Lighter trade ID. Each trade produces two rows (one per counterparty) sharing this ID.
   */
  tradeId: number;
  /** Order ID of this account's order. Canonical rows only. */
  orderId?: number | null;
  /** True if this account was the taker (crossed the spread), false if maker */
  crossed: boolean;
  /** This account's fee for the fill. Canonical rows only. */
  fee?: string | null;
  /** Lighter numeric account index this row belongs to (serialized as a string) */
  accountIndex?: string;
  /**
   * Row provenance: 'bucket' = canonical (finalized by the daily reconcile of the deployment's
   * published trade history), 'ws' = preliminary real-time capture
   */
  source: Source0XArchiveLighterOnRobinhoodChainTradesApi;
  /** This account's signed position size before the fill (long positive, short negative) */
  positionSizeBefore?: number | null;
  /** Signed position size after the fill (derived: position_size_before plus/minus size by side) */
  positionSizeAfter?: number | null;
  /** This account's position entry quote value before the fill */
  entryQuoteBefore?: number | null;
  /** This account's initial margin fraction before the fill */
  initialMarginFractionBefore?: number | null;
  /** Isolated-margin allocation before the fill (0 for cross) */
  allocatedMarginBefore?: number | null;
  /** Isolated-margin allocation after the fill (0 for cross) */
  allocatedMarginAfter?: number | null;
  /** True if the fill flipped this account's position between long and short */
  positionSignChanged?: boolean | null;
  /** Upstream trade type. Canonical rows only. */
  tradeType?: string | null;
  /** True if this account was the maker. Canonical rows only. */
  isMaker?: boolean | null;
  /** Counterparty's Lighter account index (serialized as a string). Canonical rows only. */
  counterpartyAddress?: string | null;
  /** Client-assigned order ID. Canonical rows only. */
  clientId?: number | null;
  /** Matching-engine realized PnL for this fill. Canonical rows only. */
  realizedPnl?: number | null;
  /** Integrator fee charged on the fill. Canonical rows only. */
  integratorFee?: number | null;
  /** Account credited with the fee. Canonical rows only. */
  feeAccountId?: number | null;
  /** Lighter L2 block height containing the trade. Canonical rows only. */
  l2BlockHeight?: number | null;
  /** Intra-block transaction time in microseconds. Canonical rows only. */
  transactionTimeUs?: number | null;
  /** Notional value of the fill in USDC. Canonical rows only. */
  usdcAmount?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lighterTradeSchema: Schema<LighterTrade> = s.object<LighterTrade>(
  {
    coin: s.string(),
    symbol: s.string(),
    side: side0XArchiveLighterOnRobinhoodChainTradesApiSchema,
    price: s.string(),
    size: s.string(),
    timestamp: s.dateTime(),
    txHash: s.optionalNullable(s.string()),
    tradeId: s.int(),
    orderId: s.optionalNullable(s.int()),
    crossed: s.boolean(),
    fee: s.optionalNullable(s.string()),
    accountIndex: s.optional(s.string()),
    source: source0XArchiveLighterOnRobinhoodChainTradesApiSchema,
    positionSizeBefore: s.optionalNullable(s.float64()),
    positionSizeAfter: s.optionalNullable(s.float64()),
    entryQuoteBefore: s.optionalNullable(s.float64()),
    initialMarginFractionBefore: s.optionalNullable(s.float64()),
    allocatedMarginBefore: s.optionalNullable(s.float64()),
    allocatedMarginAfter: s.optionalNullable(s.float64()),
    positionSignChanged: s.optionalNullable(s.boolean()),
    tradeType: s.optionalNullable(s.string()),
    isMaker: s.optionalNullable(s.boolean()),
    counterpartyAddress: s.optionalNullable(s.string()),
    clientId: s.optionalNullable(s.int()),
    realizedPnl: s.optionalNullable(s.float64()),
    integratorFee: s.optionalNullable(s.float64()),
    feeAccountId: s.optionalNullable(s.int()),
    l2BlockHeight: s.optionalNullable(s.int()),
    transactionTimeUs: s.optionalNullable(s.int()),
    usdcAmount: s.optionalNullable(s.float64()),
    _keysMap: {
      txHash: "tx_hash",
      tradeId: "trade_id",
      orderId: "order_id",
      accountIndex: "account_index",
      positionSizeBefore: "position_size_before",
      positionSizeAfter: "position_size_after",
      entryQuoteBefore: "entry_quote_before",
      initialMarginFractionBefore: "initial_margin_fraction_before",
      allocatedMarginBefore: "allocated_margin_before",
      allocatedMarginAfter: "allocated_margin_after",
      positionSignChanged: "position_sign_changed",
      tradeType: "trade_type",
      isMaker: "is_maker",
      counterpartyAddress: "counterparty_address",
      clientId: "client_id",
      realizedPnl: "realized_pnl",
      integratorFee: "integrator_fee",
      feeAccountId: "fee_account_id",
      l2BlockHeight: "l2_block_height",
      transactionTimeUs: "transaction_time_us",
      usdcAmount: "usdc_amount",
    },
  },
  { additionalProperties: s.json() },
);
