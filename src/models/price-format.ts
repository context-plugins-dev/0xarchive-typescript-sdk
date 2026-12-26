import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PriceFormat = {
  None: "none",
  Probability: "probability",
  Decimal: "decimal",
  American: "american",
} as const;
export type PriceFormat = (typeof PriceFormat)[keyof typeof PriceFormat] | (string & {});

export const priceFormatSchema: EnumSchema<PriceFormat> = s.enumOf<PriceFormat>(PriceFormat);
