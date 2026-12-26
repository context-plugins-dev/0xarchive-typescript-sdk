import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SportsLeague = {
  league: string;
  name: string;
  sport: string;
  /** Outcomes in the game-winner market: 3 where a draw is a settled result. */
  way: number;
  venues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsLeagueSchema: Schema<SportsLeague> = s.object<SportsLeague>(
  {
    league: s.string(),
    name: s.string(),
    sport: s.string(),
    way: s.int(),
    venues: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
