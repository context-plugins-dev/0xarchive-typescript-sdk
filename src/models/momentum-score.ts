import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lookbackSchema, type Lookback } from "./lookback.js";

/** One perp's momentum reading at one hour. */
export type MomentumScore = {
  /** Hyperliquid core perp symbol. */
  symbol: string;
  /** The reading's instant: the close of its hour, RFC 3339 UTC. */
  timestamp: Date;
  /** `timestamp` as Unix milliseconds. */
  timestampMs: number;
  /** The lookback the record is built on. */
  lookback: Lookback;
  /** Version of the method: `momentum/1`. */
  method: string;
  /** The close-to-close return over the lookback, as a fraction (0.1 is 10%). */
  ret: number | null;
  /**
   * Hourly volatility over the last 30 days: the sample standard deviation of hourly returns, as a
   * fraction, not annualized.
   */
  vol: number | null;
  /** `ret / vol`, the value the perps are ranked on. */
  score: number;
  /**
   * The score's percentile rank among the perps in the reading, ties averaged: 1 is the strongest.
   */
  pctRank: number;
  /**
   * The fifth `pct_rank` falls in: 5 at 0.8 or more, the long leg's cut; 1 at 0.2 or less, the
   * short leg's.
   */
  quintile: number;
  /** The perp is in the factor's top-25 universe in force at the hour. */
  inTop25: boolean;
  /** The perp is in the factor's top-50 universe in force at the hour. */
  inTop50: boolean;
  /**
   * Every candle the reading uses is final. A final reading changes only if those candles are
   * rebuilt.
   */
  isFinal: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const momentumScoreProperties: s.Shape<MomentumScore> = {
  symbol: s.string(),
  timestamp: s.dateTime(),
  timestampMs: s.int(),
  lookback: lookbackSchema,
  method: s.string(),
  ret: s.nullable(s.float64()),
  vol: s.nullable(s.float64()),
  score: s.float64(),
  pctRank: s.float64(),
  quintile: s.int(),
  inTop25: s.boolean(),
  inTop50: s.boolean(),
  isFinal: s.boolean(),
  _keysMap: {
    timestampMs: "timestamp_ms",
    pctRank: "pct_rank",
    inTop25: "in_top25",
    inTop50: "in_top50",
    isFinal: "is_final",
  },
};

export const momentumScoreInternalSchema: Schema<MomentumScore> = s.object<MomentumScore>(
  momentumScoreProperties,
  { additionalProperties: s.json() },
);

export const momentumScoreSchema: Schema<MomentumScore> = s.lazySchema(() =>
  s.object<MomentumScore>(
    {
      ...momentumScoreProperties,
      pctRank: s.float64().check(s.gte(0), s.lte(1)),
      quintile: s.int().check(s.gte(1), s.lte(5)),
    },
    { additionalProperties: s.json() },
  ),
);
