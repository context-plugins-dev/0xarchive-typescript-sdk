import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XArchiveHip4OutcomesInstrumentsApiSchema,
  type Side0XArchiveHip4OutcomesInstrumentsApi,
} from "./side0-xarchive-hip4-outcomes-instruments-api.js";

/**
 * HIP-4 per-side open-interest record. Mirrors the HIP-3 OI shape and adds `outcome_id` and `side`.
 * `oracle_price` is omitted for HIP-4 (outcomes have no oracle feed). Note: `mark_price` is an
 * implied probability in [0,1], not a USD price; same field name as perps because Hyperliquid
 * upstream uses `markPx` for both.
 */
export type Hip4OpenInterestRecord = {
  /** `#`-prefixed per-side coin identifier */
  coin: string;
  /** Same value as `coin`. Provided for consistency with other venues. */
  symbol: string;
  /** Numeric outcome identifier */
  outcomeId: number;
  /** Side index: 0 = Yes, 1 = No */
  side: Side0XArchiveHip4OutcomesInstrumentsApi;
  /** Snapshot timestamp (UTC) */
  timestamp: Date;
  /** Open interest in contracts (notional currency: USDH) */
  openInterest: string;
  /**
   * Implied probability in [0,1], NOT a USD price. Same field name as perps because Hyperliquid
   * upstream uses `markPx` for both.
   */
  markPrice?: string | null;
  /** Mid price (probability in [0,1]) */
  midPrice?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip4OpenInterestRecordSchema: Schema<Hip4OpenInterestRecord> = s.object<Hip4OpenInterestRecord>(
  {
    coin: s.string(),
    symbol: s.string(),
    outcomeId: s.int(),
    side: side0XArchiveHip4OutcomesInstrumentsApiSchema,
    timestamp: s.dateTime(),
    openInterest: s.string(),
    markPrice: s.optionalNullable(s.string()),
    midPrice: s.optionalNullable(s.string()),
    _keysMap: {
      outcomeId: "outcome_id",
      openInterest: "open_interest",
      markPrice: "mark_price",
      midPrice: "mid_price",
    },
  },
  { additionalProperties: s.json() },
);
