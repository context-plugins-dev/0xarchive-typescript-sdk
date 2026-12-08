import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Long and short aggregates of every open position in one market at one snapshot. Averages cover
 * only positions with a known entry (`*_positions_with_entry`). Shares are decimal ratios of the
 * side or total value held by the ten largest positions.
 */
export type MarketPositionsSummary = {
  /** Snapshot the aggregates describe. */
  snapshotTs: Date | null;
  symbol: string;
  /** Alias of `symbol`. */
  coin: string;
  /** HIP-3 only. */
  dex?: string;
  longCount: number;
  shortCount: number;
  /** Total long size in base units. */
  longSize: string;
  /** Total short size in base units. */
  shortSize: string;
  /** Total long value in USD. Null when any long position has no mark. */
  longValue: string | null;
  /** Total short value in USD. Null when any short position has no mark. */
  shortValue: string | null;
  /** Size-weighted average entry of long positions with a known entry. */
  longAvgEntryPrice: string | null;
  /** Size-weighted average entry of short positions with a known entry. */
  shortAvgEntryPrice: string | null;
  longPositionsWithEntry: number;
  shortPositionsWithEntry: number;
  /** Share of long value held by the ten largest long positions. */
  longTop10ValueShare: string | null;
  /** Share of short value held by the ten largest short positions. */
  shortTop10ValueShare: string | null;
  /** Share of total value held by the ten largest positions. */
  top10ValueShare: string | null;
  /**
   * `complete`, `partial`, or `degraded`, from this market's own rows. `partial`: a position has no
   * value, so the value totals and top-10 shares that include it are null, or, on Hyperliquid and
   * HIP-3, a position has no entry price, so it is left out of the average entry price
   * (`long_positions_with_entry` and `short_positions_with_entry` count the positions each average
   * covers). Leverage does not affect it.
   */
  quality: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketPositionsSummarySchema: Schema<MarketPositionsSummary> = s.object<MarketPositionsSummary>(
  {
    snapshotTs: s.nullable(s.dateTime()),
    symbol: s.string(),
    coin: s.string(),
    dex: s.optional(s.string()),
    longCount: s.int(),
    shortCount: s.int(),
    longSize: s.string(),
    shortSize: s.string(),
    longValue: s.nullable(s.string()),
    shortValue: s.nullable(s.string()),
    longAvgEntryPrice: s.nullable(s.string()),
    shortAvgEntryPrice: s.nullable(s.string()),
    longPositionsWithEntry: s.int(),
    shortPositionsWithEntry: s.int(),
    longTop10ValueShare: s.nullable(s.string()),
    shortTop10ValueShare: s.nullable(s.string()),
    top10ValueShare: s.nullable(s.string()),
    quality: s.string(),
    _keysMap: {
      snapshotTs: "snapshot_ts",
      longCount: "long_count",
      shortCount: "short_count",
      longSize: "long_size",
      shortSize: "short_size",
      longValue: "long_value",
      shortValue: "short_value",
      longAvgEntryPrice: "long_avg_entry_price",
      shortAvgEntryPrice: "short_avg_entry_price",
      longPositionsWithEntry: "long_positions_with_entry",
      shortPositionsWithEntry: "short_positions_with_entry",
      longTop10ValueShare: "long_top10_value_share",
      shortTop10ValueShare: "short_top10_value_share",
      top10ValueShare: "top10_value_share",
    },
  },
  { additionalProperties: s.json() },
);
