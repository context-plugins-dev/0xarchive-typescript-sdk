import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `B` (buy) or `A` (sell). */
export const Side0XArchiveHip3BuilderPerpsOrdersApi = {
  B: "B",
  A: "A",
} as const;
export type Side0XArchiveHip3BuilderPerpsOrdersApi =
  | (typeof Side0XArchiveHip3BuilderPerpsOrdersApi)[keyof typeof Side0XArchiveHip3BuilderPerpsOrdersApi]
  | (string & {});

export const side0XArchiveHip3BuilderPerpsOrdersApiSchema: EnumSchema<Side0XArchiveHip3BuilderPerpsOrdersApi> =
  s.enumOf<Side0XArchiveHip3BuilderPerpsOrdersApi>(Side0XArchiveHip3BuilderPerpsOrdersApi);
