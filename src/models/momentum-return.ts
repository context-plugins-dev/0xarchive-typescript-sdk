import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lookbackSchema, type Lookback } from "./lookback.js";
import { momentumHoldingSchema, type MomentumHolding } from "./momentum-holding.js";
import { universeSchema, type Universe } from "./universe.js";

/** One bucket of the momentum factor's returns. */
export type MomentumReturn = {
  /** Bucket open time, RFC 3339 UTC. */
  timestamp: Date;
  /** `timestamp` as Unix milliseconds. */
  timestampMs: number;
  /**
   * The close of the last hour the bucket holds: the bucket's end, or, for the bucket still
   * forming, the newest settled hour close.
   */
  calculatedAt: Date;
  /** `calculated_at` as Unix milliseconds. */
  calculatedAtMs: number;
  /** The lookback the record is built on. */
  lookback: Lookback;
  /** The universe the factor is built on. */
  universe: Universe;
  /** Version of the method: `momentum/1`. */
  method: string;
  /**
   * The factor's return over the bucket, `long_ret - short_ret`, as a fraction: the sum of its
   * hourly returns, simple and not compounded, gross of fees and funding.
   */
  ret: number;
  /** The long leg's return over the bucket, summed over its hours. */
  longRet: number;
  /**
   * The short leg's return over the bucket, summed over its hours: the return of the perps held
   * short, so a rise in them lowers `ret`.
   */
  shortRet: number;
  /**
   * The hours summed: 24 in a whole `1d` bucket and 1 in a `1h` bucket; fewer in the bucket still
   * forming and in the first bucket of the series.
   */
  hours: number;
  /** Perps in the long leg at the bucket's last hour. */
  longs: number;
  /** Perps in the short leg at the bucket's last hour. */
  shorts: number;
  /**
   * Only with `holdings=true`: the weights of the rebalance in force at the bucket's last hour,
   * longs first and then shorts, each by rising score.
   */
  holdings?: MomentumHolding[];
  /**
   * The bucket has closed and every candle its hours use is final. A final bucket changes only if
   * those candles are rebuilt.
   */
  isFinal: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const momentumReturnProperties: s.Shape<MomentumReturn> = {
  timestamp: s.dateTime(),
  timestampMs: s.int(),
  calculatedAt: s.dateTime(),
  calculatedAtMs: s.int(),
  lookback: lookbackSchema,
  universe: universeSchema,
  method: s.string(),
  ret: s.float64(),
  longRet: s.float64(),
  shortRet: s.float64(),
  hours: s.int(),
  longs: s.int(),
  shorts: s.int(),
  holdings: s.optional(s.array(s.lazy(() => momentumHoldingSchema))),
  isFinal: s.boolean(),
  _keysMap: {
    timestampMs: "timestamp_ms",
    calculatedAt: "calculated_at",
    calculatedAtMs: "calculated_at_ms",
    longRet: "long_ret",
    shortRet: "short_ret",
    isFinal: "is_final",
  },
};

export const momentumReturnInternalSchema: Schema<MomentumReturn> = s.object<MomentumReturn>(
  momentumReturnProperties,
  { additionalProperties: s.json() },
);

export const momentumReturnSchema: Schema<MomentumReturn> = s.lazySchema(() =>
  s.object<MomentumReturn>(
    {
      ...momentumReturnProperties,
      hours: s.int().check(s.gte(1)),
      longs: s.int().check(s.gte(0)),
      shorts: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
