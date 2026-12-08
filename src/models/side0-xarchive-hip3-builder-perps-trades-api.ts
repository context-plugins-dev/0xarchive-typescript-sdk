import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trade side: 'B' (buy) or 'A' (sell/ask) */
export const Side0XarchiveHip3BuilderPerpsTradesApi = {
  A: "A",
  B: "B",
} as const;
export type Side0XarchiveHip3BuilderPerpsTradesApi =
  | (typeof Side0XarchiveHip3BuilderPerpsTradesApi)[keyof typeof Side0XarchiveHip3BuilderPerpsTradesApi]
  | (string & {});

export const side0XarchiveHip3BuilderPerpsTradesApiSchema: EnumSchema<Side0XarchiveHip3BuilderPerpsTradesApi> =
  s.enumOf<Side0XarchiveHip3BuilderPerpsTradesApi>(Side0XarchiveHip3BuilderPerpsTradesApi);
