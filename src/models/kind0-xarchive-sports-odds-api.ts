import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind0XArchiveSportsOddsApi = {
  New: "new",
  Change: "change",
  Removed: "removed",
} as const;
export type Kind0XArchiveSportsOddsApi =
  | (typeof Kind0XArchiveSportsOddsApi)[keyof typeof Kind0XArchiveSportsOddsApi]
  | (string & {});

export const kind0XArchiveSportsOddsApiSchema: EnumSchema<Kind0XArchiveSportsOddsApi> =
  s.enumOf<Kind0XArchiveSportsOddsApi>(Kind0XArchiveSportsOddsApi);
