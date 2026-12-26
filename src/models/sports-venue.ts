import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clockSchema, type Clock } from "./clock.js";
import { feeScheduleSchema, type FeeSchedule } from "./fee-schedule.js";
import { kindSportsVenueSchema, type KindSportsVenue } from "./kind-sports-venue.js";
import { priceFormatSportsVenueSchema, type PriceFormatSportsVenue } from "./price-format-sports-venue.js";

export type SportsVenue = {
  venue: string;
  name: string;
  kind: KindSportsVenue;
  priceFormat: PriceFormatSportsVenue;
  /**
   * `block`: prices carry the chain's block time; `venue`: the venue's own time; `observed`: only
   * the time we received them (`time` is null).
   */
  clock: Clock;
  hasBid: boolean;
  /**
   * The fee schedule in force now: its id, the first day it applies and where the figure comes
   * from. Null when the venue has no sourced schedule.
   */
  feeSchedule: FeeSchedule | null;
  /** First served instant; null until measured. */
  availableFrom: Date | null;
  /** In Unix ms. */
  availableFromMs: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsVenueSchema: Schema<SportsVenue> = s.object<SportsVenue>(
  {
    venue: s.string(),
    name: s.string(),
    kind: kindSportsVenueSchema,
    priceFormat: priceFormatSportsVenueSchema,
    clock: clockSchema,
    hasBid: s.boolean(),
    feeSchedule: s.nullable(s.lazy(() => feeScheduleSchema)),
    availableFrom: s.nullable(s.dateTime()),
    availableFromMs: s.nullable(s.int()),
    _keysMap: {
      priceFormat: "price_format",
      hasBid: "has_bid",
      feeSchedule: "fee_schedule",
      availableFrom: "available_from",
      availableFromMs: "available_from_ms",
    },
  },
  { additionalProperties: s.json() },
);
