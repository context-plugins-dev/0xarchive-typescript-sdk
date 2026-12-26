import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Funding rate record */
export type FundingRate = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Funding timestamp (UTC) */
  timestamp: Date;
  /** Funding rate as a fractional, non-annualized decimal (e.g., 0.0001 = 0.01%) */
  fundingRate: string;
  /** Premium component of funding rate */
  premium?: string | null;
  /**
   * Lighter's ID for the market. Present only on Lighter and Lighter on Robinhood Chain rows. A
   * market relisted under the same symbol gets a new ID. When an `interval` bucket spans a
   * relisting, the row covers the newer market.
   */
  marketId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fundingRateSchema: Schema<FundingRate> = s.object<FundingRate>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.dateTime(),
    fundingRate: s.string(),
    premium: s.optionalNullable(s.string()),
    marketId: s.optional(s.int()),
    _keysMap: {
      fundingRate: "funding_rate",
      marketId: "market_id",
    },
  },
  { additionalProperties: s.json() },
);
