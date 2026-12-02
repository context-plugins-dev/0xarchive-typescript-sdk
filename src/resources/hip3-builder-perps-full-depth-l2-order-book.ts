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
 * Full-depth aggregated L2 order book snapshots, checkpoint history, and diffs for HIP-3 builder
 * perps derived from L4 data. Full-depth checkpoints and diffs where available.
 */
export class Hip3BuilderPerpsFullDepthL2OrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 full-depth L2 order book diffs
   *
   * @remarks
   * Get tick-level aggregate L2 diffs derived from L4 deltas for HIP-3.
   *
   * @returns Full-depth L2 diff events
   *
   * @throws {@link Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3FullDepthL2Diffs(
    request: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseL2OrderBookDiffArray,
    Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orderbook/{symbol}/l2/diffs"),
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
        errorFactory: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 full-depth L2 order book history
   *
   * @remarks
   * Get paginated full-depth L2 checkpoint snapshots derived from L4 data for HIP-3 from March 10,
   * 2026 onward. The route returns full checkpoint depth; it does not currently accept a
   * per-request depth override.
   *
   * @returns Full-depth L2 checkpoint snapshots
   *
   * @throws {@link Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3FullDepthL2History(
    request: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseFullDepthL2OrderBookArray,
    Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orderbook/{symbol}/l2/history"),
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
        errorFactory: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 full-depth L2 order book
   *
   * @remarks
   * Get a full-depth aggregated L2 order book snapshot derived from L4 data for HIP-3. Use this
   * route when you need full-depth aggregated L2 from March 10, 2026 onward. The native /orderbook
   * route remains capped at 20 venue-native levels.
   *
   * @returns Full-depth L2 order book snapshot
   *
   * @throws {@link Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3FullDepthL2Orderbook(
    request: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseFullDepthL2OrderBook,
    Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orderbook/{symbol}/l2"),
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
        errorFactory: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsFullDepthL2OrderBook {
  export type GetHip3FullDepthL2DiffsRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3FullDepthL2DiffsRequestSchema: Schema<GetHip3FullDepthL2DiffsRequest> = s.lazySchema(
    () =>
      s.object<GetHip3FullDepthL2DiffsRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      }),
  );

  export class GetHip3FullDepthL2DiffsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3FullDepthL2DiffsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3FullDepthL2HistoryRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3FullDepthL2HistoryRequestSchema: Schema<GetHip3FullDepthL2HistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHip3FullDepthL2HistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      }),
    );

  export class GetHip3FullDepthL2HistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3FullDepthL2HistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3FullDepthL2OrderbookRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export class GetHip3FullDepthL2OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3FullDepthL2OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
