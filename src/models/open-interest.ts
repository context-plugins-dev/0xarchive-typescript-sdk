import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Open interest snapshot with market context */
export type OpenInterest = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Snapshot timestamp (UTC) */
  timestamp: Date;
  /** Total open interest in contracts */
  openInterest: string;
  /** Mark price used for liquidations */
  markPrice?: string | null;
  /** Oracle price from external feed */
  oraclePrice?: string | null;
  /** 24-hour notional volume */
  dayNtlVolume?: string | null;
  /** Price 24 hours ago */
  prevDayPrice?: string | null;
  /** Current mid price */
  midPrice?: string | null;
  /** Impact bid price for liquidations */
  impactBidPrice?: string | null;
  /** Impact ask price for liquidations */
  impactAskPrice?: string | null;
  /**
   * Lighter's ID for the market. Present only on Lighter and Lighter on Robinhood Chain rows. A
   * market relisted under the same symbol gets a new ID. When an `interval` bucket spans a
   * relisting, the row covers the newer market.
   */
  marketId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openInterestSchema: Schema<OpenInterest> = s.object<OpenInterest>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.dateTime(),
    openInterest: s.string(),
    markPrice: s.optionalNullable(s.string()),
    oraclePrice: s.optionalNullable(s.string()),
    dayNtlVolume: s.optionalNullable(s.string()),
    prevDayPrice: s.optionalNullable(s.string()),
    midPrice: s.optionalNullable(s.string()),
    impactBidPrice: s.optionalNullable(s.string()),
    impactAskPrice: s.optionalNullable(s.string()),
    marketId: s.optional(s.int()),
    _keysMap: {
      openInterest: "open_interest",
      markPrice: "mark_price",
      oraclePrice: "oracle_price",
      dayNtlVolume: "day_ntl_volume",
      prevDayPrice: "prev_day_price",
      midPrice: "mid_price",
      impactBidPrice: "impact_bid_price",
      impactAskPrice: "impact_ask_price",
      marketId: "market_id",
    },
  },
  { additionalProperties: s.json() },
);
