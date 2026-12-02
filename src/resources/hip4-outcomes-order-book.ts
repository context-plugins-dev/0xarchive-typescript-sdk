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
import {
  apiResponseOrderBookArraySchema,
  type ApiResponseOrderBookArray,
} from "../models/api-response-order-book-array.js";
import { apiResponseOrderBookSchema, type ApiResponseOrderBook } from "../models/api-response-order-book.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  v1HyperliquidHip4OrderbookL4DiffsResponseSchema,
  type V1HyperliquidHip4OrderbookL4DiffsResponse,
} from "../models/v1-hyperliquid-hip4-orderbook-l4-diffs-response.js";
import type { Servers } from "../servers.js";

/**
 * HIP-4 outcome markets L2 and L4 order book snapshots and diffs. Coins are referenced by numeric
 * id (0, 1, 10, 11, ...); the `#`-prefixed form is also accepted. Data from May 2026.
 */
export class Hip4OutcomesOrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 L4 orderbook diffs
   *
   * @remarks
   * Get per-order diff events for the HIP-4 L4 orderbook. Each diff represents an individual order
   * placement, modification, fill, or cancellation. Diff items may include an optional
   * insert_before field (order ID or null): for a new ALO order granted queue priority, it names
   * the resting order this one is inserted ahead of within its price level. null or absent means
   * tail append. Present on data from 2026-07-21 onward.
   *
   * @returns L4 orderbook diff events
   *
   * @throws {@link Hip4OutcomesOrderBook.GetHip4L4DiffsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4L4Diffs(
    request: Hip4OutcomesOrderBook.GetHip4L4DiffsRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrderbookL4DiffsResponse, Hip4OutcomesOrderBook.GetHip4L4DiffsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orderbook/{symbol}/l4/diffs"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1HyperliquidHip4OrderbookL4DiffsResponseSchema },
        errorFactory: Hip4OutcomesOrderBook.GetHip4L4DiffsError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 L4 orderbook history
   *
   * @remarks
   * Get historical L4 orderbook checkpoint list for a HIP-4 outcome side. Each checkpoint is a full
   * L4 snapshot that can be used as a starting point for replay. The `limit` parameter defaults to
   * 100 and is capped at 1000. Within each price level, bids and asks are ordered by true queue
   * priority (ALO priority insertions included), not by placement time. Depth truncation is by
   * order count, so the orders at a depth cut can differ from responses served before 2026-07-21.
   *
   * @returns Typed L4 orderbook checkpoint array
   *
   * @throws {@link Hip4OutcomesOrderBook.GetHip4L4HistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4L4History(
    request: Hip4OutcomesOrderBook.GetHip4L4HistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBookArray, Hip4OutcomesOrderBook.GetHip4L4HistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orderbook/{symbol}/l4/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseL4OrderBookArraySchema },
        errorFactory: Hip4OutcomesOrderBook.GetHip4L4HistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 L4 orderbook
   *
   * @remarks
   * Get the full L4 (individual order-level) orderbook reconstruction for a HIP-4 outcome side.
   * Returns the latest snapshot if no timestamp is provided. Within each price level, bids and asks
   * are ordered by true queue priority (ALO priority insertions included), not by placement time.
   * Depth truncation is by order count, so the orders at a depth cut can differ from responses
   * served before 2026-07-21.
   *
   * @returns Typed L4 orderbook snapshot
   *
   * @throws {@link Hip4OutcomesOrderBook.GetHip4L4OrderbookError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4L4Orderbook(
    request: Hip4OutcomesOrderBook.GetHip4L4OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBook, Hip4OutcomesOrderBook.GetHip4L4OrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orderbook/{symbol}/l4"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.int()) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseL4OrderBookSchema },
        errorFactory: Hip4OutcomesOrderBook.GetHip4L4OrderbookError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 order book
   *
   * @remarks
   * Get the latest L2 order book snapshot for a HIP-4 outcome side, or at a specific timestamp.
   * Returns L2 depth with price, size, and order count at each level. Data available from May 2026.
   *
   * @returns Order book snapshot
   *
   * @throws {@link Hip4OutcomesOrderBook.GetHip4OrderbookError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Orderbook(
    request: Hip4OutcomesOrderBook.GetHip4OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBook, Hip4OutcomesOrderBook.GetHip4OrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orderbook/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.int()) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOrderBookSchema },
        errorFactory: Hip4OutcomesOrderBook.GetHip4OrderbookError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 order book history
   *
   * @remarks
   * Get historical L2 order book snapshots within a time range with cursor pagination. Data
   * available from May 2026.
   *
   * @returns List of order book snapshots
   *
   * @throws {@link Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OrderbookHistory(
    request: Hip4OutcomesOrderBook.GetHip4OrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBookArray, Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orderbook/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOrderBookArraySchema },
        errorFactory: Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesOrderBook {
  export type GetHip4L4DiffsRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /**
     * Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are
     * rejected.
     */
    start?: number;
    /**
     * End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are
     * rejected.
     */
    end?: number;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 1000, max: 10000) @default 1000 */
    limit?: number;
  };

  export const getHip4L4DiffsRequestSchema: Schema<GetHip4L4DiffsRequest> = s.lazySchema(() =>
    s.object<GetHip4L4DiffsRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
    }),
  );

  export class GetHip4L4DiffsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4L4DiffsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4L4HistoryRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /**
     * Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are
     * rejected.
     */
    start?: number;
    /**
     * End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are
     * rejected.
     */
    end?: number;
    /** Timestamp cursor in Unix milliseconds from the previous response metadata. */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getHip4L4HistoryRequestSchema: Schema<GetHip4L4HistoryRequest> = s.lazySchema(() =>
    s.object<GetHip4L4HistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetHip4L4HistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4L4HistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4L4OrderbookRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /**
     * Unix timestamp in milliseconds for the HIP-4 snapshot. If omitted, returns the latest
     * snapshot. ISO 8601 strings are rejected.
     */
    timestamp?: number;
    /**
     * Maximum number of resting orders retained per side for this HIP-4 L4 snapshot. Omit for the
     * full stored depth.
     */
    depth?: number;
  };

  export class GetHip4L4OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4L4OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4OrderbookRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /** Unix timestamp in milliseconds. If not provided, returns latest snapshot. */
    timestamp?: number;
    /**
     * Requested price levels per side. The HIP-4 native L2 route is capped at 20 levels per side.
     */
    depth?: number;
  };

  export const getHip4OrderbookRequestSchema: Schema<GetHip4OrderbookRequest> = s.lazySchema(() =>
    s.object<GetHip4OrderbookRequest>({
      symbol: s.string(),
      timestamp: s.optional(s.int()),
      depth: s.optional(s.int().check(s.lte(20))),
    }),
  );

  export class GetHip4OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4OrderbookHistoryRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /**
     * Requested price levels per side. The HIP-4 native L2 route is capped at 20 levels per side.
     */
    depth?: number;
  };

  export const getHip4OrderbookHistoryRequestSchema: Schema<GetHip4OrderbookHistoryRequest> = s.lazySchema(
    () =>
      s.object<GetHip4OrderbookHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        depth: s.optional(s.int().check(s.lte(20))),
      }),
  );

  export class GetHip4OrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OrderbookHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
