import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseL4OrderBookArraySchema,
  type ApiResponseL4OrderBookArray,
} from "../models/api-response-l4-order-book-array.js";
import {
  apiResponseL4OrderBookSchema,
  type ApiResponseL4OrderBook,
} from "../models/api-response-l4-order-book.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import {
  v1HyperliquidOrderbookL4DiffsResponseSchema,
  type V1HyperliquidOrderbookL4DiffsResponse,
} from "../models/v1-hyperliquid-orderbook-l4-diffs-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Individual resting-order (L4) book state for Hyperliquid perpetuals, including price, size, order
 * ID, wallet attribution, queue priority, diffs, and checkpoints.
 */
export class HyperliquidL4OrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid L4 orderbook diffs
   *
   * @remarks
   * Get per-order diff events for the L4 orderbook. Each diff represents an individual order
   * placement, modification, fill, or cancellation. Diff items may include an optional
   * insert_before field (order ID or null): for a new ALO order granted queue priority, it names
   * the resting order this one is inserted ahead of within its price level. null or absent means
   * tail append. Present on data from 2026-07-21 onward.
   *
   * @returns L4 orderbook diff events
   *
   * @throws {@link HyperliquidL4OrderBook.GetHyperliquidL4DiffsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidL4Diffs(
    request: HyperliquidL4OrderBook.GetHyperliquidL4DiffsRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidOrderbookL4DiffsResponse, HyperliquidL4OrderBook.GetHyperliquidL4DiffsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/l4/diffs"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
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
        success: { kind: "json", schema: v1HyperliquidOrderbookL4DiffsResponseSchema },
        errorFactory: HyperliquidL4OrderBook.GetHyperliquidL4DiffsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid L4 orderbook history
   *
   * @remarks
   * Get historical L4 orderbook checkpoint list. Each checkpoint is a full L4 snapshot that can be
   * used as a starting point for replay. Within each price level, bids and asks are ordered by true
   * queue priority (ALO priority insertions included), not by placement time. Depth truncation is
   * by order count, so the orders at a depth cut can differ from responses served before
   * 2026-07-21.
   *
   * @returns Typed L4 orderbook checkpoint array
   *
   * @throws {@link HyperliquidL4OrderBook.GetHyperliquidL4HistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidL4History(
    request: HyperliquidL4OrderBook.GetHyperliquidL4HistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBookArray, HyperliquidL4OrderBook.GetHyperliquidL4HistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/l4/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 10) },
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
        success: { kind: "json", schema: apiResponseL4OrderBookArraySchema },
        errorFactory: HyperliquidL4OrderBook.GetHyperliquidL4HistoryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid L4 orderbook
   *
   * @remarks
   * Get the all-level L4 (individual order-level) orderbook reconstruction for a symbol. Shows
   * resting orders across all served levels with price, size, and order ID. Returns the latest
   * snapshot if no timestamp is provided. Within each price level, bids and asks are ordered by
   * true queue priority (ALO priority insertions included), not by placement time. Depth truncation
   * is by order count, so the orders at a depth cut can differ from responses served before
   * 2026-07-21.
   *
   * @returns Typed L4 orderbook snapshot
   *
   * @throws {@link HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidL4Orderbook(
    request: HyperliquidL4OrderBook.GetHyperliquidL4OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBook, HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/l4"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: apiResponseL4OrderBookSchema },
        errorFactory: HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError,
      },
      options,
    );
  }
}

export namespace HyperliquidL4OrderBook {
  export type GetHyperliquidL4DiffsRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /**
     * Start of the requested window. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the requested window. Accepts Unix milliseconds or an RFC 3339 UTC string such as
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

  export const getHyperliquidL4DiffsRequestSchema: Schema<GetHyperliquidL4DiffsRequest> = s.lazySchema(() =>
    s.object<GetHyperliquidL4DiffsRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHyperliquidL4DiffsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidL4DiffsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidL4HistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /**
     * Start of the requested window. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the requested window. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of checkpoints (default: 10, max: 10). @default 10 */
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

  export const getHyperliquidL4HistoryRequestSchema: Schema<GetHyperliquidL4HistoryRequest> = s.lazySchema(
    () =>
      s.object<GetHyperliquidL4HistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(10)), 10),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetHyperliquidL4HistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidL4HistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidL4OrderbookRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /**
     * Instant of the Hyperliquid snapshot. If omitted, returns the latest snapshot. Accepts Unix
     * milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    timestamp?: TimeInput;
    /**
     * Maximum number of resting orders retained per side for this Hyperliquid L4 snapshot. Omit for
     * the full stored depth.
     */
    depth?: number;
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

  export class GetHyperliquidL4OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidL4OrderbookError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
