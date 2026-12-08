import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Public market symbol entry. */
export type SymbolEntry = {
  symbol: string;
  /** Venue-family key. The `exchange` filter of `/v1/symbols` takes the same values. */
  exchange: string;
  coverageFrom?: Date | null;
  coverageTo?: Date | null;
  dataTypes: string[];
  coverageByType?: Record<string, Date>;
  sizePerDay?: Record<string, number>;
  /** HIP-4 slug when available. */
  slug?: string | null;
  outcomePair?: string[] | null;
  displayTitle?: string | null;
  isSettled?: boolean | null;
  isActive?: boolean | null;
};

const symbolEntryProperties: s.Shape<SymbolEntry> = {
  symbol: s.string(),
  exchange: s.string(),
  coverageFrom: s.optionalNullable(s.dateTime()),
  coverageTo: s.optionalNullable(s.dateTime()),
  dataTypes: s.array(s.string()),
  coverageByType: s.optional(s.record(s.string(), s.dateTime())),
  sizePerDay: s.optional(s.record(s.string(), s.float64())),
  slug: s.optionalNullable(s.string()),
  outcomePair: s.optionalNullable(s.array(s.string())),
  displayTitle: s.optionalNullable(s.string()),
  isSettled: s.optionalNullable(s.boolean()),
  isActive: s.optionalNullable(s.boolean()),
  _keysMap: {
    coverageFrom: "coverage_from",
    coverageTo: "coverage_to",
    dataTypes: "data_types",
    coverageByType: "coverage_by_type",
    sizePerDay: "size_per_day",
    outcomePair: "outcome_pair",
    displayTitle: "display_title",
    isSettled: "is_settled",
    isActive: "is_active",
  },
};

export const symbolEntryInternalSchema: Schema<SymbolEntry> = s.object<SymbolEntry>(symbolEntryProperties);

export const symbolEntrySchema: Schema<SymbolEntry> = s.lazySchema(() =>
  s.object<SymbolEntry>({
    ...symbolEntryProperties,
    outcomePair: s.optionalNullable(s.array(s.string()).check(s.minLength(2), s.maxLength(2))),
  }),
);
