import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status0XArchiveSportsOddsApi = {
  Unknown: "unknown",
  Scheduled: "scheduled",
  Live: "live",
  Final: "final",
  Postponed: "postponed",
  Cancelled: "cancelled",
} as const;
export type Status0XArchiveSportsOddsApi =
  | (typeof Status0XArchiveSportsOddsApi)[keyof typeof Status0XArchiveSportsOddsApi]
  | (string & {});

export const status0XArchiveSportsOddsApiSchema: EnumSchema<Status0XArchiveSportsOddsApi> =
  s.enumOf<Status0XArchiveSportsOddsApi>(Status0XArchiveSportsOddsApi);
