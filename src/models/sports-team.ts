import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SportsTeam = {
  teamId: string;
  /** Team name. */
  name: string | null;
  /** Short name. */
  short: string | null;
  /** Abbreviation. */
  abbr: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsTeamSchema: Schema<SportsTeam> = s.object<SportsTeam>(
  {
    teamId: s.string(),
    name: s.nullable(s.string()),
    short: s.nullable(s.string()),
    abbr: s.nullable(s.string()),
    _keysMap: {
      teamId: "team_id",
    },
  },
  { additionalProperties: s.json() },
);
