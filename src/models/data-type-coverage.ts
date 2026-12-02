import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Coverage for a data type */
export type DataTypeCoverage = {
  /** Earliest available data timestamp */
  earliest?: Date;
  /** Latest available data timestamp */
  latest?: Date;
  /** Total number of records */
  totalRecords?: number;
  /** Number of symbols with data */
  symbols?: number;
  /** Data resolution (e.g., '1.2s', '1m') */
  resolution?: string | null;
  /** Current data lag */
  lag?: string | null;
  /** Completeness percentage (0-100) */
  completeness?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTypeCoverageSchema: Schema<DataTypeCoverage> = s.object<DataTypeCoverage>(
  {
    earliest: s.optional(s.dateTime()),
    latest: s.optional(s.dateTime()),
    totalRecords: s.optional(s.int()),
    symbols: s.optional(s.int()),
    resolution: s.optionalNullable(s.string()),
    lag: s.optionalNullable(s.string()),
    completeness: s.optional(s.float64()),
    _keysMap: {
      totalRecords: "total_records",
    },
  },
  { additionalProperties: s.json() },
);
