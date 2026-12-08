import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Shared market-summary shape. Route families omit unsupported optional fields; consult the
 * operation description for family-specific applicability.
 */
export type CoinSummary = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /**
   * Time of the market data the summary is built from (UTC): the market-context sample its prices,
   * open interest and funding come from. When the open-interest and funding samples differ, the
   * older of the two; HIP-4 has no funding and uses the open-interest sample. Trailing 24-hour
   * totals do not set it. Never the request time. `null` when no market data was available.
   */
  timestamp: Date | null;
  /** Current mark price */
  markPrice?: string | null;
  /** Current oracle price */
  oraclePrice?: string | null;
  /** Current mid price */
  midPrice?: string | null;
  /** Current funding rate */
  fundingRate?: string | null;
  /** Current premium */
  premium?: string | null;
  /** Current open interest */
  openInterest?: string | null;
  /** 24-hour notional volume */
  volume24H?: string | null;
  /** Total 24h liquidation volume in USD */
  liquidationVolume24H?: number | null;
  /** Long 24h liquidation volume in USD */
  longLiquidationVolume24H?: number | null;
  /** Short 24h liquidation volume in USD */
  shortLiquidationVolume24H?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinSummarySchema: Schema<CoinSummary> = s.object<CoinSummary>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.nullable(s.dateTime()),
    markPrice: s.optionalNullable(s.string()),
    oraclePrice: s.optionalNullable(s.string()),
    midPrice: s.optionalNullable(s.string()),
    fundingRate: s.optionalNullable(s.string()),
    premium: s.optionalNullable(s.string()),
    openInterest: s.optionalNullable(s.string()),
    volume24H: s.optionalNullable(s.string()),
    liquidationVolume24H: s.optionalNullable(s.float64()),
    longLiquidationVolume24H: s.optionalNullable(s.float64()),
    shortLiquidationVolume24H: s.optionalNullable(s.float64()),
    _keysMap: {
      markPrice: "mark_price",
      oraclePrice: "oracle_price",
      midPrice: "mid_price",
      fundingRate: "funding_rate",
      openInterest: "open_interest",
      volume24H: "volume_24h",
      liquidationVolume24H: "liquidation_volume_24h",
      longLiquidationVolume24H: "long_liquidation_volume_24h",
      shortLiquidationVolume24H: "short_liquidation_volume_24h",
    },
  },
  { additionalProperties: s.json() },
);
