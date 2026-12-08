import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Account summary. Hyperliquid and HIP-3 carry the perp clearinghouse fields of one account (HIP-3:
 * one per dex). Lighter carries position aggregates only (`account_index`, totals, and counts). A
 * total is null when any position in it has no mark, never a partial sum.
 */
export type AccountSummary = {
  /** Hour the row describes. Present on hourly history rows only. */
  snapshotTs?: Date;
  /** Lighter only: account index as a string. */
  accountIndex?: string;
  /** HIP-3 only: dex the account summary belongs to. */
  dex?: string;
  /** Hyperliquid and HIP-3 only: account value in USD. */
  accountValue?: string | null;
  /** Hyperliquid and HIP-3 only: cross-margin account value in USD. */
  crossAccountValue?: string | null;
  /** Hyperliquid and HIP-3 only: collateral in USD. */
  collateral?: string | null;
  /** Hyperliquid and HIP-3 only: total margin used in USD. */
  totalMarginUsed?: string | null;
  /** Hyperliquid and HIP-3 only: cross maintenance margin used in USD. */
  crossMaintenanceMarginUsed?: string | null;
  /**
   * Hyperliquid and HIP-3 only: withdrawable amount in USD. Null outside the periods where it was
   * captured.
   */
  withdrawable?: string | null;
  /** Sum of absolute position values in USD. */
  totalPositionValue: string | null;
  /** Sum of unrealized PnL in USD. */
  totalUnrealizedPnl: string | null;
  /** Value of long positions in USD. */
  longValue: string | null;
  /** Value of short positions in USD. */
  shortValue: string | null;
  /** Number of open positions. */
  nPositions: number;
  /**
   * Hyperliquid and HIP-3 only: account abstraction mode, `standard`, `unified`, `portfolio`,
   * `dex_abstraction`, or `unknown`.
   */
  accountMode?: string;
  /** Hyperliquid and HIP-3 only: time the clearinghouse fields describe. */
  snapshotAsOf?: Date | null;
  /**
   * `complete`, `partial` (a total is null, or, on Hyperliquid and HIP-3, `account_value` and the
   * other balances are null, as they are for an account that was not in the clearinghouse snapshot
   * at `snapshot_as_of`), or `degraded`. Leverage does not affect it.
   */
  quality: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSummarySchema: Schema<AccountSummary> = s.object<AccountSummary>(
  {
    snapshotTs: s.optional(s.dateTime()),
    accountIndex: s.optional(s.string()),
    dex: s.optional(s.string()),
    accountValue: s.optionalNullable(s.string()),
    crossAccountValue: s.optionalNullable(s.string()),
    collateral: s.optionalNullable(s.string()),
    totalMarginUsed: s.optionalNullable(s.string()),
    crossMaintenanceMarginUsed: s.optionalNullable(s.string()),
    withdrawable: s.optionalNullable(s.string()),
    totalPositionValue: s.nullable(s.string()),
    totalUnrealizedPnl: s.nullable(s.string()),
    longValue: s.nullable(s.string()),
    shortValue: s.nullable(s.string()),
    nPositions: s.int(),
    accountMode: s.optional(s.string()),
    snapshotAsOf: s.optionalNullable(s.dateTime()),
    quality: s.string(),
    _keysMap: {
      snapshotTs: "snapshot_ts",
      accountIndex: "account_index",
      accountValue: "account_value",
      crossAccountValue: "cross_account_value",
      totalMarginUsed: "total_margin_used",
      crossMaintenanceMarginUsed: "cross_maintenance_margin_used",
      totalPositionValue: "total_position_value",
      totalUnrealizedPnl: "total_unrealized_pnl",
      longValue: "long_value",
      shortValue: "short_value",
      nPositions: "n_positions",
      accountMode: "account_mode",
      snapshotAsOf: "snapshot_as_of",
    },
  },
  { additionalProperties: s.json() },
);
