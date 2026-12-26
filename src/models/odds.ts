import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sportsVenueOddsSchema, type SportsVenueOdds } from "./sports-venue-odds.js";

/** The current main line of every market on every venue. */
export type Odds = {
  venues: SportsVenueOdds[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oddsSchema: Schema<Odds> = s.object<Odds>(
  {
    venues: s.array(s.lazy(() => sportsVenueOddsSchema)),
  },
  { additionalProperties: s.json() },
);
