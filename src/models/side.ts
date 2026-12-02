import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Book side: B for bid, A for ask */
export const Side = {
  B: "B",
  A: "A",
} as const;
export type Side = (typeof Side)[keyof typeof Side] | (string & {});

export const sideSchema: EnumSchema<Side> = s.enumOf<Side>(Side);
