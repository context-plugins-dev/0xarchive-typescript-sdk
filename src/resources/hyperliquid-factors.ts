import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseMomentumReturnArrayInternalSchema,
  type ApiResponseMomentumReturnArray,
} from "../models/api-response-momentum-return-array.js";
import {
  apiResponseMomentumScoreArrayInternalSchema,
  type ApiResponseMomentumScoreArray,
} from "../models/api-response-momentum-score-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  Interval0XArchiveHyperliquidFactorsApi,
  interval0XArchiveHyperliquidFactorsApiSchema,
} from "../models/interval0-xarchive-hyperliquid-factors-api.js";
import {
  lookbackVariantGkpsehSchema,
  type LookbackVariantGkpseh,
} from "../models/lookback-variant-gkpseh.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import {
  UniverseGetMomentumReturns,
  universeGetMomentumReturnsSchema,
} from "../models/universe-get-momentum-returns.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Hyperliquid core perpetual factors: every perp's momentum score at an hour, and the hourly
 * returns of the long-short momentum factor. Build, Pro, Scale and Enterprise plans.
 */
export class HyperliquidFactors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid momentum scores
   *
   * @remarks
   * Get every eligible Hyperliquid core perp's momentum score at one hour, strongest first. The
   * reading is as of the newest hour close at or before `at` (default now), never later than the
   * newest settled hour: an hour's reading is served from a few minutes after it closes. `lookback`
   * is required: `7d` or `14d`. There is no default. The route takes `lookback` and `at` only and
   * answers 400 `invalid_parameter` for any other parameter; the factor's returns are at
   * `/v1/hyperliquid/factors/momentum/returns`. Method `momentum/1`. Every Hyperliquid core perp
   * ever listed is a candidate, delisted perps included while they traded. Hourly returns run from
   * one hour's close (its last one-minute close) to the next; a move of 50% or more, or an hour
   * without a close, counts as 0, and a missing close is carried forward for at most 6 hours.
   * Volatility is the sample standard deviation of the last 720 hourly returns (at least 240),
   * ending the hour before, and is not annualized. The score is the close-to-close return over the
   * lookback divided by that volatility. A reading lists every perp with 60 days of history and
   * dollar volume in the 30 days before the universe pick in force (picks every 30 days from
   * 2025-03-22 00:00 UTC), strongest first. `pct_rank` ranks the score among them, ties averaged,
   * and `quintile` is its fifth: 5 at a `pct_rank` of 0.8 or more, 1 at 0.2 or less. `in_top25` and
   * `in_top50` say whether the perp is in the factor's top-25 and top-50 universes in force at the
   * hour. The factor's legs are cut within those universes at each weekly rebalance, so a
   * quintile-5 perp is not necessarily held. Included with the Build, Pro, Scale and Enterprise
   * plans. A key on another plan receives 403 `forbidden` naming the dataset, the plans that
   * include it and where to upgrade, and is not charged.
   *
   * **Coverage:** readings start 2025-05-24 01:00 UTC. A reading asked for before then is empty,
   * with `meta.coverage_from` and `meta.notice`.
   *
   * **Finality:** `is_final` is true once every candle the reading uses is final, about a day after
   * the hour; a final reading changes only if those candles are rebuilt.
   *
   * **Availability:** the first request after a restart waits up to about 15 seconds while the
   * factor is prepared, then may answer 503 `upstream_unavailable` with `Retry-After`; retry after
   * the delay.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns Momentum scores of every eligible perp at one hour, strongest first
   *
   * @throws {@link HyperliquidFactors.GetMomentumError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMomentum(
    request: HyperliquidFactors.GetMomentumRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMomentumScoreArray, HyperliquidFactors.GetMomentumError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/factors/momentum"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "lookback", value: request.lookback, schema: lookbackVariantGkpsehSchema },
          { name: "at", value: request.at, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        success: { kind: "json", schema: apiResponseMomentumScoreArrayInternalSchema },
        errorFactory: HyperliquidFactors.GetMomentumError,
      },
      options,
    );
  }

  /**
   * Get current Hyperliquid momentum scores
   *
   * @remarks
   * Get the newest hourly reading of every eligible Hyperliquid core perp's momentum score,
   * strongest first: as of the newest settled hour close, served from a few minutes after the hour.
   * `lookback` is required: `7d` or `14d`. There is no default. The route takes `lookback` only and
   * answers 400 `invalid_parameter` for any other parameter; read another hour with
   * `/v1/hyperliquid/factors/momentum` and `at`. Method `momentum/1`. Every Hyperliquid core perp
   * ever listed is a candidate, delisted perps included while they traded. Hourly returns run from
   * one hour's close (its last one-minute close) to the next; a move of 50% or more, or an hour
   * without a close, counts as 0, and a missing close is carried forward for at most 6 hours.
   * Volatility is the sample standard deviation of the last 720 hourly returns (at least 240),
   * ending the hour before, and is not annualized. The score is the close-to-close return over the
   * lookback divided by that volatility. A reading lists every perp with 60 days of history and
   * dollar volume in the 30 days before the universe pick in force (picks every 30 days from
   * 2025-03-22 00:00 UTC), strongest first. `pct_rank` ranks the score among them, ties averaged,
   * and `quintile` is its fifth: 5 at a `pct_rank` of 0.8 or more, 1 at 0.2 or less. `in_top25` and
   * `in_top50` say whether the perp is in the factor's top-25 and top-50 universes in force at the
   * hour. The factor's legs are cut within those universes at each weekly rebalance, so a
   * quintile-5 perp is not necessarily held. Included with the Build, Pro, Scale and Enterprise
   * plans. A key on another plan receives 403 `forbidden` naming the dataset, the plans that
   * include it and where to upgrade, and is not charged.
   *
   * **Coverage:** readings start 2025-05-24 01:00 UTC.
   *
   * **Finality:** `is_final` is true once every candle the reading uses is final, about a day after
   * the hour; a final reading changes only if those candles are rebuilt.
   *
   * **Availability:** the first request after a restart waits up to about 15 seconds while the
   * factor is prepared, then may answer 503 `upstream_unavailable` with `Retry-After`; retry after
   * the delay.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns The newest momentum scores of every eligible perp, strongest first
   *
   * @throws {@link HyperliquidFactors.GetMomentumCurrentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMomentumCurrent(
    request: HyperliquidFactors.GetMomentumCurrentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMomentumScoreArray, HyperliquidFactors.GetMomentumCurrentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/factors/momentum/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [{ name: "lookback", value: request.lookback, schema: lookbackVariantGkpsehSchema }],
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
        success: { kind: "json", schema: apiResponseMomentumScoreArrayInternalSchema },
        errorFactory: HyperliquidFactors.GetMomentumCurrentError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid momentum factor returns
   *
   * @remarks
   * Get the return of the long-short Hyperliquid momentum factor, bucket by bucket, oldest first.
   * `lookback` is required: `7d` or `14d`. There is no default. The factor holds a universe of the
   * top 25 (`universe=top25`, the default) or top 50 (`top50`) Hyperliquid core perps by dollar
   * volume over the 30 days before each pick, re-picked every 30 days from 2025-03-22 00:00 UTC; a
   * perp needs 60 days of history to be picked. Every 168 hours, on Saturdays at 00:00 UTC, the
   * universe is ranked on the momentum score, ties averaged: the factor goes long the top fifth and
   * short the bottom fifth, each leg weighted by inverse volatility and summing to 1, and those
   * weights earn from 01:00 UTC until the next rebalance. Method `momentum/1`. Every Hyperliquid
   * core perp ever listed is a candidate, delisted perps included while they traded. Hourly returns
   * run from one hour's close (its last one-minute close) to the next; a move of 50% or more, or an
   * hour without a close, counts as 0, and a missing close is carried forward for at most 6 hours.
   * Volatility is the sample standard deviation of the last 720 hourly returns (at least 240),
   * ending the hour before, and is not annualized. The score is the close-to-close return over the
   * lookback divided by that volatility. The factor's hourly return is the long leg's return minus
   * the short leg's, gross of fees and funding. Included with the Build, Pro, Scale and Enterprise
   * plans. A key on another plan receives 403 `forbidden` naming the dataset, the plans that
   * include it and where to upgrade, and is not charged.
   *
   * **Buckets:** `interval` is `1d` (the default, the UTC day) or `1h`, on UTC boundaries. A
   * bucket's `ret`, `long_ret` and `short_ret` are sums of the hourly returns it holds, simple and
   * not compounded; `hours` counts them, fewer than the interval's in the bucket still forming and
   * in the first bucket of the series. `longs` and `shorts` are the legs' sizes in force at the
   * bucket's last hour, and `holdings=true` adds that rebalance's weights.
   *
   * **Pagination:** a page holds up to `limit` buckets whose open is in `[start, end]`, oldest
   * first; the default window is the 30 days before `end`. Set both `start` and `end` when paging,
   * because the default window moves with the clock, and pass `meta.next_cursor` back with the
   * other parameters unchanged until `meta.has_more` is `false`. The cursor is opaque.
   *
   * **Coverage:** returns start 2025-05-24 01:00 UTC, the hour after the first rebalance. A window
   * that ends before then is empty, with `meta.coverage_from` and `meta.notice`; a window that
   * straddles it is served from it.
   *
   * **Finality:** `is_final` is true once the bucket has closed and every candle its hours use is
   * final, about a day after it closes; a final bucket changes only if those candles are rebuilt.
   *
   * **Availability:** the first request after a restart waits up to about 15 seconds while the
   * factor is prepared, then may answer 503 `upstream_unavailable` with `Retry-After`; retry after
   * the delay.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns Momentum factor returns, one per bucket, oldest first
   *
   * @throws {@link HyperliquidFactors.GetMomentumReturnsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMomentumReturns(
    request: HyperliquidFactors.GetMomentumReturnsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMomentumReturnArray, HyperliquidFactors.GetMomentumReturnsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/factors/momentum/returns"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "lookback", value: request.lookback, schema: lookbackVariantGkpsehSchema },
          {
            name: "universe",
            value: request.universe,
            schema: s.defaulted(universeGetMomentumReturnsSchema, UniverseGetMomentumReturns.Top25),
          },
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(
              interval0XArchiveHyperliquidFactorsApiSchema,
              Interval0XArchiveHyperliquidFactorsApi._1D,
            ),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "holdings", value: request.holdings, schema: s.defaulted(s.boolean(), false) },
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
        success: { kind: "json", schema: apiResponseMomentumReturnArrayInternalSchema },
        errorFactory: HyperliquidFactors.GetMomentumReturnsError,
      },
      options,
    );
  }
}

export namespace HyperliquidFactors {
  export type GetMomentumRequest = {
    /**
     * The window the momentum score's return is measured over. Required; there is no default,
     * because the two lookbacks answer different questions.
     */
    lookback: LookbackVariantGkpseh;
    /**
     * The hour to read: the reading is as of the newest hour close at or before it. Defaults to
     * now; a later time reads the newest settled hour. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    at?: TimeInput;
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

  export class GetMomentumError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMomentumError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetMomentumCurrentRequest = {
    /**
     * The window the momentum score's return is measured over. Required; there is no default,
     * because the two lookbacks answer different questions.
     */
    lookback: LookbackVariantGkpseh;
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

  export class GetMomentumCurrentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMomentumCurrentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetMomentumReturnsRequest = {
    /**
     * The window the momentum score's return is measured over. Required; there is no default,
     * because the two lookbacks answer different questions.
     */
    lookback: LookbackVariantGkpseh;
    /**
     * The factor's universe: the top 25 (default) or top 50 Hyperliquid core perps by dollar volume
     * over the 30 days before each pick.
     *
     * @default UniverseGetMomentumReturns.Top25
     */
    universe?: UniverseGetMomentumReturns;
    /**
     * Start of the window, inclusive: the first bucket opens at or after it. Defaults to 30 days
     * before `end`, so set it explicitly when paging: the default moves with the clock. Accepts
     * Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the window, inclusive: the last bucket opens at or before it. Defaults to now. Accepts
     * Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Bucket width (default: 1d, the UTC day), on UTC boundaries.
     *
     * @default Interval0XArchiveHyperliquidFactorsApi._1D
     */
    interval?: Interval0XArchiveHyperliquidFactorsApi;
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
     * `true` adds `holdings` to each bucket: the weights of the rebalance in force at its last
     * hour. Defaults to `false`.
     *
     * @default false
     */
    holdings?: boolean;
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

  export const getMomentumReturnsRequestSchema: Schema<GetMomentumReturnsRequest> = s.lazySchema(() =>
    s.object<GetMomentumReturnsRequest>({
      lookback: lookbackVariantGkpsehSchema,
      universe: s.defaulted(universeGetMomentumReturnsSchema, UniverseGetMomentumReturns.Top25),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      interval: s.defaulted(
        interval0XArchiveHyperliquidFactorsApiSchema,
        Interval0XArchiveHyperliquidFactorsApi._1D,
      ),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      holdings: s.defaulted(s.boolean(), false),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetMomentumReturnsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMomentumReturnsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
