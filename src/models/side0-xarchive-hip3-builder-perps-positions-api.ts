import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Position side. */
export const Side0XArchiveHip3BuilderPerpsPositionsApi = {
  Long: "long",
  Short: "short",
} as const;
export type Side0XArchiveHip3BuilderPerpsPositionsApi =
  | (typeof Side0XArchiveHip3BuilderPerpsPositionsApi)[keyof typeof Side0XArchiveHip3BuilderPerpsPositionsApi]
  | (string & {});

export const side0XArchiveHip3BuilderPerpsPositionsApiSchema: EnumSchema<Side0XArchiveHip3BuilderPerpsPositionsApi> =
  s.enumOf<Side0XArchiveHip3BuilderPerpsPositionsApi>(Side0XArchiveHip3BuilderPerpsPositionsApi);
