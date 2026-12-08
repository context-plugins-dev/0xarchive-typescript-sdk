import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The counts a moving-average breadth reading is made from. `above + at + below = eligible`;
 * `eligible + excluded_stale_price + excluded_short_history = candidates`.
 */
export type MaBreadthCounts = {
  /**
   * Every perp the venue has listed, from its first one-minute candle on, delisted perps included.
   */
  candidates: number;
  /** Candidates with a recent price and n days of history: the denominator of `value_pct`. */
  eligible: number;
  /** Eligible perps whose price is above their n-day moving average. */
  above: number;
  /** Eligible perps whose price equals their n-day moving average. */
  at: number;
  /** Eligible perps whose price is below their n-day moving average. */
  below: number;
  /**
   * Candidates with no one-minute close in the 24 hours before the reading. A delisted perp is
   * counted here from 24 hours after its last trade.
   */
  excludedStalePrice: number;
  /** Candidates younger than n UTC days before the reading's day. */
  excludedShortHistory: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const maBreadthCountsSchema: Schema<MaBreadthCounts> = s.object<MaBreadthCounts>(
  {
    candidates: s.int(),
    eligible: s.int(),
    above: s.int(),
    at: s.int(),
    below: s.int(),
    excludedStalePrice: s.int(),
    excludedShortHistory: s.int(),
    _keysMap: {
      excludedStalePrice: "excluded_stale_price",
      excludedShortHistory: "excluded_short_history",
    },
  },
  { additionalProperties: s.json() },
);
