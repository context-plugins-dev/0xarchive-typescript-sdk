import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `B` (buy) or `A` (sell). */
export const Side0XarchiveHip3BuilderPerpsOrdersApi = {
  B: "B",
  A: "A",
} as const;
export type Side0XarchiveHip3BuilderPerpsOrdersApi =
  | (typeof Side0XarchiveHip3BuilderPerpsOrdersApi)[keyof typeof Side0XarchiveHip3BuilderPerpsOrdersApi]
  | (string & {});

export const side0XarchiveHip3BuilderPerpsOrdersApiSchema: EnumSchema<Side0XarchiveHip3BuilderPerpsOrdersApi> =
  s.enumOf<Side0XarchiveHip3BuilderPerpsOrdersApi>(Side0XarchiveHip3BuilderPerpsOrdersApi);
