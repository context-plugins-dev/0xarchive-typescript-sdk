import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApiSchema,
  type ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi,
} from "../models/api-response-coin-freshness0-xarchive-lighter-on-robinhood-chain-convenience-api.js";
import {
  apiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApiSchema,
  type ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi,
} from "../models/api-response-coin-summary0-xarchive-lighter-on-robinhood-chain-convenience-api.js";
import {
  apiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApiSchema,
  type ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi,
} from "../models/api-response-price-snapshot-array0-xarchive-lighter-on-robinhood-chain-convenience-api.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  interval0XArchiveHyperliquidBreadthApiSchema,
  type Interval0XArchiveHyperliquidBreadthApi,
} from "../models/interval0-xarchive-hyperliquid-breadth-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain convenience endpoints: freshness, summary, and price history.
 */
export class LighterOnRobinhoodChainConvenience {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter on Robinhood Chain data freshness
   *
   * @remarks
   * Check when data was last updated for each data type for one Lighter on Robinhood Chain market.
   *
   * @returns Data freshness for the coin
   *
   * @throws {@link LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterFreshness(
    request: LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi,
    LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/freshness/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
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
        success: {
          kind: "json",
          schema: apiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain price history
   *
   * @remarks
   * Get Lighter on Robinhood Chain mark and oracle price history. Lightweight projection of open
   * interest data returning only price fields, from August 22, 2026 18:43 UTC.
   *
   * @returns Price history data
   *
   * @throws {@link LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterPriceHistory(
    request: LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi,
    LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/prices/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          {
            name: "interval",
            value: request.interval,
            schema: s.optional(s.lazy(() => interval0XArchiveHyperliquidBreadthApiSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: {
          kind: "json",
          schema: apiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain market summary
   *
   * @remarks
   * Get a combined Lighter on Robinhood Chain market summary including price, funding, and open
   * interest in a single call.
   *
   * @returns Market summary for the coin
   *
   * @throws {@link LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterSummary(
    request: LighterOnRobinhoodChainConvenience.GetRhLighterSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi,
    LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/summary/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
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
        success: {
          kind: "json",
          schema: apiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainConvenience {
  export type GetRhLighterFreshnessRequest = {
    /**
     * Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC);
     * spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET
     * /v1/rh-lighter/instruments.
     */
    symbol: string;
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

  export class GetRhLighterFreshnessError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterFreshnessError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRhLighterPriceHistoryRequest = {
    /**
     * Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have
     * no open interest, funding, or liquidations.
     */
    symbol: string;
    /**
     * Start timestamp. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End timestamp. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /** Aggregation interval */
    interval?: Interval0XArchiveHyperliquidBreadthApi;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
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

  export const getRhLighterPriceHistoryRequestSchema: Schema<GetRhLighterPriceHistoryRequest> = s.lazySchema(
    () =>
      s.object<GetRhLighterPriceHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        interval: s.optional(s.lazy(() => interval0XArchiveHyperliquidBreadthApiSchema)),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetRhLighterPriceHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterPriceHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRhLighterSummaryRequest = {
    /**
     * Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC);
     * spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET
     * /v1/rh-lighter/instruments.
     */
    symbol: string;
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

  export class GetRhLighterSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
