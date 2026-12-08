import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NVariantBhuskm = {
  _5: 5,
  _20: 20,
  _50: 50,
  _200: 200,
} as const;
export type NVariantBhuskm = (typeof NVariantBhuskm)[keyof typeof NVariantBhuskm] | (number & {});

export const nVariantBhuskmSchema: EnumSchema<NVariantBhuskm> = s.enumOf<NVariantBhuskm>(NVariantBhuskm);
