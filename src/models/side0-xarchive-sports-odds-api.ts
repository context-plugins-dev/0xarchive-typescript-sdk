import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The canonical side. For an outcome that is not on a canonical line (`outcomes=all`), the side of
 * the proposition it is the NO of.
 */
export const Side0XArchiveSportsOddsApi = {
  Home: "home",
  Away: "away",
  Draw: "draw",
  Over: "over",
  Under: "under",
} as const;
export type Side0XArchiveSportsOddsApi =
  | (typeof Side0XArchiveSportsOddsApi)[keyof typeof Side0XArchiveSportsOddsApi]
  | (string & {});

export const side0XArchiveSportsOddsApiSchema: EnumSchema<Side0XArchiveSportsOddsApi> =
  s.enumOf<Side0XArchiveSportsOddsApi>(Side0XArchiveSportsOddsApi);
