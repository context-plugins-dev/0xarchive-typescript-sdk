import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { otherOutcomeSchema, type OtherOutcome } from "./other-outcome.js";
import { sportsMarketSchema, type SportsMarket } from "./sports-market.js";

export type SportsVenueOdds = {
  venue: string;
  venueName: string;
  venueEventIds: string[];
  /** False when the venue was not collecting at the instant: no prices are shown. */
  collected: boolean;
  /** HIP-4 only, when collected: the newest block in this state. */
  lastBlockNumber?: number;
  /**
   * HIP-4 only: the time of `last_block_number`; null when it is the state snapshot's own block.
   */
  blockTime?: Date | null;
  /** `block_time` in Unix ms. */
  blockTimeMs?: number | null;
  markets: SportsMarket[];
  /** With `outcomes=all` only. */
  otherOutcomes?: OtherOutcome[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsVenueOddsSchema: Schema<SportsVenueOdds> = s.object<SportsVenueOdds>(
  {
    venue: s.string(),
    venueName: s.string(),
    venueEventIds: s.array(s.string()),
    collected: s.boolean(),
    lastBlockNumber: s.optional(s.int()),
    blockTime: s.optionalNullable(s.dateTime()),
    blockTimeMs: s.optionalNullable(s.int()),
    markets: s.array(s.lazy(() => sportsMarketSchema)),
    otherOutcomes: s.optional(s.array(s.lazy(() => otherOutcomeSchema))),
    _keysMap: {
      venueName: "venue_name",
      venueEventIds: "venue_event_ids",
      lastBlockNumber: "last_block_number",
      blockTime: "block_time",
      blockTimeMs: "block_time_ms",
      otherOutcomes: "other_outcomes",
    },
  },
  { additionalProperties: s.json() },
);
