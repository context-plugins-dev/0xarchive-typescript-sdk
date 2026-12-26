import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oddsSchema, type Odds } from "./odds.js";
import { sportsTeamSchema, type SportsTeam } from "./sports-team.js";
import { sportsVenueEventSchema, type SportsVenueEvent } from "./sports-venue-event.js";
import { statusWithoutUnknownSchema, type StatusWithoutUnknown } from "./status-without-unknown.js";

export type SportsEventDetail = {
  eventId: string;
  /** Readable, not an id. */
  slug: string;
  league: string;
  /** League name. */
  leagueName: string | null;
  sport: string;
  home: SportsTeam;
  away: SportsTeam;
  /** False until a venue has said which side is home: home and away are then provisional. */
  homeKnown: boolean;
  neutralSite: boolean | null;
  scheduledStart: Date;
  scheduledStartMs: number;
  status: StatusWithoutUnknown;
  venues: SportsVenueEvent[];
  /** The current main line of every market on every venue. */
  odds: Odds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsEventDetailSchema: Schema<SportsEventDetail> = s.object<SportsEventDetail>(
  {
    eventId: s.string(),
    slug: s.string(),
    league: s.string(),
    leagueName: s.nullable(s.string()),
    sport: s.string(),
    home: sportsTeamSchema,
    away: sportsTeamSchema,
    homeKnown: s.boolean(),
    neutralSite: s.nullable(s.boolean()),
    scheduledStart: s.dateTime(),
    scheduledStartMs: s.int(),
    status: statusWithoutUnknownSchema,
    venues: s.array(s.lazy(() => sportsVenueEventSchema)),
    odds: oddsSchema,
    _keysMap: {
      eventId: "event_id",
      leagueName: "league_name",
      homeKnown: "home_known",
      neutralSite: "neutral_site",
      scheduledStart: "scheduled_start",
      scheduledStartMs: "scheduled_start_ms",
    },
  },
  { additionalProperties: s.json() },
);
