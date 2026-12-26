import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindSportsVenue = {
  PredictionMarket: "prediction_market",
  Exchange: "exchange",
  Book: "book",
} as const;
export type KindSportsVenue = (typeof KindSportsVenue)[keyof typeof KindSportsVenue] | (string & {});

export const kindSportsVenueSchema: EnumSchema<KindSportsVenue> = s.enumOf<KindSportsVenue>(KindSportsVenue);
