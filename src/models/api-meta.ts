import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Response metadata */
export type ApiMeta = {
  /** Number of records returned */
  count?: number;
  /**
   * Cursor for pagination (timestamp). Use this value as the `cursor` parameter to fetch the next
   * page of results.
   */
  nextCursor?: string | null;
  /** Unique request ID for support */
  requestId?: string;
  /**
   * Earliest coverage for the requested symbol and data type. Present only when the requested
   * window ends before coverage begins.
   */
  coverageFrom?: Date;
  /**
   * Human-readable advisory about the response. Currently used when the requested window ends
   * before coverage begins for the symbol; may carry other advisories in future.
   */
  notice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiMetaSchema: Schema<ApiMeta> = s.object<ApiMeta>(
  {
    count: s.optional(s.int()),
    nextCursor: s.optionalNullable(s.string()),
    requestId: s.optional(s.string()),
    coverageFrom: s.optional(s.dateTime()),
    notice: s.optional(s.string()),
    _keysMap: {
      nextCursor: "next_cursor",
      requestId: "request_id",
      coverageFrom: "coverage_from",
    },
  },
  { additionalProperties: s.json() },
);
