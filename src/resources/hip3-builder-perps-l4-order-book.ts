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
import { errorSchema, type Error } from "../models/error.js";
import {
  v1HyperliquidHip3OrderbookL4DiffsResponseSchema,
  type V1HyperliquidHip3OrderbookL4DiffsResponse,
} from "../models/v1-hyperliquid-hip3-orderbook-l4-diffs-response.js";
import type { Servers } from "../servers.js";

/**
 * Individual order-level (L4) orderbook data for HIP-3 builder perps.
 */
export class Hip3BuilderPerpsL4OrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 L4 orderbook diffs
   *
   * @remarks
   * Get per-order diff events for the HIP-3 L4 orderbook. Each diff represents an individual order
   * placement, modification, fill, or cancellation. Diff items may include an optional
   * insert_before field (order ID or null): for a new ALO order granted queue priority, it names
   * the resting order this one is inserted ahead of within its price level. null or absent means
   * tail append. Present on data from 2026-07-21 onward.
   *
   * @returns L4 orderbook diff events
   *
   * @throws {@link Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3L4Diffs(
    request: Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip3OrderbookL4DiffsResponse, Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orderbook/{symbol}/l4/diffs"),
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
        success: { kind: "json", schema: v1HyperliquidHip3OrderbookL4DiffsResponseSchema },
        errorFactory: Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 L4 orderbook history
   *
   * @remarks
   * Get historical L4 orderbook checkpoint list for a HIP-3 symbol. Each checkpoint is a full L4
   * snapshot that can be used as a starting point for replay. Within each price level, bids and
   * asks are ordered by true queue priority (ALO priority insertions included), not by placement
   * time. Depth truncation is by order count, so the orders at a depth cut can differ from
   * responses served before 2026-07-21.
   *
   * @returns Typed L4 orderbook checkpoint array
   *
   * @throws {@link Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3L4History(
    request: Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBookArray, Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orderbook/{symbol}/l4/history"),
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
        errorFactory: Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 L4 orderbook
   *
   * @remarks
   * Get the all-level L4 (individual order-level) orderbook reconstruction for a HIP-3 symbol.
   * Shows resting orders across all served levels with price, size, and order ID. Returns the
   * latest snapshot if no timestamp is provided. Within each price level, bids and asks are ordered
   * by true queue priority (ALO priority insertions included), not by placement time. Depth
   * truncation is by order count, so the orders at a depth cut can differ from responses served
   * before 2026-07-21.
   *
   * @returns Typed L4 orderbook snapshot
   *
   * @throws {@link Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3L4Orderbook(
    request: Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBook, Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orderbook/{symbol}/l4"),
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
        errorFactory: Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsL4OrderBook {
  export type GetHip3L4DiffsRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3L4DiffsRequestSchema: Schema<GetHip3L4DiffsRequest> = s.lazySchema(() =>
    s.object<GetHip3L4DiffsRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
    }),
  );

  export class GetHip3L4DiffsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3L4DiffsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3L4HistoryRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3L4HistoryRequestSchema: Schema<GetHip3L4HistoryRequest> = s.lazySchema(() =>
    s.object<GetHip3L4HistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetHip3L4HistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3L4HistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3L4OrderbookRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
    symbol: string;
    /**
     * Unix timestamp in milliseconds for the HIP-3 snapshot. If omitted, returns the latest
     * snapshot. ISO 8601 strings are rejected.
     */
    timestamp?: number;
    /**
     * Maximum number of resting orders retained per side for this HIP-3 L4 snapshot. Omit for the
     * full stored depth.
     */
    depth?: number;
  };

  export class GetHip3L4OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3L4OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
