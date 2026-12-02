import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A gap in data coverage */
export type CoverageGap = {
  /** Start of gap (last data before gap) */
  start: Date;
  /** End of gap (first data after gap) */
  end: Date;
  /** Gap duration in minutes */
  durationMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageGapSchema: Schema<CoverageGap> = s.object<CoverageGap>(
  {
    start: s.dateTime(),
    end: s.dateTime(),
    durationMinutes: s.int(),
    _keysMap: {
      durationMinutes: "duration_minutes",
    },
  },
  { additionalProperties: s.json() },
);
