import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketPositionsSummarySchema, type MarketPositionsSummary } from "./market-positions-summary.js";
import { sourceSchema, type Source } from "./source.js";
import { venueSchema, type Venue } from "./venue.js";

/**
 * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
 * milliseconds and comes from the data, never the request time.
 */
export type PositionsMeta = {
  /** Number of records returned. */
  count: number;
  /**
   * Signed, opaque cursor for the next page, bound to the request; present exactly when `has_more`
   * is `true`. Pass it back with the same parameters. A market cursor pins its snapshot; if that
   * snapshot is replaced or expires the next page answers 409 `snapshot_advanced`.
   */
  nextCursor?: string | null;
  /** Unique request ID for support. */
  requestId: string;
  /**
   * Instant the returned state describes: the snapshot tick or hour, or the requested as-of time.
   */
  asOf?: Date;
  /** Committed snapshot the response was read from. Market routes echo the resolved `hour` here. */
  snapshotTs?: Date;
  /**
   * How the rows were produced: `snapshot` (live or hourly snapshot), `reconstructed` (as-of state
   * between snapshots), or `changes` (change log), or `funding` (wallet funding payments).
   */
  source?: Source;
  /**
   * Completeness of the snapshot the response was read from: `complete`, `partial`, or `degraded`.
   * Rows carry their own `quality`. On Lighter and Robinhood Chain, snapshots from the latest day,
   * before the venue's daily trade reconcile, can read `degraded` while their rows read
   * `preliminary`; they read `complete` once the reconcile has run.
   */
  quality?: string;
  /**
   * True on current reads when the latest snapshot is older than 12 minutes; paired with `notice`.
   */
  stale?: boolean;
  /**
   * Every event before this instant is built into the change log and as-of state. Reads are clamped
   * to it.
   */
  builtThrough?: Date;
  /**
   * Every event before this instant is final and will not be re-derived (Lighter: the trade
   * finalization watermark). Never later than `built_through`.
   */
  finalizedThrough?: Date;
  /** The `end` or `timestamp` the caller asked for, echoed when the read was clamped. */
  requestedEnd?: Date;
  /** Boundary the read was clamped to (`built_through`). Present only when clamped. */
  clampedTo?: Date;
  /**
   * Market listings, first page only: aggregates over the whole filtered result set, not just this
   * page.
   */
  totals?: MarketPositionsSummary;
  /**
   * Coverage start, present with `notice` when the request falls before coverage or the address has
   * no recorded activity.
   */
  coverageFrom?: Date;
  /** Human-readable advisory: before coverage, no recorded activity, or a stale snapshot. */
  notice?: string;
  /**
   * Cursor-paged routes: whether another page follows. `next_cursor` is present exactly when this
   * is `true`. A final page can be empty when the previous page was exactly full; `has_more` is
   * `false` on it.
   */
  hasMore?: boolean;
  /**
   * Per-symbol routes: the canonical public symbol the response describes (for example `BTC`,
   * `xyz:TSLA`, `HYPE-USDC`, `#0`).
   */
  symbol?: string;
  /** Per-symbol routes: the venue the response describes. */
  venue?: Venue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionsMetaSchema: Schema<PositionsMeta> = s.object<PositionsMeta>(
  {
    count: s.int(),
    nextCursor: s.optionalNullable(s.string()),
    requestId: s.string(),
    asOf: s.optional(s.dateTime()),
    snapshotTs: s.optional(s.dateTime()),
    source: s.optional(s.lazy(() => sourceSchema)),
    quality: s.optional(s.string()),
    stale: s.optional(s.boolean()),
    builtThrough: s.optional(s.dateTime()),
    finalizedThrough: s.optional(s.dateTime()),
    requestedEnd: s.optional(s.dateTime()),
    clampedTo: s.optional(s.dateTime()),
    totals: s.optional(s.lazy(() => marketPositionsSummarySchema)),
    coverageFrom: s.optional(s.dateTime()),
    notice: s.optional(s.string()),
    hasMore: s.optional(s.boolean()),
    symbol: s.optional(s.string()),
    venue: s.optional(s.lazy(() => venueSchema)),
    _keysMap: {
      nextCursor: "next_cursor",
      requestId: "request_id",
      asOf: "as_of",
      snapshotTs: "snapshot_ts",
      builtThrough: "built_through",
      finalizedThrough: "finalized_through",
      requestedEnd: "requested_end",
      clampedTo: "clamped_to",
      coverageFrom: "coverage_from",
      hasMore: "has_more",
    },
  },
  { additionalProperties: s.json() },
);
