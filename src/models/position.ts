import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  positionCumulativeFundingSchema,
  type PositionCumulativeFunding,
} from "./position-cumulative-funding.js";
import { positionLeverageSchema, type PositionLeverage } from "./position-leverage.js";
import {
  side0XArchiveHip3BuilderPerpsPositionsApiSchema,
  type Side0XArchiveHip3BuilderPerpsPositionsApi,
} from "./side0-xarchive-hip3-builder-perps-positions-api.js";

/**
 * One open position. Numbers are decimal strings (sizes to the market size precision, prices to the
 * market price precision, USD values to 6 decimals); a flat position serializes as `"0"`.
 * Hyperliquid rows carry `dex` on HIP-3; Lighter rows carry `account_index`, `account_kind`, and
 * the Lighter fields at the end. Fields a source does not report are null, never estimated.
 */
export type Position = {
  /** Hour the row describes. Present on hourly history rows only. */
  snapshotTs?: Date;
  /**
   * Lighter only: account index, serialized as a string because it can exceed JavaScript integers.
   */
  accountIndex?: string;
  /**
   * Lighter only: `user`, `insurance`, `settlement`, or `system`. Non-user accounts appear in
   * market routes only with `include_system=true`.
   */
  accountKind?: string;
  /** Market symbol (HIP-3: `dex:COIN`). */
  symbol: string;
  /** Alias of `symbol`. */
  coin: string;
  /** HIP-3 only: the dex the position belongs to. */
  dex?: string;
  /** Signed position size in base units (negative is short). */
  size: string;
  /** Position side. */
  side: Side0XArchiveHip3BuilderPerpsPositionsApi;
  /** Average entry price. */
  entryPrice: string | null;
  /** Mark price used for value and PnL. Null when no mark is available. */
  markPrice: string | null;
  /** Time of the mark price. */
  markTime: Date | null;
  /** Absolute position value in USD at the mark price. */
  positionValue: string | null;
  /** Unrealized PnL in USD at the mark price. */
  unrealizedPnl: string | null;
  /** Return on equity as a decimal ratio. Hyperliquid snapshot rows only. */
  returnOnEquity: string | null;
  /** Leverage of a position. */
  leverage: PositionLeverage;
  /** Maximum leverage allowed for the market. Hyperliquid snapshot rows only. */
  maxLeverage: number | null;
  /** Margin allocated to the position in USD. Hyperliquid snapshot rows only. */
  marginUsed: string | null;
  /** Liquidation price as reported for the position. Hyperliquid snapshot rows only. */
  liquidationPrice: string | null;
  /**
   * How `liquidation_price` should be read: `exact`, `not_published_cross`,
   * `changed_since_snapshot`, or `unavailable` (always `unavailable` on Lighter and on as-of
   * reconstructions).
   */
  liquidationPriceStatus: string;
  /**
   * Cumulative funding in USD (decimal strings). Null when not reported, including every Lighter
   * row and as-of reconstructions.
   */
  cumFunding: PositionCumulativeFunding;
  /** Start of the current position lifecycle. Null when it opened before coverage. */
  openedAt: Date | null;
  /**
   * Time the leverage, margin, and funding fields describe, which can differ from the hour.
   * Hyperliquid snapshot rows only.
   */
  snapshotAsOf: Date | null;
  /**
   * Quality of this row. `complete`, `partial` (a mark or entry is missing, so value and PnL fields
   * are null; or, on a Hyperliquid or HIP-3 snapshot, the position opened after `snapshot_as_of`,
   * so `leverage.type` is `unknown` and the leverage value, `margin_used`, `return_on_equity`, and
   * liquidation price are null), or `degraded`. Hyperliquid and HIP-3 reconstructions never carry
   * leverage, so it does not affect their quality. Lighter rows can also read `preliminary` (built
   * from real-time trades not yet reconciled), `unreconciled` (a market with no reconciled trades),
   * or `incomplete`. No row reads `complete` when its own data is not complete, or when its
   * snapshot has a problem that could not be pinned to specific rows. A small number of Hyperliquid
   * positions around three short windows in June and July 2025, where Hyperliquid's published fill
   * data has gaps, read `partial`.
   */
  quality: string;
  /** Lighter only: initial margin fraction at the last trade, as a decimal ratio. */
  initialMarginFraction?: string | null;
  /** Lighter only: isolated margin allocated to the position. */
  allocatedMargin?: string | null;
  /** Lighter only: `cross`, `isolated`, or `unknown`. */
  marginMode?: string;
  /** Lighter only: where the mark came from: `mark`, `last_trade`, `stale_mark`, or `none`. */
  markSource?: string;
  /** Lighter only: true when every trade behind the row is final (reconciled). */
  finalized?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSchema: Schema<Position> = s.object<Position>(
  {
    snapshotTs: s.optional(s.dateTime()),
    accountIndex: s.optional(s.string()),
    accountKind: s.optional(s.string()),
    symbol: s.string(),
    coin: s.string(),
    dex: s.optional(s.string()),
    size: s.string(),
    side: side0XArchiveHip3BuilderPerpsPositionsApiSchema,
    entryPrice: s.nullable(s.string()),
    markPrice: s.nullable(s.string()),
    markTime: s.nullable(s.dateTime()),
    positionValue: s.nullable(s.string()),
    unrealizedPnl: s.nullable(s.string()),
    returnOnEquity: s.nullable(s.string()),
    leverage: positionLeverageSchema,
    maxLeverage: s.nullable(s.int()),
    marginUsed: s.nullable(s.string()),
    liquidationPrice: s.nullable(s.string()),
    liquidationPriceStatus: s.string(),
    cumFunding: positionCumulativeFundingSchema,
    openedAt: s.nullable(s.dateTime()),
    snapshotAsOf: s.nullable(s.dateTime()),
    quality: s.string(),
    initialMarginFraction: s.optionalNullable(s.string()),
    allocatedMargin: s.optionalNullable(s.string()),
    marginMode: s.optional(s.string()),
    markSource: s.optional(s.string()),
    finalized: s.optional(s.boolean()),
    _keysMap: {
      snapshotTs: "snapshot_ts",
      accountIndex: "account_index",
      accountKind: "account_kind",
      entryPrice: "entry_price",
      markPrice: "mark_price",
      markTime: "mark_time",
      positionValue: "position_value",
      unrealizedPnl: "unrealized_pnl",
      returnOnEquity: "return_on_equity",
      maxLeverage: "max_leverage",
      marginUsed: "margin_used",
      liquidationPrice: "liquidation_price",
      liquidationPriceStatus: "liquidation_price_status",
      cumFunding: "cum_funding",
      openedAt: "opened_at",
      snapshotAsOf: "snapshot_as_of",
      initialMarginFraction: "initial_margin_fraction",
      allocatedMargin: "allocated_margin",
      marginMode: "margin_mode",
      markSource: "mark_source",
    },
  },
  { additionalProperties: s.json() },
);
