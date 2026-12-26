import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureGapSchema, type CaptureGap } from "./capture-gap.js";

/** All Of ResponseMeta, ApiMeta. */
export type ApiMeta = {
  /** Number of records returned */
  count?: number;
  /**
   * Present on cursor-paged routes: true when another page exists. `next_cursor` is present exactly
   * when it is true.
   */
  hasMore?: boolean;
  /**
   * Cursor for pagination (timestamp). Use this value as the `cursor` parameter to fetch the next
   * page of results.
   */
  nextCursor?: string | null;
  /** Unique request ID for support */
  requestId?: string;
  /** Present on per-symbol routes: the symbol the response covers. */
  symbol?: string;
  /**
   * Present on per-symbol routes: the venue the response covers, for example `hyperliquid` or
   * `hip3`.
   */
  venue?: string;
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
  /**
   * Positioning: the 5-minute close the records describe, equal to each record's `window_end`. SEC
   * facts: the `as_of` the answer was read at.
   */
  asOf?: Date;
  /**
   * Order book responses affected by periods when updates were not recorded. Present only when
   * there is at least one such period, together with `notice`. Hyperliquid, Spot, HIP-3 and HIP-4
   * REST L4 order book snapshots: present when the book could not be brought up to the requested
   * time because Hyperliquid L4 order book updates were not recorded before it, so it may be out of
   * date. L4 diffs and L4 history do not carry it. Lighter order book: the windows of this market
   * that contain the requested `timestamp`. Lighter order book history: the windows that the page
   * overlaps, oldest first. Not sent for Lighter on Robinhood Chain.
   */
  captureGaps?: CaptureGap[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiMetaSchema: Schema<ApiMeta> = s.object<ApiMeta>(
  {
    count: s.optional(s.int()),
    hasMore: s.optional(s.boolean()),
    nextCursor: s.optionalNullable(s.string()),
    requestId: s.optional(s.string()),
    symbol: s.optional(s.string()),
    venue: s.optional(s.string()),
    coverageFrom: s.optional(s.dateTime()),
    notice: s.optional(s.string()),
    finalizedThrough: s.optional(s.dateTime()),
    requestedEnd: s.optionalNullable(s.dateTime()),
    clampedTo: s.optionalNullable(s.dateTime()),
    preliminaryRowCount: s.optionalNullable(s.int()),
    builtThrough: s.optional(s.dateTime()),
    asOf: s.optional(s.dateTime()),
    captureGaps: s.optional(s.array(s.lazy(() => captureGapSchema))),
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
      captureGaps: "capture_gaps",
    },
  },
  { additionalProperties: s.json() },
);
