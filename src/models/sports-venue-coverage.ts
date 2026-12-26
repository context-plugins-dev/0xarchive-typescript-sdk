import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sportsGapSchema, type SportsGap } from "./sports-gap.js";

export type SportsVenueCoverage = {
  venue: string;
  name: string;
  /** First served instant; null until measured. */
  availableFrom: Date | null;
  /** In Unix ms. */
  availableFromMs: number | null;
  gaps: SportsGap[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsVenueCoverageSchema: Schema<SportsVenueCoverage> = s.object<SportsVenueCoverage>(
  {
    venue: s.string(),
    name: s.string(),
    availableFrom: s.nullable(s.dateTime()),
    availableFromMs: s.nullable(s.int()),
    gaps: s.array(s.lazy(() => sportsGapSchema)),
    _keysMap: {
      availableFrom: "available_from",
      availableFromMs: "available_from_ms",
    },
  },
  { additionalProperties: s.json() },
);
