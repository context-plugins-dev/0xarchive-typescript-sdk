import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Side0XarchiveHip3BuilderPerpsPositionsApi = {
  Long: "long",
  Short: "short",
} as const;
export type Side0XarchiveHip3BuilderPerpsPositionsApi =
  | (typeof Side0XarchiveHip3BuilderPerpsPositionsApi)[keyof typeof Side0XarchiveHip3BuilderPerpsPositionsApi]
  | (string & {});

export const side0XarchiveHip3BuilderPerpsPositionsApiSchema: EnumSchema<Side0XarchiveHip3BuilderPerpsPositionsApi> =
  s.enumOf<Side0XarchiveHip3BuilderPerpsPositionsApi>(Side0XarchiveHip3BuilderPerpsPositionsApi);
