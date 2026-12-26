import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StartPrecision = {
  Unknown: "unknown",
  Exact: "exact",
  Approx: "approx",
  Date: "date",
} as const;
export type StartPrecision = (typeof StartPrecision)[keyof typeof StartPrecision] | (string & {});

export const startPrecisionSchema: EnumSchema<StartPrecision> = s.enumOf<StartPrecision>(StartPrecision);
