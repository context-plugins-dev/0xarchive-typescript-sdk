import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Position side. */
export const Side10XArchiveHip3BuilderPerpsPositionsApi = {
  Long: "long",
  Short: "short",
} as const;
export type Side10XArchiveHip3BuilderPerpsPositionsApi =
  | (typeof Side10XArchiveHip3BuilderPerpsPositionsApi)[keyof typeof Side10XArchiveHip3BuilderPerpsPositionsApi]
  | (string & {});

export const side10XArchiveHip3BuilderPerpsPositionsApiSchema: EnumSchema<Side10XArchiveHip3BuilderPerpsPositionsApi> =
  s.enumOf<Side10XArchiveHip3BuilderPerpsPositionsApi>(Side10XArchiveHip3BuilderPerpsPositionsApi);
