import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** HIP-3 Builder Perps instrument with latest market data. Derived from live open interest data. */
export type Hip3Instrument = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Full coin name (e.g., km:US500, xyz:XYZ100) (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Builder namespace (e.g., km, xyz) */
  namespace: string;
  /** Ticker within the namespace (e.g., US500, XYZ100) */
  ticker: string;
  /** Latest mark price */
  markPrice?: number | null;
  /** Latest open interest */
  openInterest?: number | null;
  /** Latest mid price */
  midPrice?: number | null;
  /** Timestamp of latest data point */
  latestTimestamp?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip3InstrumentSchema: Schema<Hip3Instrument> = s.object<Hip3Instrument>(
  {
    symbol: s.string(),
    coin: s.string(),
    namespace: s.string(),
    ticker: s.string(),
    markPrice: s.optionalNullable(s.float64()),
    openInterest: s.optionalNullable(s.float64()),
    midPrice: s.optionalNullable(s.float64()),
    latestTimestamp: s.optionalNullable(s.dateTime()),
    _keysMap: {
      markPrice: "mark_price",
      openInterest: "open_interest",
      midPrice: "mid_price",
      latestTimestamp: "latest_timestamp",
    },
  },
  { additionalProperties: s.json() },
);
