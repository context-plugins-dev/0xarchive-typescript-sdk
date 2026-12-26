import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `ok`; `partial` while the method's 7-day lookbacks were not yet full; `quarantined` when an input
 * of the bucket failed a continuity check, so the winners' and losers' figures are null. Intent
 * buckets and `mm_usd` are always served.
 */
export const Quality = {
  Ok: "ok",
  Partial: "partial",
  Quarantined: "quarantined",
} as const;
export type Quality = (typeof Quality)[keyof typeof Quality] | (string & {});

export const qualitySchema: EnumSchema<Quality> = s.enumOf<Quality>(Quality);
