import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Per-symbol routes: the venue the response describes. */
export const VenueResponseMeta = {
  Hyperliquid: "hyperliquid",
  Hip3: "hip3",
  Hip4: "hip4",
  Spot: "spot",
  Lighter: "lighter",
  RhLighter: "rh-lighter",
} as const;
export type VenueResponseMeta = (typeof VenueResponseMeta)[keyof typeof VenueResponseMeta] | (string & {});

export const venueResponseMetaSchema: EnumSchema<VenueResponseMeta> =
  s.enumOf<VenueResponseMeta>(VenueResponseMeta);
