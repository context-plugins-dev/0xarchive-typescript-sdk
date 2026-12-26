import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PriceFormatSportsVenue = {
  Probability: "probability",
  Decimal: "decimal",
  American: "american",
} as const;
export type PriceFormatSportsVenue =
  | (typeof PriceFormatSportsVenue)[keyof typeof PriceFormatSportsVenue]
  | (string & {});

export const priceFormatSportsVenueSchema: EnumSchema<PriceFormatSportsVenue> =
  s.enumOf<PriceFormatSportsVenue>(PriceFormatSportsVenue);
