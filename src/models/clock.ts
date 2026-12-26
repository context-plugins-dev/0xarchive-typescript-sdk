import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `block`: prices carry the chain's block time; `venue`: the venue's own time; `observed`: only the
 * time we received them (`time` is null).
 */
export const Clock = {
  Block: "block",
  Venue: "venue",
  Observed: "observed",
} as const;
export type Clock = (typeof Clock)[keyof typeof Clock] | (string & {});

export const clockSchema: EnumSchema<Clock> = s.enumOf<Clock>(Clock);
