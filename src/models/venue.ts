import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Per-symbol routes: the venue the response describes. */
export const Venue = {
  Hyperliquid: "hyperliquid",
  Hip3: "hip3",
  Hip4: "hip4",
  Spot: "spot",
  Lighter: "lighter",
  RhLighter: "rh-lighter",
} as const;
export type Venue = (typeof Venue)[keyof typeof Venue] | (string & {});

export const venueSchema: EnumSchema<Venue> = s.enumOf<Venue>(Venue);
