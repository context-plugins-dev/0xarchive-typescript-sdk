import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The fee schedule in force now: its id, the first day it applies and where the figure comes from.
 * Null when the venue has no sourced schedule.
 */
export type FeeSchedule = {
  schedule: string;
  effectiveFrom: string;
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feeScheduleSchema: Schema<FeeSchedule> = s.object<FeeSchedule>(
  {
    schedule: s.string(),
    effectiveFrom: s.dateOnly(),
    source: s.string(),
    _keysMap: {
      effectiveFrom: "effective_from",
    },
  },
  { additionalProperties: s.json() },
);
