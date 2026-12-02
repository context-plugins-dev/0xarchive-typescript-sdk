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
import type { Servers } from "../servers.js";

/**
 * Hyperliquid venue-native L2 order book snapshots. Native Hyperliquid source snapshots are capped
 * at 20 levels per side; use the full-depth L2 routes for full-depth aggregated L2.
 */
export class HyperliquidOrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid native L2 order book (20 levels)
   *
   * @remarks
   * Get the latest venue-native Hyperliquid L2 order book snapshot, or a snapshot at a specific
   * timestamp. This native route is capped at the 20 price levels per side provided by Hyperliquid
   * source snapshots. Use `/v1/hyperliquid/orderbook/{symbol}/l2` for full-depth aggregated L2
   * derived from L4.
   *
   * @returns Order book snapshot
   *
   * @throws {@link HyperliquidOrderBook.GetHyperliquidOrderbookError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidOrderbook(
    request: HyperliquidOrderBook.GetHyperliquidOrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBook, HyperliquidOrderBook.GetHyperliquidOrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}"),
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
        errorFactory: HyperliquidOrderBook.GetHyperliquidOrderbookError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid native L2 order book history (20 levels)
   *
   * @remarks
   * Get historical venue-native Hyperliquid L2 order book snapshots within a time range. Historical
   * windows use `start` and `end` Unix-millisecond query parameters. This native route is capped at
   * 20 price levels per side; use `/v1/hyperliquid/orderbook/{symbol}/l2/history` for full-depth
   * checkpoint history derived from L4.
   *
   * @returns List of order book snapshots
   *
   * @throws {@link HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidOrderbookHistory(
    request: HyperliquidOrderBook.GetHyperliquidOrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBookArray, HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orderbook/{symbol}/history"),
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
        errorFactory: HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError,
      },
      options,
    );
  }
}

export namespace HyperliquidOrderBook {
  export type GetHyperliquidOrderbookRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Unix timestamp in milliseconds. If not provided, returns latest snapshot. */
    timestamp?: number;
    /**
     * Requested price levels per side for this native venue snapshot. Hyperliquid native L2 data is
     * capped at 20 levels per side; values above 20 do not return full depth on this route. Use the
     * /l2 routes for full-depth aggregated L2.
     */
    depth?: number;
  };

  export const getHyperliquidOrderbookRequestSchema: Schema<GetHyperliquidOrderbookRequest> = s.lazySchema(
    () =>
      s.object<GetHyperliquidOrderbookRequest>({
        symbol: s.string(),
        timestamp: s.optional(s.int()),
        depth: s.optional(s.int().check(s.lte(20))),
      }),
  );

  export class GetHyperliquidOrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidOrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidOrderbookHistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination (timestamp from previous response's `next_cursor`) */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /**
     * Requested price levels per side for this native venue snapshot. Hyperliquid native L2 data is
     * capped at 20 levels per side; values above 20 do not return full depth on this route. Use the
     * /l2 routes for full-depth aggregated L2.
     */
    depth?: number;
  };

  export const getHyperliquidOrderbookHistoryRequestSchema: Schema<GetHyperliquidOrderbookHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidOrderbookHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        depth: s.optional(s.int().check(s.lte(20))),
      }),
    );

  export class GetHyperliquidOrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidOrderbookHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
