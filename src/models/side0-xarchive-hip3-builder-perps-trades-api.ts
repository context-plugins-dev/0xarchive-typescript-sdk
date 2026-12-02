import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trade side: 'B' (buy) or 'A' (sell/ask) */
export const Side0XArchiveHip3BuilderPerpsTradesApi = {
  A: "A",
  B: "B",
} as const;
export type Side0XArchiveHip3BuilderPerpsTradesApi =
  | (typeof Side0XArchiveHip3BuilderPerpsTradesApi)[keyof typeof Side0XArchiveHip3BuilderPerpsTradesApi]
  | (string & {});

export const side0XArchiveHip3BuilderPerpsTradesApiSchema: EnumSchema<Side0XArchiveHip3BuilderPerpsTradesApi> =
  s.enumOf<Side0XArchiveHip3BuilderPerpsTradesApi>(Side0XArchiveHip3BuilderPerpsTradesApi);
