import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XarchiveHip3BuilderPerpsPositionsApiSchema,
  type Side0XarchiveHip3BuilderPerpsPositionsApi,
} from "./side0-xarchive-hip3-builder-perps-positions-api.js";

/**
 * One open position in a market-wide listing (`/positions/{symbol}` and bulk `/positions`). A lean
 * record: use the wallet or account routes for the full `Position`.
 */
export type MarketPosition = {
  /** Hour the row describes. Present on bulk `/positions` rows. */
  snapshotTs?: Date;
  /** Hyperliquid and HIP-3 only: wallet address holding the position (lowercase). */
  userAddress?: string;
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
  /** Signed position size in base units. */
  size: string;
  side: Side0XarchiveHip3BuilderPerpsPositionsApi;
  /** Average entry price. */
  entryPrice: string | null;
  /** Mark price. */
  markPrice: string | null;
  /** Absolute position value in USD. Listings sort by this value, largest first. */
  positionValue: string | null;
  /** Unrealized PnL in USD. */
  unrealizedPnl: string | null;
  /** `cross`, `isolated`, or `unknown` (Lighter: the margin mode). */
  leverageType: string;
  /** Reported liquidation price. Hyperliquid only; null on Lighter. */
  liquidationPrice: string | null;
  /**
   * Quality of this row. `complete`, `partial` (a mark or entry is missing, so value and PnL fields
   * are null; or, on Hyperliquid and HIP-3, the position opened after the clearinghouse snapshot
   * the row was built from, so `leverage_type` is `unknown` and `liquidation_price` is null), or
   * `degraded`. Lighter rows can also read `preliminary` (built from real-time trades not yet
   * reconciled), `unreconciled` (a market with no reconciled trades), or `incomplete`. No row reads
   * `complete` when its own data is not complete, or when its snapshot has a problem that could not
   * be pinned to specific rows. A small number of Hyperliquid positions around three short windows
   * in June and July 2025, where Hyperliquid's published fill data has gaps, read `partial`.
   */
  quality: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketPositionSchema: Schema<MarketPosition> = s.object<MarketPosition>(
  {
    snapshotTs: s.optional(s.dateTime()),
    userAddress: s.optional(s.string()),
    accountIndex: s.optional(s.string()),
    accountKind: s.optional(s.string()),
    symbol: s.string(),
    coin: s.string(),
    dex: s.optional(s.string()),
    size: s.string(),
    side: side0XarchiveHip3BuilderPerpsPositionsApiSchema,
    entryPrice: s.nullable(s.string()),
    markPrice: s.nullable(s.string()),
    positionValue: s.nullable(s.string()),
    unrealizedPnl: s.nullable(s.string()),
    leverageType: s.string(),
    liquidationPrice: s.nullable(s.string()),
    quality: s.string(),
    _keysMap: {
      snapshotTs: "snapshot_ts",
      userAddress: "user_address",
      accountIndex: "account_index",
      accountKind: "account_kind",
      entryPrice: "entry_price",
      markPrice: "mark_price",
      positionValue: "position_value",
      unrealizedPnl: "unrealized_pnl",
      leverageType: "leverage_type",
      liquidationPrice: "liquidation_price",
    },
  },
  { additionalProperties: s.json() },
);
