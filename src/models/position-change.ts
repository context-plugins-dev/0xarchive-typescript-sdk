import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { continuitySchema, type Continuity } from "./continuity.js";
import {
  side0XArchiveHip3BuilderPerpsPositionsApiSchema,
  type Side0XArchiveHip3BuilderPerpsPositionsApi,
} from "./side0-xarchive-hip3-builder-perps-positions-api.js";

/**
 * One leg of the position change log: a trade, liquidation, auto-deleverage, or settlement that
 * changed (or touched) a position, with the position before and after. Hyperliquid legs carry
 * `direction`, `closed_pnl`, `crossed`, and `seq`; Lighter legs carry `realized_pnl`, `is_maker`,
 * and the Lighter fields at the end.
 */
export type PositionChange = {
  /** Execution time (UTC). */
  timestamp: Date;
  /** Lighter only: account index as a string. */
  accountIndex?: string;
  /** Lighter only: `user`, `insurance`, `settlement`, or `system`. */
  accountKind?: string;
  /** Market symbol (HIP-3: `dex:COIN`). */
  symbol: string;
  /** Alias of `symbol`. */
  coin: string;
  /** HIP-3 only: dex of the market. */
  dex?: string;
  /**
   * Side of this account in the trade, exactly as on the trades routes: `B` (buy) or `A` (sell).
   */
  side: Side0XArchiveHip3BuilderPerpsPositionsApi;
  /** Execution price. */
  price: string | null;
  /** Traded size in base units. */
  size: string | null;
  /** Signed position size before the leg. */
  startPosition: string | null;
  /** Signed position size after the leg. */
  endPosition: string | null;
  /** Average entry price after the leg. Null when the position is flat after it. */
  entryPriceAfter: string | null;
  /**
   * Effect on the position: `open`, `increase`, `reduce`, `close`, or `flip`. Lighter also reports
   * `settlement` (the settlement counterparty side of a market settlement) and `unchanged`.
   */
  eventType: string;
  /**
   * Why the leg happened: `trade`, `liquidation`, `liquidation_counterparty`, `adl`, `settlement`,
   * or `unknown`.
   */
  cause: string;
  /**
   * Hyperliquid and HIP-3 only: direction label as reported by Hyperliquid (for example `Close
   * Short`).
   */
  direction?: string;
  /** Hyperliquid and HIP-3 only: realized PnL of the leg in USD. */
  closedPnl?: string | null;
  /** Lighter only: realized PnL of the leg in the quote asset (0 on open and increase). */
  realizedPnl?: string;
  /** Fee paid for the leg (negative is a rebate). */
  fee: string | null;
  /**
   * Asset the fee is paid in: USDC on Hyperliquid and Lighter mainnet, USDG on Lighter on Robinhood
   * Chain.
   */
  feeToken: string;
  /** Hyperliquid and HIP-3 only: true when this account was the taker. */
  crossed?: boolean;
  /** Lighter only: true when this account was the maker. */
  isMaker?: boolean;
  /** Trade ID, shared by both legs of a trade. */
  tradeId: number;
  /** Order ID of this account. */
  orderId: number | null;
  /** Start of the position lifecycle this leg belongs to. Null when it opened before coverage. */
  openedAt: Date | null;
  /** Hyperliquid and HIP-3 only: order of legs that share a timestamp. */
  seq?: number;
  /**
   * Hyperliquid and HIP-3 only, present when known (from September 17, 2026): block that executed
   * the leg.
   */
  blockNumber?: number;
  /** Hyperliquid and HIP-3 only, present with `block_number`: execution order within the block. */
  eventIndex?: number;
  /**
   * `ok` when `start_position` continues the previous leg exactly, `inferred` when it was bridged,
   * `first_seen` for the first leg recorded for the account and market, `quarantined` when the
   * chain is broken and the leg is held out of position state.
   */
  continuity: Continuity;
  /** Lighter only: alias of `start_position`. */
  positionSizeBefore?: string;
  /** Lighter only: alias of `end_position`. */
  positionSizeAfter?: string;
  /** Lighter only: fee rate as a decimal ratio. */
  feeRate?: string | null;
  /** Lighter only: fee in the quote asset, computed from the notional and the fee rate. */
  feeUsdc?: string | null;
  /** Lighter only: notional of the leg in the quote asset. */
  usdcAmount?: string;
  /** True when the leg is final and will not be re-derived. */
  finalized: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionChangeSchema: Schema<PositionChange> = s.object<PositionChange>(
  {
    timestamp: s.dateTime(),
    accountIndex: s.optional(s.string()),
    accountKind: s.optional(s.string()),
    symbol: s.string(),
    coin: s.string(),
    dex: s.optional(s.string()),
    side: side0XArchiveHip3BuilderPerpsPositionsApiSchema,
    price: s.nullable(s.string()),
    size: s.nullable(s.string()),
    startPosition: s.nullable(s.string()),
    endPosition: s.nullable(s.string()),
    entryPriceAfter: s.nullable(s.string()),
    eventType: s.string(),
    cause: s.string(),
    direction: s.optional(s.string()),
    closedPnl: s.optionalNullable(s.string()),
    realizedPnl: s.optional(s.string()),
    fee: s.nullable(s.string()),
    feeToken: s.string(),
    crossed: s.optional(s.boolean()),
    isMaker: s.optional(s.boolean()),
    tradeId: s.int(),
    orderId: s.nullable(s.int()),
    openedAt: s.nullable(s.dateTime()),
    seq: s.optional(s.int()),
    blockNumber: s.optional(s.int()),
    eventIndex: s.optional(s.int()),
    continuity: continuitySchema,
    positionSizeBefore: s.optional(s.string()),
    positionSizeAfter: s.optional(s.string()),
    feeRate: s.optionalNullable(s.string()),
    feeUsdc: s.optionalNullable(s.string()),
    usdcAmount: s.optional(s.string()),
    finalized: s.boolean(),
    _keysMap: {
      accountIndex: "account_index",
      accountKind: "account_kind",
      startPosition: "start_position",
      endPosition: "end_position",
      entryPriceAfter: "entry_price_after",
      eventType: "event_type",
      closedPnl: "closed_pnl",
      realizedPnl: "realized_pnl",
      feeToken: "fee_token",
      isMaker: "is_maker",
      tradeId: "trade_id",
      orderId: "order_id",
      openedAt: "opened_at",
      blockNumber: "block_number",
      eventIndex: "event_index",
      positionSizeBefore: "position_size_before",
      positionSizeAfter: "position_size_after",
      feeRate: "fee_rate",
      feeUsdc: "fee_usdc",
      usdcAmount: "usdc_amount",
    },
  },
  { additionalProperties: s.json() },
);
