import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Venue, as `meta.venue` names it. */
export const Venue0XarchiveSystemApi = {
  Hyperliquid: "hyperliquid",
  Hip3: "hip3",
  Hip4: "hip4",
  Spot: "spot",
  Lighter: "lighter",
  RhLighter: "rh-lighter",
} as const;
export type Venue0XarchiveSystemApi =
  | (typeof Venue0XarchiveSystemApi)[keyof typeof Venue0XarchiveSystemApi]
  | (string & {});

export const venue0XarchiveSystemApiSchema: EnumSchema<Venue0XarchiveSystemApi> =
  s.enumOf<Venue0XarchiveSystemApi>(Venue0XarchiveSystemApi);
