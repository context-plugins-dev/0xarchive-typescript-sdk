import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseOrderBookArraySchema,
  type ApiResponseOrderBookArray,
} from "../models/api-response-order-book-array.js";
import { apiResponseOrderBookSchema, type ApiResponseOrderBook } from "../models/api-response-order-book.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  Granularity0XArchiveLighterL3OrderBookApi,
  granularity0XArchiveLighterL3OrderBookApiSchema,
} from "../models/granularity0-xarchive-lighter-l3-order-book-api.js";
import type { Servers } from "../servers.js";

/**
 * Lighter L2 order book snapshots with configurable granularity. Checkpoint history starts January
 * 29, 2026; 30s/10s/1s start January 30, 2026; tick reconstruction available.
 */
export class LighterOrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter order book
   *
   * @remarks
   * Get the latest order book snapshot for a coin, or at a specific timestamp. Returns L2 depth
   * with price, size, and order count at each level. Tick-level resolution.
   *
   * @returns Order book snapshot
   *
   * @throws {@link LighterOrderBook.GetLighterOrderbookError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterOrderbook(
    request: LighterOrderBook.GetLighterOrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBook, LighterOrderBook.GetLighterOrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/orderbook/{symbol}"),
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
        errorFactory: LighterOrderBook.GetLighterOrderbookError,
      },
      options,
    );
  }

  /**
   * Get Lighter order book history
   *
   * @remarks
   * Get historical order book snapshots within a time range with configurable resolution.
   * Checkpoint history starts January 29, 2026; 30s/10s/1s start January 30, 2026. Use
   * 'granularity' parameter to control data resolution.
   *
   * **Tick-Level Data:** When `granularity=tick`, the response format changes. Instead of returning
   * snapshots in the `data` array, it returns:
   * - `checkpoint`: Full orderbook state at the start of the time range
   * - `deltas`: Array of incremental changes to apply to the checkpoint
   *
   * This is the most efficient format for reconstructing high-frequency orderbook states. Use the
   * SDK's `OrderBookReconstructor` class for client-side reconstruction.
   *
   * @returns List of order book snapshots
   *
   * @throws {@link LighterOrderBook.GetLighterOrderbookHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterOrderbookHistory(
    request: LighterOrderBook.GetLighterOrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBookArray, LighterOrderBook.GetLighterOrderbookHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/orderbook/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
          {
            name: "granularity",
            value: request.granularity,
            schema: s.defaulted(
              granularity0XArchiveLighterL3OrderBookApiSchema,
              Granularity0XArchiveLighterL3OrderBookApi.Checkpoint,
            ),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOrderBookArraySchema },
        errorFactory: LighterOrderBook.GetLighterOrderbookHistoryError,
      },
      options,
    );
  }
}

export namespace LighterOrderBook {
  export type GetLighterOrderbookRequest = {
    /** Trading pair symbol (e.g., BTC, ETH) */
    symbol: string;
    /** Unix timestamp in milliseconds. If not provided, returns latest snapshot. */
    timestamp?: number;
    /** Requested price levels per side. The Lighter native L2 route includes all served levels. */
    depth?: number;
  };

  export class GetLighterOrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterOrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetLighterOrderbookHistoryRequest = {
    /** Trading pair symbol (e.g., ETH, BTC) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Requested price levels per side. The Lighter native L2 route includes all served levels. */
    depth?: number;
    /**
     * Data resolution: checkpoint (1min, default), 30s, 10s, 1s, tick. Checkpoint history starts
     * January 29, 2026; 30s/10s/1s start January 30, 2026. Billed per row returned (about 1 credit
     * per 1,000 rows, minimum 1 credit per request). Higher resolutions return more rows. **Note:**
     * When granularity=tick, the response format changes to return `checkpoint` and `deltas`
     * instead of a `data` array.
     *
     * @default Granularity0XArchiveLighterL3OrderBookApi.Checkpoint
     */
    granularity?: Granularity0XArchiveLighterL3OrderBookApi;
  };

  export const getLighterOrderbookHistoryRequestSchema: Schema<GetLighterOrderbookHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetLighterOrderbookHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        depth: s.optional(s.int()),
        granularity: s.defaulted(
          granularity0XArchiveLighterL3OrderBookApiSchema,
          Granularity0XArchiveLighterL3OrderBookApi.Checkpoint,
        ),
      }),
    );

  export class GetLighterOrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterOrderbookHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
