import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseFullDepthL2OrderBookArraySchema,
  type ApiResponseFullDepthL2OrderBookArray,
} from "../models/api-response-full-depth-l2-order-book-array.js";
import {
  apiResponseFullDepthL2OrderBookSchema,
  type ApiResponseFullDepthL2OrderBook,
} from "../models/api-response-full-depth-l2-order-book.js";
import {
  apiResponseL2OrderBookDiffArraySchema,
  type ApiResponseL2OrderBookDiffArray,
} from "../models/api-response-l2-order-book-diff-array.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * Full-depth aggregated L2 order book snapshots, checkpoint history, and diffs for Hyperliquid
 * perpetuals derived from L4 data. Full-depth checkpoints and diffs where available.
 */
export class HyperliquidFullDepthL2OrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid full-depth L2 order book diffs
   *
   * @remarks
   * Get tick-level aggregate L2 diffs derived from L4 deltas for Hyperliquid.
   *
   * @returns Full-depth L2 diff events
   *
   * @throws {@link HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidFullDepthL2Diffs(
    request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseL2OrderBookDiffArray,
    HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/l2/diffs"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseL2OrderBookDiffArraySchema },
        errorFactory: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid full-depth L2 order book history
   *
   * @remarks
   * Get paginated full-depth L2 checkpoint snapshots derived from L4 data for Hyperliquid from
   * March 10, 2026 onward. The route returns full checkpoint depth; it does not currently accept a
   * per-request depth override.
   *
   * @returns Full-depth L2 checkpoint snapshots
   *
   * @throws {@link HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidFullDepthL2History(
    request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseFullDepthL2OrderBookArray,
    HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/l2/history"),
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
        success: { kind: "json", schema: apiResponseFullDepthL2OrderBookArraySchema },
        errorFactory: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid full-depth L2 order book
   *
   * @remarks
   * Get a full-depth aggregated L2 order book snapshot derived from L4 data for Hyperliquid. Use
   * this route when you need full-depth aggregated L2 from March 10, 2026 onward. The native
   * /orderbook route remains capped at 20 venue-native levels.
   *
   * @returns Full-depth L2 order book snapshot
   *
   * @throws {@link HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidFullDepthL2Orderbook(
    request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseFullDepthL2OrderBook,
    HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/l2"),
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
        success: { kind: "json", schema: apiResponseFullDepthL2OrderBookSchema },
        errorFactory: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError,
      },
      options,
    );
  }
}

export namespace HyperliquidFullDepthL2OrderBook {
  export type GetHyperliquidFullDepthL2DiffsRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Cursor for pagination in `timestamp_ms_block_number` form from the previous response's
     * `next_cursor`.
     */
    cursor?: string;
    /** Maximum number of diff events (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getHyperliquidFullDepthL2DiffsRequestSchema: Schema<GetHyperliquidFullDepthL2DiffsRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidFullDepthL2DiffsRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      }),
    );

  export class GetHyperliquidFullDepthL2DiffsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidFullDepthL2DiffsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidFullDepthL2HistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination (timestamp from previous response's `next_cursor`) */
    cursor?: number;
    /** Maximum number of checkpoint snapshots (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getHyperliquidFullDepthL2HistoryRequestSchema: Schema<GetHyperliquidFullDepthL2HistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidFullDepthL2HistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      }),
    );

  export class GetHyperliquidFullDepthL2HistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidFullDepthL2HistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidFullDepthL2OrderbookRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /**
     * Unix timestamp in milliseconds. If not provided, returns the latest full-depth L2 snapshot.
     */
    timestamp?: number;
    /**
     * Requested aggregated L2 levels per side. This dedicated route returns all available
     * aggregated levels for the selected symbol and checkpoint.
     */
    depth?: number;
  };

  export class GetHyperliquidFullDepthL2OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidFullDepthL2OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
