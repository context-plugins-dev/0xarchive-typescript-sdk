import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LookbackVariantGkpseh = {
  _7D: "7d",
  _14D: "14d",
} as const;
export type LookbackVariantGkpseh =
  | (typeof LookbackVariantGkpseh)[keyof typeof LookbackVariantGkpseh]
  | (string & {});

export const lookbackVariantGkpsehSchema: EnumSchema<LookbackVariantGkpseh> =
  s.enumOf<LookbackVariantGkpseh>(LookbackVariantGkpseh);
