import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** B = bid, A = ask. */
export const SideDatum = {
  B: "B",
  A: "A",
} as const;
export type SideDatum = (typeof SideDatum)[keyof typeof SideDatum] | (string & {});

export const sideDatumSchema: EnumSchema<SideDatum> = s.enumOf<SideDatum>(SideDatum);
