import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeFreshnessSchema, type DataTypeFreshness } from "./data-type-freshness.js";

/**
 * Shared route-family freshness shape. Unsupported data-type buckets may be omitted; consult the
 * operation description for each family.
 */
export type CoinFreshness = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Exchange name */
  exchange: string;
  /** When the freshness was measured */
  measuredAt: Date;
  /** Freshness information for a single data type */
  orderbook?: DataTypeFreshness;
  /** Freshness information for a single data type */
  trades?: DataTypeFreshness;
  /** Freshness information for a single data type */
  funding?: DataTypeFreshness;
  /** Freshness information for a single data type */
  openInterest?: DataTypeFreshness;
  /** Freshness information for a single data type */
  liquidations?: DataTypeFreshness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinFreshnessSchema: Schema<CoinFreshness> = s.object<CoinFreshness>(
  {
    symbol: s.string(),
    coin: s.string(),
    exchange: s.string(),
    measuredAt: s.dateTime(),
    orderbook: s.optional(s.lazy(() => dataTypeFreshnessSchema)),
    trades: s.optional(s.lazy(() => dataTypeFreshnessSchema)),
    funding: s.optional(s.lazy(() => dataTypeFreshnessSchema)),
    openInterest: s.optional(s.lazy(() => dataTypeFreshnessSchema)),
    liquidations: s.optional(s.lazy(() => dataTypeFreshnessSchema)),
    _keysMap: {
      measuredAt: "measured_at",
      openInterest: "open_interest",
    },
  },
  { additionalProperties: s.json() },
);
