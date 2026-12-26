import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusOpen0XArchiveSportsOddsApi = {
  Open: "open",
  Suspended: "suspended",
  Closed: "closed",
  Settled: "settled",
  Removed: "removed",
} as const;
export type StatusOpen0XArchiveSportsOddsApi =
  | (typeof StatusOpen0XArchiveSportsOddsApi)[keyof typeof StatusOpen0XArchiveSportsOddsApi]
  | (string & {});

export const statusOpen0XArchiveSportsOddsApiSchema: EnumSchema<StatusOpen0XArchiveSportsOddsApi> =
  s.enumOf<StatusOpen0XArchiveSportsOddsApi>(StatusOpen0XArchiveSportsOddsApi);
