import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kind0XArchiveSportsOddsApiSchema,
  type Kind0XArchiveSportsOddsApi,
} from "./kind0-xarchive-sports-odds-api.js";
import {
  marketType0XArchiveSportsOddsApiSchema,
  type MarketType0XArchiveSportsOddsApi,
} from "./market-type0-xarchive-sports-odds-api.js";
import { phaseSchema, type Phase } from "./phase.js";
import { priceFormatSchema, type PriceFormat } from "./price-format.js";
import {
  side0XArchiveSportsOddsApiSchema,
  type Side0XArchiveSportsOddsApi,
} from "./side0-xarchive-sports-odds-api.js";
import { sportsFeeAdjustedSchema, type SportsFeeAdjusted } from "./sports-fee-adjusted.js";
import {
  statusOpen0XArchiveSportsOddsApiSchema,
  type StatusOpen0XArchiveSportsOddsApi,
} from "./status-open0-xarchive-sports-odds-api.js";

export type SportsHistoryRow = {
  /**
   * The canonical side. For an outcome that is not on a canonical line (`outcomes=all`), the side
   * of the proposition it is the NO of.
   */
  side: Side0XArchiveSportsOddsApi;
  /**
   * The side's own line: its handicap on a spread (negative is the favourite), the total on a
   * total; null on a moneyline.
   */
  line: number | null;
  /** The NO side of a binary proposition. */
  negated: boolean;
  /** The venue's market id. */
  marketId: string;
  /** The venue's outcome id. */
  outcomeId: string;
  status: StatusOpen0XArchiveSportsOddsApi;
  phase: Phase;
  /**
   * Takeable price to back or buy the outcome, as implied probability (no fee, no margin removed).
   * Null: no offer.
   */
  prob: number | null;
  /** Decimal odds of `prob` (1 / prob). */
  decimal: number | null;
  /** American odds of `prob`, rounded. */
  american: number | null;
  /**
   * Exchanges and prediction markets: the best bid as a probability. Null for books or an empty bid
   * side.
   */
  bidProb: number | null;
  /** The venue's own number for `prob`, in `price_format`. */
  priceNative: number | null;
  priceFormat: PriceFormat;
  /**
   * The fee-inclusive price, computed when you read from the venue's fee schedule in force at the
   * price's time. Null where no schedule covers the venue or the instant.
   */
  feeAdjusted: SportsFeeAdjusted | null;
  /** The venue's (or the chain's) time of this price; null when the venue gives none. */
  time: Date | null;
  /** `time` in Unix ms. */
  timeMs: number | null;
  /** When the price was received; null for prices derived from the chain. */
  observedAt: Date | null;
  /** `observed_at` in Unix ms. */
  observedAtMs: number | null;
  /** Chain-derived prices only (HIP-4): the block number. */
  bn?: number;
  /** Chain-derived prices only: the block time. */
  blockTime?: Date | null;
  /** `block_time` in Unix ms. */
  blockTimeMs?: number | null;
  venue: string;
  marketType: MarketType0XArchiveSportsOddsApi;
  kind: Kind0XArchiveSportsOddsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsHistoryRowSchema: Schema<SportsHistoryRow> = s.object<SportsHistoryRow>(
  {
    side: side0XArchiveSportsOddsApiSchema,
    line: s.nullable(s.float64()),
    negated: s.boolean(),
    marketId: s.string(),
    outcomeId: s.string(),
    status: statusOpen0XArchiveSportsOddsApiSchema,
    phase: phaseSchema,
    prob: s.nullable(s.float64()),
    decimal: s.nullable(s.float64()),
    american: s.nullable(s.int()),
    bidProb: s.nullable(s.float64()),
    priceNative: s.nullable(s.float64()),
    priceFormat: priceFormatSchema,
    feeAdjusted: s.nullable(s.lazy(() => sportsFeeAdjustedSchema)),
    time: s.nullable(s.dateTime()),
    timeMs: s.nullable(s.int()),
    observedAt: s.nullable(s.dateTime()),
    observedAtMs: s.nullable(s.int()),
    bn: s.optional(s.int()),
    blockTime: s.optionalNullable(s.dateTime()),
    blockTimeMs: s.optionalNullable(s.int()),
    venue: s.string(),
    marketType: marketType0XArchiveSportsOddsApiSchema,
    kind: kind0XArchiveSportsOddsApiSchema,
    _keysMap: {
      marketId: "market_id",
      outcomeId: "outcome_id",
      bidProb: "bid_prob",
      priceNative: "price_native",
      priceFormat: "price_format",
      feeAdjusted: "fee_adjusted",
      timeMs: "time_ms",
      observedAt: "observed_at",
      observedAtMs: "observed_at_ms",
      blockTime: "block_time",
      blockTimeMs: "block_time_ms",
      marketType: "market_type",
    },
  },
  { additionalProperties: s.json() },
);
