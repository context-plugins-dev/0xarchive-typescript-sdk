import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceSourceSchema, type PriceSource } from "./price-source.js";
import { qualitySchema, type Quality } from "./quality.js";

/**
 * One bucket of trade intent for one market. Both sides of every trade are counted, so the eight
 * intent buckets plus `mm_usd` sum to twice the bucket's traded notional, less delisting
 * settlements, which are in no bucket. Winners and losers are aggregates over the market's trailing
 * 72 hours: no wallet is named.
 */
export type TradeIntentBucket = {
  /** Bucket open time, RFC 3339 UTC. */
  timestamp: Date;
  /** `timestamp` as Unix milliseconds. */
  timestampMs: number;
  /** The price the bucket's end is marked at. Null on second intervals. */
  close: number | null;
  /**
   * Where `close` comes from: `mark`, `oracle` (a HIP-3 market without a stored mark), `carried`
   * (the last of those when none is recent) or `trade`. Null on second intervals.
   */
  priceSource: PriceSource | null;
  /** USD bought to open or increase a long. To the cent. */
  openLong: number;
  /** USD sold to open or increase a short. To the cent. */
  openShort: number;
  /**
   * USD sold to reduce or close a long at a profit (closed PnL above zero, not forced). To the
   * cent.
   */
  tpLong: number;
  /**
   * USD bought to reduce or close a short at a profit (closed PnL above zero, not forced). To the
   * cent.
   */
  tpShort: number;
  /**
   * USD sold to reduce or close a long at a loss or break-even, or by liquidation or
   * auto-deleveraging. To the cent.
   */
  stopLong: number;
  /**
   * USD bought to reduce or close a short at a loss or break-even, or by liquidation or
   * auto-deleveraging. To the cent.
   */
  stopShort: number;
  /** USD sold that took a position from long to short in one fill. To the cent. */
  flipLs: number;
  /** USD bought that took a position from short to long in one fill. To the cent. */
  flipSl: number;
  /**
   * USD traded by wallets classified as market makers, counted here instead of in an intent bucket.
   * To the cent.
   */
  mmUsd: number;
  /**
   * What the market's winners bought less what they sold in the bucket, in USD, weighted as the
   * cohort stood at the previous hour's close. Null when `quality` is `quarantined`.
   */
  winnersFlow: number | null;
  /** The same for the market's losers. */
  losersFlow: number | null;
  /**
   * The winners' net position in USD (long positive) at the bucket's end. Null on second intervals
   * and when `quality` is `quarantined`.
   */
  winnersNet: number | null;
  /**
   * The winners' gross position in USD at the bucket's end. Null on second intervals and when
   * `quality` is `quarantined`.
   */
  winnersGross: number | null;
  /**
   * The losers' net position in USD at the bucket's end. Null on second intervals and when
   * `quality` is `quarantined`.
   */
  losersNet: number | null;
  /**
   * The losers' gross position in USD at the bucket's end. Null on second intervals and when
   * `quality` is `quarantined`.
   */
  losersGross: number | null;
  /**
   * Winners counted at full weight. Null on second intervals and when `quality` is `quarantined`.
   */
  winnersCount: number | null;
  /**
   * Losers counted at full weight. Null on second intervals and when `quality` is `quarantined`.
   */
  losersCount: number | null;
  /**
   * `ok`; `partial` while the method's 7-day lookbacks were not yet full; `quarantined` when an
   * input of the bucket failed a continuity check, so the winners' and losers' figures are null.
   * Intent buckets and `mm_usd` are always served.
   */
  quality: Quality;
  /** The bucket is complete and will not change. */
  isFinal: boolean;
  /**
   * The bucket holds figures computed live after the archive's end. They are replaced by the
   * archived figures once those hours are built.
   */
  preliminary: boolean;
  /**
   * Where the bucket's preliminary figures begin: inside the bucket, or at its open when the whole
   * bucket is preliminary. Null when `preliminary` is false.
   */
  preliminaryFrom: Date | null;
  /** `preliminary_from` as Unix milliseconds. */
  preliminaryFromMs: number | null;
  /** Version of the method the bucket was computed with: `who/3`, or `who/2` on older rows. */
  method: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tradeIntentBucketSchema: Schema<TradeIntentBucket> = s.object<TradeIntentBucket>(
  {
    timestamp: s.dateTime(),
    timestampMs: s.int(),
    close: s.nullable(s.float64()),
    priceSource: s.nullable(s.lazy(() => priceSourceSchema)),
    openLong: s.float64(),
    openShort: s.float64(),
    tpLong: s.float64(),
    tpShort: s.float64(),
    stopLong: s.float64(),
    stopShort: s.float64(),
    flipLs: s.float64(),
    flipSl: s.float64(),
    mmUsd: s.float64(),
    winnersFlow: s.nullable(s.float64()),
    losersFlow: s.nullable(s.float64()),
    winnersNet: s.nullable(s.float64()),
    winnersGross: s.nullable(s.float64()),
    losersNet: s.nullable(s.float64()),
    losersGross: s.nullable(s.float64()),
    winnersCount: s.nullable(s.int()),
    losersCount: s.nullable(s.int()),
    quality: qualitySchema,
    isFinal: s.boolean(),
    preliminary: s.boolean(),
    preliminaryFrom: s.nullable(s.dateTime()),
    preliminaryFromMs: s.nullable(s.int()),
    method: s.string(),
    _keysMap: {
      timestampMs: "timestamp_ms",
      priceSource: "price_source",
      openLong: "open_long",
      openShort: "open_short",
      tpLong: "tp_long",
      tpShort: "tp_short",
      stopLong: "stop_long",
      stopShort: "stop_short",
      flipLs: "flip_ls",
      flipSl: "flip_sl",
      mmUsd: "mm_usd",
      winnersFlow: "winners_flow",
      losersFlow: "losers_flow",
      winnersNet: "winners_net",
      winnersGross: "winners_gross",
      losersNet: "losers_net",
      losersGross: "losers_gross",
      winnersCount: "winners_count",
      losersCount: "losers_count",
      isFinal: "is_final",
      preliminaryFrom: "preliminary_from",
      preliminaryFromMs: "preliminary_from_ms",
    },
  },
  { additionalProperties: s.json() },
);
