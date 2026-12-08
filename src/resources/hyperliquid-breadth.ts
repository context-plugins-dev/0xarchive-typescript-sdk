import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseBreadthSnapshotArrayInternalSchema,
  type ApiResponseBreadthSnapshotArray,
} from "../models/api-response-breadth-snapshot-array.js";
import {
  apiResponseBreadthSnapshotInternalSchema,
  type ApiResponseBreadthSnapshot,
} from "../models/api-response-breadth-snapshot.js";
import {
  apiResponseMaBreadthReadingArrayInternalSchema,
  type ApiResponseMaBreadthReadingArray,
} from "../models/api-response-ma-breadth-reading-array.js";
import {
  apiResponseMaBreadthReadingInternalSchema,
  type ApiResponseMaBreadthReading,
} from "../models/api-response-ma-breadth-reading.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { Interval, intervalSchema } from "../models/interval.js";
import { nVariantBhuskmSchema, type NVariantBhuskm } from "../models/nvariant-bhuskm.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Hyperliquid core perpetual breadth: the percentage of eligible instruments above their current
 * UTC-session VWAP (every plan; namespace maps are always empty), and above their n-day moving
 * average (Build, Pro, Scale and Enterprise plans).
 */
export class HyperliquidBreadth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid breadth above the moving average history
   *
   * @remarks
   * Get the share of Hyperliquid core perps above their n-day moving average, bucket by bucket,
   * with the quartiles of how far above or below they are. `n` is required: 5, 20, 50 or 200.
   * Method `ma-breadth/1`: every perp Hyperliquid core has listed is a candidate from its first
   * one-minute candle on. A candidate's price is its last one-minute close before the reading; one
   * with no close in the 24 hours before is excluded as `excluded_stale_price`, which is where a
   * delisted perp is counted. Its average is the mean of its daily closes (each UTC day's last
   * one-minute close, carried through a day without one) over the n UTC days before the reading's
   * day; a younger perp is excluded as `excluded_short_history`. `value_pct` and `distance` are
   * null when nothing is eligible, never 0. `coverage_ratio` depends on n and falls as perps
   * delist: it is not a data-quality measure and is not comparable with breadth above session VWAP.
   * Included with the Build, Pro, Scale and Enterprise plans. A key on another plan receives 403
   * `forbidden` naming the dataset, the plans that include it and where to upgrade, and is not
   * charged.
   *
   * **Coverage:** each n starts on its own date: n = 5 from 2025-03-27, n = 20 from 2025-04-11, n =
   * 50 from 2025-05-11 and n = 200 from 2025-10-08, each at 00:00 UTC. A window that ends before
   * its n's start is empty with `meta.coverage_from` and `meta.notice`; a window that straddles it
   * is served from it.
   *
   * **Buckets:** each bucket carries its last reading, as of its end (`calculated_at`); the bucket
   * still forming carries the reading as of the newest settled minute, about 4 minutes before now.
   * Percentages are never averaged across buckets. Buckets open on UTC epoch boundaries (`1d` is
   * the UTC day).
   *
   * **Pagination:** a page holds up to `limit` buckets whose open is in `[start, end]`, oldest
   * first. Set both `start` and `end` when paging, because the default window moves with the clock,
   * and pass `meta.next_cursor` back with the other parameters unchanged until `meta.has_more` is
   * `false`. The cursor is opaque and is not a `calculated_at` value.
   *
   * **Finality:** `is_final` is true once every candle the reading uses is final; such a reading
   * changes only if those candles are rebuilt.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns Moving-average breadth readings
   *
   * @throws {@link HyperliquidBreadth.GetBreadthAboveMaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBreadthAboveMa(
    request: HyperliquidBreadth.GetBreadthAboveMaRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMaBreadthReadingArray, HyperliquidBreadth.GetBreadthAboveMaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/breadth/above-ma"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "n", value: request.n, schema: nVariantBhuskmSchema },
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "interval", value: request.interval, schema: s.defaulted(intervalSchema, Interval._1M) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseMaBreadthReadingArrayInternalSchema },
        errorFactory: HyperliquidBreadth.GetBreadthAboveMaError,
      },
      options,
    );
  }

  /**
   * Get current Hyperliquid breadth above the moving average
   *
   * @remarks
   * Get the newest one-minute reading of the share of Hyperliquid core perps above their n-day
   * moving average, as of the newest settled minute, about 4 minutes before now. It takes `n` only
   * and answers 400 `invalid_parameter` for any window parameter; use the history route for a
   * window. `n` is required: 5, 20, 50 or 200. Method `ma-breadth/1`: every perp Hyperliquid core
   * has listed is a candidate from its first one-minute candle on. A candidate's price is its last
   * one-minute close before the reading; one with no close in the 24 hours before is excluded as
   * `excluded_stale_price`, which is where a delisted perp is counted. Its average is the mean of
   * its daily closes (each UTC day's last one-minute close, carried through a day without one) over
   * the n UTC days before the reading's day; a younger perp is excluded as
   * `excluded_short_history`. `value_pct` and `distance` are null when nothing is eligible, never
   * 0. `coverage_ratio` depends on n and falls as perps delist: it is not a data-quality measure
   * and is not comparable with breadth above session VWAP. Included with the Build, Pro, Scale and
   * Enterprise plans. A key on another plan receives 403 `forbidden` naming the dataset, the plans
   * that include it and where to upgrade, and is not charged.
   *
   * **Coverage:** each n starts on its own date: n = 5 from 2025-03-27, n = 20 from 2025-04-11, n =
   * 50 from 2025-05-11 and n = 200 from 2025-10-08, each at 00:00 UTC.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns Current moving-average breadth reading
   *
   * @throws {@link HyperliquidBreadth.GetBreadthAboveMaCurrentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBreadthAboveMaCurrent(
    request: HyperliquidBreadth.GetBreadthAboveMaCurrentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMaBreadthReading, HyperliquidBreadth.GetBreadthAboveMaCurrentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/breadth/above-ma/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [{ name: "n", value: request.n, schema: nVariantBhuskmSchema }],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseMaBreadthReadingInternalSchema },
        errorFactory: HyperliquidBreadth.GetBreadthAboveMaCurrentError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid breadth above session VWAP history
   *
   * @remarks
   * Get historical aggregate Hyperliquid core perpetual breadth snapshots. Each row reports the
   * percentage of eligible instruments above their current UTC-session VWAP and its auditable
   * counts. Eligibility excludes instruments with no session volume or a last completed candle
   * older than 5 minutes. Coverage reflects per-instrument eligibility at the calculation cutoff.
   * `start` and `end` are Unix timestamps in milliseconds. If omitted, `start` defaults
   * independently to now minus 24 hours and `end` defaults to now; the start default is not derived
   * from a supplied `end`. The optional `interval` downsamples by selecting the last stored
   * snapshot in each bucket; percentages are never averaged because the denominator can vary. The
   * optional `cursor` is an epoch-millisecond timestamp from `meta.next_cursor` and is exclusive.
   * Validated snapshots are stored every minute when the calculation passes its invariants; failed
   * or invalid calculations do not create a row. `calculated_at` is the UTC cutoff used to
   * calculate each validated snapshot, not a source-freshness guarantee. Core history begins
   * 2026-08-24; values before 2026-08-31 13:43 UTC were recomputed from canonical settled candles
   * with a point-in-time registry, not synthesized. `counts.candidates` is the cumulative candidate
   * universe considered at each cutoff, not a fixed inventory and not guaranteed to increase
   * monotonically in historical data.
   *
   * @returns Historical Hyperliquid breadth snapshots
   *
   * @throws {@link HyperliquidBreadth.GetBreadthAboveVwapError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBreadthAboveVwap(
    request: HyperliquidBreadth.GetBreadthAboveVwapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseBreadthSnapshotArray, HyperliquidBreadth.GetBreadthAboveVwapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/breadth/above-vwap"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
        ],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseBreadthSnapshotArrayInternalSchema },
        errorFactory: HyperliquidBreadth.GetBreadthAboveVwapError,
      },
      options,
    );
  }

  /**
   * Get current Hyperliquid breadth above session VWAP
   *
   * @remarks
   * Get the latest validated aggregate percentage of eligible Hyperliquid core perpetual
   * instruments trading above their current UTC-session VWAP. Each instrument contributes one vote;
   * VWAP uses candle quote volume divided by base volume and compares the last completed 1-minute
   * candle close. The session resets at 00:00 UTC. Instruments with no session volume or a last
   * completed candle older than 5 minutes are excluded. Coverage reflects per-instrument
   * eligibility at the calculation cutoff. `value_pct` is null when no instruments are eligible,
   * never 0. Core perpetual responses always return empty `namespaces` maps; this route is
   * aggregate-only and does not expose per-symbol VWAPs. Validated snapshots are stored every
   * minute when the calculation passes its invariants; failed or invalid calculations do not create
   * a row. `calculated_at` is the UTC cutoff used to calculate the validated snapshot, not a
   * source-freshness guarantee. Core history begins 2026-08-24; values before 2026-08-31 13:43 UTC
   * were recomputed from canonical settled candles with a point-in-time registry, not synthesized.
   *
   * @returns Current Hyperliquid breadth snapshot
   *
   * @throws {@link HyperliquidBreadth.GetBreadthAboveVwapCurrentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBreadthAboveVwapCurrent(
    request: HyperliquidBreadth.GetBreadthAboveVwapCurrentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseBreadthSnapshot, HyperliquidBreadth.GetBreadthAboveVwapCurrentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/breadth/above-vwap/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseBreadthSnapshotInternalSchema },
        errorFactory: HyperliquidBreadth.GetBreadthAboveVwapCurrentError,
      },
      options,
    );
  }
}

export namespace HyperliquidBreadth {
  export type GetBreadthAboveMaRequest = {
    /**
     * The moving average's length in days. Required; there is no default, because each length
     * answers a different question and starts on its own date.
     */
    n: NVariantBhuskm;
    /**
     * Start of the window, inclusive. Defaults to 24 hours before `end`, so set it explicitly when
     * paging: the default moves with the clock. Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the window, inclusive. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Bucket width (default: 1m), on UTC epoch boundaries. Each bucket carries its last reading;
     * percentages are never averaged.
     *
     * @default Interval._1M
     */
    interval?: Interval;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /**
     * Buckets per page (default: 100, max: 1,000). A larger value is read as 1,000.
     *
     * @default 100
     */
    limit?: number;
    /**
     * Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it
     * selects the same shapes. Without the header every response keeps its existing shape. With it:
     *
     * - The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard
     *   `{success, data, meta}` envelope.
     * - Record times that are integer milliseconds by default become RFC 3339 UTC strings with
     *   millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order
     *   `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on
     *   Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels
     *   `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.
     * - Error bodies carry the contract `error_code` names: `invalid_parameter` instead of
     *   `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of
     *   `history_window_exceeded`, and `historical_range_exceeded` instead of
     *   `request_range_exceeded`; a malformed cursor that fails to parse answers 400
     *   `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`,
     *   malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and
     *   order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route
     *   families treat a malformed cursor as no cursor and return the first page; order flow
     *   answers 400 `invalid_query_params`. Malformed trade time inputs answer 400
     *   `invalid_time_range` with the header and 400 `invalid_query_params` without it.
     *
     * The response echoes the selected version in its own `0xArchive-Version` header.
     */
    XArchiveVersion0?: XArchiveVersion0;
  };

  export const getBreadthAboveMaRequestSchema: Schema<GetBreadthAboveMaRequest> = s.lazySchema(() =>
    s.object<GetBreadthAboveMaRequest>({
      n: nVariantBhuskmSchema,
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      interval: s.defaulted(intervalSchema, Interval._1M),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetBreadthAboveMaError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBreadthAboveMaError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetBreadthAboveMaCurrentRequest = {
    /**
     * The moving average's length in days. Required; there is no default, because each length
     * answers a different question and starts on its own date.
     */
    n: NVariantBhuskm;
    /**
     * Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it
     * selects the same shapes. Without the header every response keeps its existing shape. With it:
     *
     * - The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard
     *   `{success, data, meta}` envelope.
     * - Record times that are integer milliseconds by default become RFC 3339 UTC strings with
     *   millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order
     *   `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on
     *   Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels
     *   `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.
     * - Error bodies carry the contract `error_code` names: `invalid_parameter` instead of
     *   `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of
     *   `history_window_exceeded`, and `historical_range_exceeded` instead of
     *   `request_range_exceeded`; a malformed cursor that fails to parse answers 400
     *   `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`,
     *   malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and
     *   order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route
     *   families treat a malformed cursor as no cursor and return the first page; order flow
     *   answers 400 `invalid_query_params`. Malformed trade time inputs answer 400
     *   `invalid_time_range` with the header and 400 `invalid_query_params` without it.
     *
     * The response echoes the selected version in its own `0xArchive-Version` header.
     */
    XArchiveVersion0?: XArchiveVersion0;
  };

  export class GetBreadthAboveMaCurrentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBreadthAboveMaCurrentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetBreadthAboveVwapRequest = {
    /**
     * Start timestamp. Defaults independently to now minus 24 hours; this default is not derived
     * from a supplied `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of snapshots (default: 100, max: 1000). @default 100 */
    limit?: number;
    /**
     * Optional aggregation interval. Downsampled intervals select the last stored snapshot in each
     * bucket; percentages are never averaged.
     */
    interval?: Interval;
    /**
     * Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it
     * selects the same shapes. Without the header every response keeps its existing shape. With it:
     *
     * - The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard
     *   `{success, data, meta}` envelope.
     * - Record times that are integer milliseconds by default become RFC 3339 UTC strings with
     *   millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order
     *   `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on
     *   Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels
     *   `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.
     * - Error bodies carry the contract `error_code` names: `invalid_parameter` instead of
     *   `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of
     *   `history_window_exceeded`, and `historical_range_exceeded` instead of
     *   `request_range_exceeded`; a malformed cursor that fails to parse answers 400
     *   `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`,
     *   malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and
     *   order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route
     *   families treat a malformed cursor as no cursor and return the first page; order flow
     *   answers 400 `invalid_query_params`. Malformed trade time inputs answer 400
     *   `invalid_time_range` with the header and 400 `invalid_query_params` without it.
     *
     * The response echoes the selected version in its own `0xArchive-Version` header.
     */
    XArchiveVersion0?: XArchiveVersion0;
  };

  export const getBreadthAboveVwapRequestSchema: Schema<GetBreadthAboveVwapRequest> = s.lazySchema(() =>
    s.object<GetBreadthAboveVwapRequest>({
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      interval: s.optional(s.lazy(() => intervalSchema)),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetBreadthAboveVwapError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBreadthAboveVwapError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetBreadthAboveVwapCurrentRequest = {
    /**
     * Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it
     * selects the same shapes. Without the header every response keeps its existing shape. With it:
     *
     * - The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard
     *   `{success, data, meta}` envelope.
     * - Record times that are integer milliseconds by default become RFC 3339 UTC strings with
     *   millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order
     *   `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on
     *   Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels
     *   `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.
     * - Error bodies carry the contract `error_code` names: `invalid_parameter` instead of
     *   `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of
     *   `history_window_exceeded`, and `historical_range_exceeded` instead of
     *   `request_range_exceeded`; a malformed cursor that fails to parse answers 400
     *   `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`,
     *   malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and
     *   order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route
     *   families treat a malformed cursor as no cursor and return the first page; order flow
     *   answers 400 `invalid_query_params`. Malformed trade time inputs answer 400
     *   `invalid_time_range` with the header and 400 `invalid_query_params` without it.
     *
     * The response echoes the selected version in its own `0xArchive-Version` header.
     */
    XArchiveVersion0?: XArchiveVersion0;
  };

  export class GetBreadthAboveVwapCurrentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBreadthAboveVwapCurrentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
