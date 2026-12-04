import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * An instant: Unix milliseconds, or an RFC 3339 string such as `2026-01-01T00:00:00Z` (encode a `+`
 * offset as `%2B`). An unparsable value answers 400 `invalid_time_range`.
 */
export type TimeInput = Date | number;

export const timeInputSchema: Schema<TimeInput> = s.of<TimeInput>(s.union([s.dateTime(), s.int()]));
