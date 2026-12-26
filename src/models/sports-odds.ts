import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sportsVenueOddsSchema, type SportsVenueOdds } from "./sports-venue-odds.js";

export type SportsOdds = {
  eventId: string;
  venues: SportsVenueOdds[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsOddsSchema: Schema<SportsOdds> = s.object<SportsOdds>(
  {
    eventId: s.string(),
    venues: s.array(s.lazy(() => sportsVenueOddsSchema)),
    _keysMap: {
      eventId: "event_id",
    },
  },
  { additionalProperties: s.json() },
);
