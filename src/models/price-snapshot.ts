import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Price snapshot with family-applicable price fields. Optional mark, oracle, or mid fields may be
 * omitted when that route family does not supply them.
 */
export type PriceSnapshot = {
  /** Snapshot timestamp (UTC) */
  timestamp: Date;
  /** Mark price */
  markPrice?: string | null;
  /** Oracle price */
  oraclePrice?: string | null;
  /** Mid price */
  midPrice?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceSnapshotSchema: Schema<PriceSnapshot> = s.object<PriceSnapshot>(
  {
    timestamp: s.dateTime(),
    markPrice: s.optionalNullable(s.string()),
    oraclePrice: s.optionalNullable(s.string()),
    midPrice: s.optionalNullable(s.string()),
    _keysMap: {
      markPrice: "mark_price",
      oraclePrice: "oracle_price",
      midPrice: "mid_price",
    },
  },
  { additionalProperties: s.json() },
);
