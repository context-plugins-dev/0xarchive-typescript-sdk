import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Venue, as `meta.venue` names it. `all` marks a datatype that is not tied to one venue: the sports
 * odds rows (`sports_events`, `sports_odds`) and the SEC rows (`sec_filings`, `sec_facts`,
 * `sec_documents`).
 */
export const Venue0XArchiveSystemApi = {
  Hyperliquid: "hyperliquid",
  Hip3: "hip3",
  Hip4: "hip4",
  Spot: "spot",
  Lighter: "lighter",
  RhLighter: "rh-lighter",
  All: "all",
} as const;
export type Venue0XArchiveSystemApi =
  | (typeof Venue0XArchiveSystemApi)[keyof typeof Venue0XArchiveSystemApi]
  | (string & {});

export const venue0XArchiveSystemApiSchema: EnumSchema<Venue0XArchiveSystemApi> =
  s.enumOf<Venue0XArchiveSystemApi>(Venue0XArchiveSystemApi);
