import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Data freshness metrics */
export type DataFreshness = {
  orderbookLagMs?: number | null;
  fillsLagMs?: number | null;
  fundingLagMs?: number | null;
  oiLagMs?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataFreshnessSchema: Schema<DataFreshness> = s.object<DataFreshness>(
  {
    orderbookLagMs: s.optionalNullable(s.int()),
    fillsLagMs: s.optionalNullable(s.int()),
    fundingLagMs: s.optionalNullable(s.int()),
    oiLagMs: s.optionalNullable(s.int()),
    _keysMap: {
      orderbookLagMs: "orderbook_lag_ms",
      fillsLagMs: "fills_lag_ms",
      fundingLagMs: "funding_lag_ms",
      oiLagMs: "oi_lag_ms",
    },
  },
  { additionalProperties: s.json() },
);
