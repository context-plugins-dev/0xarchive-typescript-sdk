import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiResponseTwapArraySchema, type ApiResponseTwapArray } from "../models/api-response-twap-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { Granularity, granularitySchema } from "../models/granularity.js";
import {
  Interval0XarchiveHip3BuilderPerpsOrdersApi,
  interval0XarchiveHip3BuilderPerpsOrdersApiSchema,
} from "../models/interval0-xarchive-hip3-builder-perps-orders-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import {
  v1HyperliquidHip4OrdersFlowResponseSchema,
  type V1HyperliquidHip4OrdersFlowResponse,
} from "../models/v1-hyperliquid-hip4-orders-flow-response.js";
import {
  v1HyperliquidHip4OrdersHistoryResponseSchema,
  type V1HyperliquidHip4OrdersHistoryResponse,
} from "../models/v1-hyperliquid-hip4-orders-history-response.js";
import {
  v1HyperliquidHip4OrdersTpslResponseSchema,
  type V1HyperliquidHip4OrdersTpslResponse,
} from "../models/v1-hyperliquid-hip4-orders-tpsl-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Order lifecycle events for HIP-4 outcome markets: placements, cancellations, fills, and TP/SL
 * triggers.
 */
export class Hip4OutcomesOrders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 order flow
   *
   * @remarks
   * Get order flow aggregation for a HIP-4 outcome side, in buckets of `interval` (1m by default).
   * Shows order placement and cancellation rates over time.
   *
   * **Buckets:** each bucket is labelled by its open time in UTC, and buckets open on multiples of
   * the bucket width since the Unix epoch. A bucket with no order events is omitted. A bucket
   * counts only the events inside `[start, end)`, so when `start` or `end` falls inside a bucket,
   * that first or last bucket is partial; `start` and `end` on bucket opens give whole buckets.
   *
   * **Pagination:** results are oldest first. When `meta.has_more` is `true`, pass the string
   * `meta.next_cursor` unchanged as `cursor` with the same filters to get the next page. Stop when
   * `meta.has_more` is `false`.
   *
   * @returns Order flow aggregation data
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4OrderFlowError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OrderFlow(
    request: Hip4OutcomesOrders.GetHip4OrderFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrdersFlowResponse, Hip4OutcomesOrders.GetHip4OrderFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orders/{symbol}/flow"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(
              interval0XarchiveHip3BuilderPerpsOrdersApiSchema,
              Interval0XarchiveHip3BuilderPerpsOrdersApi._1M,
            ),
          },
          {
            name: "granularity",
            value: request.granularity,
            schema: s.defaulted(granularitySchema, Granularity._1M),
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
        success: { kind: "json", schema: v1HyperliquidHip4OrdersFlowResponseSchema },
        errorFactory: Hip4OutcomesOrders.GetHip4OrderFlowError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 order history
   *
   * @remarks
   * Get order lifecycle events for a HIP-4 outcome side. Includes order placements, modifications,
   * fills, cancellations, and triggers.
   *
   * @returns Order lifecycle events
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4OrderHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OrderHistory(
    request: Hip4OutcomesOrders.GetHip4OrderHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrdersHistoryResponse, Hip4OutcomesOrders.GetHip4OrderHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orders/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "order_type", value: request.orderType, schema: s.optional(s.string()) },
          { name: "triggered", value: request.triggered, schema: s.optional(s.boolean()) },
          { name: "user", value: request.user, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: v1HyperliquidHip4OrdersHistoryResponseSchema },
        errorFactory: Hip4OutcomesOrders.GetHip4OrderHistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 TP/SL orders
   *
   * @remarks
   * Get take-profit and stop-loss order events for a HIP-4 outcome side. Shows TP/SL placements,
   * triggers, and cancellations.
   *
   * @returns TP/SL order events
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4TpslError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Tpsl(
    request: Hip4OutcomesOrders.GetHip4TpslRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrdersTpslResponse, Hip4OutcomesOrders.GetHip4TpslError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orders/{symbol}/tpsl"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "user", value: request.user, schema: s.optional(s.string()) },
          { name: "triggered", value: request.triggered, schema: s.optional(s.boolean()) },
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
        success: { kind: "json", schema: v1HyperliquidHip4OrdersTpslResponseSchema },
        errorFactory: Hip4OutcomesOrders.GetHip4TpslError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 TWAP order events
   *
   * @remarks
   * TWAP order status events: `activated`, `waitingForTrigger`, `finished`, `terminated`,
   * `stopped`, and `error`. Each event carries the TWAP size, executed size and notional, duration,
   * and trigger settings. This route returns the events of one HIP-4 outcome side. HIP-4 TWAP
   * orders placed before capture began were not recorded; history starts at the first captured
   * TWAP. Events are ordered oldest first. Page with `meta.next_cursor` until `meta.has_more` is
   * false. A page never ends partway through a millisecond, so it can hold fewer events than
   * `limit`.
   *
   * @returns TWAP order status events
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4TwapError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Twap(
    request: Hip4OutcomesOrders.GetHip4TwapRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTwapArray, Hip4OutcomesOrders.GetHip4TwapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/twap/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        success: { kind: "json", schema: apiResponseTwapArraySchema },
        errorFactory: Hip4OutcomesOrders.GetHip4TwapError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 TWAP order events by wallet
   *
   * @remarks
   * TWAP order status events: `activated`, `waitingForTrigger`, `finished`, `terminated`,
   * `stopped`, and `error`. Each event carries the TWAP size, executed size and notional, duration,
   * and trigger settings. This route returns the events of one wallet on HIP-4 outcome markets.
   * HIP-4 TWAP orders placed before capture began were not recorded; history starts at the first
   * captured TWAP. Events are ordered oldest first. Page with `meta.next_cursor` until
   * `meta.has_more` is false. A page never ends partway through a millisecond, so it can hold fewer
   * events than `limit`.
   *
   * @returns TWAP order status events for the wallet
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4UserTwapError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4UserTwap(
    request: Hip4OutcomesOrders.GetHip4UserTwapRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTwapArray, Hip4OutcomesOrders.GetHip4UserTwapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/twap/user/{user}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "user", value: request.user, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        success: { kind: "json", schema: apiResponseTwapArraySchema },
        errorFactory: Hip4OutcomesOrders.GetHip4UserTwapError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesOrders {
  export type GetHip4OrderFlowRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /**
     * Start timestamp, inclusive (default: 24 hours before now). Accepts Unix milliseconds or an
     * RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End timestamp, exclusive (default: now). Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Pagination cursor: use the string `meta.next_cursor` returned when `meta.has_more` is `true`,
     * passed back unchanged with the same filters. Do not parse or construct it. Stop when
     * `meta.has_more` is `false`.
     */
    cursor?: string;
    /** Maximum number of buckets, oldest first (default: 1000, max: 10000) @default 1000 */
    limit?: number;
    /**
     * Bucket width: `1m` (default), `5m`, `15m` or `1h`. Case-sensitive. Any other value answers
     * 400.
     *
     * @default Interval0XarchiveHip3BuilderPerpsOrdersApi._1M
     */
    interval?: Interval0XarchiveHip3BuilderPerpsOrdersApi;
    /**
     * Deprecated alias of `interval`. `interval` wins when both are sent.
     *
     * @deprecated
     *
     * @default Granularity._1M
     */
    granularity?: Granularity;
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

  export const getHip4OrderFlowRequestSchema: Schema<GetHip4OrderFlowRequest> = s.lazySchema(() =>
    s.object<GetHip4OrderFlowRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      interval: s.defaulted(
        interval0XarchiveHip3BuilderPerpsOrdersApiSchema,
        Interval0XarchiveHip3BuilderPerpsOrdersApi._1M,
      ),
      granularity: s.defaulted(granularitySchema, Granularity._1M),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip4OrderFlowError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OrderFlowError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip4OrderHistoryRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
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
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of results (default: 1000, max: 10000) @default 1000 */
    limit?: number;
    /**
     * Keep events whose status equals this value exactly (case-sensitive), as Hyperliquid names it:
     * for example `open`, `filled`, `canceled`, `triggered`, `rejected`, `marginCanceled`,
     * `reduceOnlyCanceled`, `selfTradeCanceled` or `siblingFilledCanceled`.
     */
    status?: string;
    /**
     * Keep events whose order type equals this value exactly (case-sensitive), as Hyperliquid names
     * it: for example `Limit`, `Stop Market`, `Stop Limit`, `Take Profit Market` or `Take Profit
     * Limit`.
     */
    orderType?: string;
    /**
     * `true` keeps only events with status `triggered`; `false` keeps every other event. Omit it
     * for all events.
     */
    triggered?: boolean;
    /**
     * Keep events for this wallet address. Exact match: send the address as it appears in responses
     * (lowercase `0x` hex).
     */
    user?: string;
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

  export const getHip4OrderHistoryRequestSchema: Schema<GetHip4OrderHistoryRequest> = s.lazySchema(() =>
    s.object<GetHip4OrderHistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      status: s.optional(s.string()),
      orderType: s.optional(s.string()),
      triggered: s.optional(s.boolean()),
      user: s.optional(s.string()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip4OrderHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OrderHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip4TpslRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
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
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of results (default: 1000, max: 10000) @default 1000 */
    limit?: number;
    /** Filter by user wallet address */
    user?: string;
    /**
     * `true` keeps only events with status `triggered`; `false` keeps every other event. Omit it
     * for all events.
     */
    triggered?: boolean;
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

  export const getHip4TpslRequestSchema: Schema<GetHip4TpslRequest> = s.lazySchema(() =>
    s.object<GetHip4TpslRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      user: s.optional(s.string()),
      triggered: s.optional(s.boolean()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip4TpslError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4TpslError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip4TwapRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /**
     * Start of the window: Unix milliseconds or an RFC 3339 timestamp. Defaults to 24 hours ago.
     */
    start?: TimeInput;
    /** End of the window: Unix milliseconds or an RFC 3339 timestamp. Defaults to now. */
    end?: TimeInput;
    /** Value of `meta.next_cursor` from the previous page. The next page starts after it. */
    cursor?: string;
    /**
     * Maximum number of events to return (default: 100, max: 1000; larger values are capped at
     * 1000).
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

  export const getHip4TwapRequestSchema: Schema<GetHip4TwapRequest> = s.lazySchema(() =>
    s.object<GetHip4TwapRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip4TwapError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4TwapError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip4UserTwapRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    user: string;
    /**
     * Start of the window: Unix milliseconds or an RFC 3339 timestamp. Defaults to 24 hours ago.
     */
    start?: TimeInput;
    /** End of the window: Unix milliseconds or an RFC 3339 timestamp. Defaults to now. */
    end?: TimeInput;
    /** Value of `meta.next_cursor` from the previous page. The next page starts after it. */
    cursor?: string;
    /**
     * Maximum number of events to return (default: 100, max: 1000; larger values are capped at
     * 1000).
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

  export const getHip4UserTwapRequestSchema: Schema<GetHip4UserTwapRequest> = s.lazySchema(() =>
    s.object<GetHip4UserTwapRequest>({
      user: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip4UserTwapError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4UserTwapError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
