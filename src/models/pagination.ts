import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Pagination info */
export type Pagination = {
  /** Total number of items */
  total?: number;
  /** Page size limit */
  limit?: number;
  /** Current offset */
  offset?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationSchema: Schema<Pagination> = s.object<Pagination>(
  {
    total: s.optional(s.int()),
    limit: s.optional(s.int()),
    offset: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
