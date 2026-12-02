import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApiSchema,
  type ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi,
} from "../models/api-response-funding-rate-array0-xarchive-lighter-on-robinhood-chain-funding-api.js";
import {
  apiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApiSchema,
  type ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi,
} from "../models/api-response-funding-rate0-xarchive-lighter-on-robinhood-chain-funding-api.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  interval0XArchiveHyperliquidBreadthApiSchema,
  type Interval0XArchiveHyperliquidBreadthApi,
} from "../models/interval0-xarchive-hyperliquid-breadth-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain funding rate history for perpetual markets from August 22, 2026 18:43
 * UTC.
 */
export class LighterOnRobinhoodChainFunding {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current Lighter on Robinhood Chain funding rate
   *
   * @remarks
   * Get the latest Lighter on Robinhood Chain funding rate for a perpetual market. `funding_rate`
   * is a fractional, non-annualized decimal, not percentage points.
   *
   * @returns Current funding rate
   *
   * @throws {@link LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentRhLighterFunding(
    request: LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi,
    LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/funding/{symbol}/current"),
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
          schema: apiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain funding rate history
   *
   * @remarks
   * Get historical Lighter on Robinhood Chain funding rates for a perpetual market. `funding_rate`
   * is a fractional, non-annualized decimal, not percentage points. Data available from August 22,
   * 2026 18:43 UTC.
   *
   * @returns Funding rate history
   *
   * @throws {@link LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterFundingHistory(
    request: LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi,
    LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/funding/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          {
            name: "interval",
            value: request.interval,
            schema: s.optional(s.lazy(() => interval0XArchiveHyperliquidBreadthApiSchema)),
          },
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
          schema: apiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainFunding {
  export type GetCurrentRhLighterFundingRequest = {
    /**
     * Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have
     * no open interest, funding, or liquidations.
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

  export class GetCurrentRhLighterFundingError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentRhLighterFundingError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRhLighterFundingHistoryRequest = {
    /**
     * Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have
     * no open interest, funding, or liquidations.
     */
    symbol: string;
    /**
     * Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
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
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Aggregation interval. When omitted, returns raw ~10 sec updates. */
    interval?: Interval0XArchiveHyperliquidBreadthApi;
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

  export const getRhLighterFundingHistoryRequestSchema: Schema<GetRhLighterFundingHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterFundingHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.optional(s.lazy(() => interval0XArchiveHyperliquidBreadthApiSchema)),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterFundingHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterFundingHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
