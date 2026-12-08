import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { venueResponseMetaSchema, type VenueResponseMeta } from "./venue-response-meta.js";

/**
 * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add `count`;
 * cursor-paged routes add `has_more` and, when another page follows, `next_cursor`; per-symbol
 * routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
 */
export type ResponseMeta0XarchiveSystemApi = {
  /** Number of records returned */
  count?: number;
  /**
   * Cursor-paged routes: whether another page follows. `next_cursor` is present exactly when this
   * is `true`. A final page can be empty when the previous page was exactly full; `has_more` is
   * `false` on it.
   */
  hasMore?: boolean;
  /**
   * Opaque cursor for the next page, present exactly when `has_more` is `true`. Pass it back
   * unchanged as `cursor` with the same filters. Do not parse or construct it.
   */
  nextCursor?: string;
  /** Unique request ID for support */
  requestId: string;
  /**
   * Per-symbol routes: the canonical public symbol the response describes (for example `BTC`,
   * `xyz:TSLA`, `HYPE-USDC`, `#0`).
   */
  symbol?: string;
  /** Per-symbol routes: the venue the response describes. */
  venue?: VenueResponseMeta;
  /**
   * Earliest coverage for the requested symbol and data type. Present only when the requested
   * window ends before coverage begins.
   */
  coverageFrom?: Date;
  /**
   * Human-readable advisory about the response. Used when the requested window ends before coverage
   * begins for the symbol, and on CVD responses that are one page of several; may carry other
   * advisories in future.
   */
  notice?: string;
  /**
   * Two-tier datasets (Lighter trades): data at or before this instant is final; later data is
   * preliminary.
   */
  finalizedThrough?: Date;
  /** The `end` the request asked for, echoed when it was clamped to `finalized_through`. */
  requestedEnd?: Date | null;
  /** The boundary the request's `end` was clamped to, when clamping occurred. */
  clampedTo?: Date | null;
  /**
   * Number of preliminary rows in this response, on routes that intentionally serve preliminary
   * data (Lighter `/recent`, trade intent).
   */
  preliminaryRowCount?: number | null;
  /**
   * Trade intent: how far the series is built. A second without a record had no trades up to this
   * instant; after it nothing is known yet.
   */
  builtThrough?: Date;
  /** Positioning: the 5-minute close the records describe, equal to each record's `window_end`. */
  asOf?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseMeta0XarchiveSystemApiSchema: Schema<ResponseMeta0XarchiveSystemApi> =
  s.object<ResponseMeta0XarchiveSystemApi>(
    {
      count: s.optional(s.int()),
      hasMore: s.optional(s.boolean()),
      nextCursor: s.optional(s.string()),
      requestId: s.string(),
      symbol: s.optional(s.string()),
      venue: s.optional(s.lazy(() => venueResponseMetaSchema)),
      coverageFrom: s.optional(s.dateTime()),
      notice: s.optional(s.string()),
      finalizedThrough: s.optional(s.dateTime()),
      requestedEnd: s.optionalNullable(s.dateTime()),
      clampedTo: s.optionalNullable(s.dateTime()),
      preliminaryRowCount: s.optionalNullable(s.int()),
      builtThrough: s.optional(s.dateTime()),
      asOf: s.optional(s.dateTime()),
      _keysMap: {
        hasMore: "has_more",
        nextCursor: "next_cursor",
        requestId: "request_id",
        coverageFrom: "coverage_from",
        finalizedThrough: "finalized_through",
        requestedEnd: "requested_end",
        clampedTo: "clamped_to",
        preliminaryRowCount: "preliminary_row_count",
        builtThrough: "built_through",
        asOf: "as_of",
      },
    },
    { additionalProperties: s.json() },
  );
