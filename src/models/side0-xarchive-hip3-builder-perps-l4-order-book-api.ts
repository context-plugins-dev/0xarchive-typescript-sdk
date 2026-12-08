import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Book side: B for bid or A for ask. */
export const Side0XarchiveHip3BuilderPerpsL4OrderBookApi = {
  B: "B",
  A: "A",
} as const;
export type Side0XarchiveHip3BuilderPerpsL4OrderBookApi =
  | (typeof Side0XarchiveHip3BuilderPerpsL4OrderBookApi)[keyof typeof Side0XarchiveHip3BuilderPerpsL4OrderBookApi]
  | (string & {});

export const side0XarchiveHip3BuilderPerpsL4OrderBookApiSchema: EnumSchema<Side0XarchiveHip3BuilderPerpsL4OrderBookApi> =
  s.enumOf<Side0XarchiveHip3BuilderPerpsL4OrderBookApi>(Side0XarchiveHip3BuilderPerpsL4OrderBookApi);
