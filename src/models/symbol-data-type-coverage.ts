import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageGapSchema, type CoverageGap } from "./coverage-gap.js";
import { dataCadenceSchema, type DataCadence } from "./data-cadence.js";

/** Coverage for a symbol and data type */
export type SymbolDataTypeCoverage = {
  earliest: Date;
  latest: Date;
  totalRecords: number;
  /** 24-hour completeness percentage (0-100) */
  completeness: number;
  /** Historical coverage percentage (0-100) based on hours with data / total hours in range */
  historicalCoverage?: number | null;
  /** Detected data gaps within the requested time window */
  gaps: CoverageGap[];
  /** Empirical data cadence measurement (present when sufficient data exists) */
  cadence?: DataCadence;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const symbolDataTypeCoverageSchema: Schema<SymbolDataTypeCoverage> = s.object<SymbolDataTypeCoverage>(
  {
    earliest: s.dateTime(),
    latest: s.dateTime(),
    totalRecords: s.int(),
    completeness: s.float64(),
    historicalCoverage: s.optionalNullable(s.float64()),
    gaps: s.array(s.lazy(() => coverageGapSchema)),
    cadence: s.optional(s.lazy(() => dataCadenceSchema)),
    _keysMap: {
      totalRecords: "total_records",
      historicalCoverage: "historical_coverage",
    },
  },
  { additionalProperties: s.json() },
);
