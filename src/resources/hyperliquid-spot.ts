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
import { apiResponseOrderBookSchema, type ApiResponseOrderBook } from "../models/api-response-order-book.js";
import {
  apiResponseSpotFreshnessSchema,
  type ApiResponseSpotFreshness,
} from "../models/api-response-spot-freshness.js";
import {
  apiResponseSpotPairArraySchema,
  type ApiResponseSpotPairArray,
} from "../models/api-response-spot-pair-array.js";
import { apiResponseSpotPairSchema, type ApiResponseSpotPair } from "../models/api-response-spot-pair.js";
import {
  apiResponseSpotTwapArraySchema,
  type ApiResponseSpotTwapArray,
} from "../models/api-response-spot-twap-array.js";
import {
  apiResponseTradeArraySchema,
  type ApiResponseTradeArray,
} from "../models/api-response-trade-array.js";
import { errorSchema, type Error } from "../models/error.js";
import { endSchema, type End } from "../models/unions/end.js";
import { startSchema, type Start } from "../models/unions/start.js";
import { timestampModelSchema, type TimestampModel } from "../models/unions/timestamp-model.js";
import {
  v1HyperliquidSpotOrderbookL4DiffsResponseSchema,
  type V1HyperliquidSpotOrderbookL4DiffsResponse,
} from "../models/v1-hyperliquid-spot-orderbook-l4-diffs-response.js";
import {
  v1HyperliquidSpotOrdersHistoryResponseSchema,
  type V1HyperliquidSpotOrdersHistoryResponse,
} from "../models/v1-hyperliquid-spot-orders-history-response.js";
import type { Servers } from "../servers.js";

/**
 * Hyperliquid Spot pair, order book, trade, reconstruction, TWAP, and freshness routes.
 */
export class HyperliquidSpot {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid Spot freshness
   *
   * @remarks
   * Check when Spot order book, trade, L4, orders, and TWAP data was last updated for a Hyperliquid
   * Spot pair.
   *
   * @returns Hyperliquid Spot freshness data
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotFreshnessError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotFreshness(
    request: HyperliquidSpot.GetHyperliquidSpotFreshnessRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseSpotFreshness, HyperliquidSpot.GetHyperliquidSpotFreshnessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/freshness/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseSpotFreshnessSchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotFreshnessError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot L4 order book diffs
   *
   * @remarks
   * Get per-order diff events for Hyperliquid Spot L4 reconstruction. Diff items may include an
   * optional insert_before field (order ID or null): for a new ALO order granted queue priority, it
   * names the resting order this one is inserted ahead of within its price level. null or absent
   * means tail append. Present on data from 2026-07-21 onward.
   *
   * @returns L4 orderbook diff events
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotL4DiffsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotL4Diffs(
    request: HyperliquidSpot.GetHyperliquidSpotL4DiffsRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidSpotOrderbookL4DiffsResponse, HyperliquidSpot.GetHyperliquidSpotL4DiffsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/orderbook/{symbol}/l4/diffs"),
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
        success: { kind: "json", schema: v1HyperliquidSpotOrderbookL4DiffsResponseSchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotL4DiffsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot L4 order book history
   *
   * @remarks
   * Get historical Hyperliquid Spot L4 order book reconstruction windows. Within each price level,
   * bids and asks are ordered by true queue priority (ALO priority insertions included), not by
   * placement time. Depth truncation is by order count, so the orders at a depth cut can differ
   * from responses served before 2026-07-21.
   *
   * @returns Typed L4 orderbook checkpoint array
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotL4HistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotL4History(
    request: HyperliquidSpot.GetHyperliquidSpotL4HistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBookArray, HyperliquidSpot.GetHyperliquidSpotL4HistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/orderbook/{symbol}/l4/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 10) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseL4OrderBookArraySchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotL4HistoryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot L4 order book
   *
   * @remarks
   * Get the L4 order-level reconstruction checkpoint for a Hyperliquid Spot pair. Within each price
   * level, bids and asks are ordered by true queue priority (ALO priority insertions included), not
   * by placement time. Depth truncation is by order count, so the orders at a depth cut can differ
   * from responses served before 2026-07-21.
   *
   * @returns Typed L4 orderbook snapshot
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotL4OrderbookError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotL4Orderbook(
    request: HyperliquidSpot.GetHyperliquidSpotL4OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL4OrderBook, HyperliquidSpot.GetHyperliquidSpotL4OrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/orderbook/{symbol}/l4"),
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
        errorFactory: HyperliquidSpot.GetHyperliquidSpotL4OrderbookError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot order history
   *
   * @remarks
   * Get historical order events for a Hyperliquid Spot pair.
   *
   * @returns Order lifecycle events
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotOrderHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotOrderHistory(
    request: HyperliquidSpot.GetHyperliquidSpotOrderHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidSpotOrdersHistoryResponse, HyperliquidSpot.GetHyperliquidSpotOrderHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/orders/{symbol}/history"),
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
        success: { kind: "json", schema: v1HyperliquidSpotOrdersHistoryResponseSchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotOrderHistoryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot order book
   *
   * @remarks
   * Get the latest Hyperliquid Spot order book snapshot for a pair, or a historical snapshot when
   * timestamp is supplied.
   *
   * @returns Order book snapshot
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotOrderbookError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotOrderbook(
    request: HyperliquidSpot.GetHyperliquidSpotOrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBook, HyperliquidSpot.GetHyperliquidSpotOrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/orderbook/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          {
            name: "timestamp",
            value: request.timestamp,
            schema: s.optional(s.lazy(() => timestampModelSchema)),
          },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOrderBookSchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotOrderbookError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot pair metadata
   *
   * @remarks
   * Get metadata for one Hyperliquid Spot pair.
   *
   * @returns Hyperliquid Spot pair metadata
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotPairError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotPair(
    request: HyperliquidSpot.GetHyperliquidSpotPairRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseSpotPair, HyperliquidSpot.GetHyperliquidSpotPairError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/pairs/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseSpotPairSchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotPairError,
      },
      options,
    );
  }

  /**
   * List Hyperliquid Spot pairs
   *
   * @remarks
   * List Hyperliquid Spot pairs available through 0xArchive.
   *
   * @returns List of Hyperliquid Spot pairs
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotPairsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotPairs(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseSpotPairArray, HyperliquidSpot.GetHyperliquidSpotPairsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/pairs"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseSpotPairArraySchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotPairsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot trades
   *
   * @remarks
   * Get bounded historical trades for a Hyperliquid Spot pair.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotTradesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotTrades(
    request: HyperliquidSpot.GetHyperliquidSpotTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, HyperliquidSpot.GetHyperliquidSpotTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/trades/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => startSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => endSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseTradeArraySchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotTradesError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot TWAP
   *
   * @remarks
   * Get TWAP data for a Hyperliquid Spot pair.
   *
   * @returns Hyperliquid Spot TWAP data
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotTwapError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotTwap(
    request: HyperliquidSpot.GetHyperliquidSpotTwapRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotTwapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/twap/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => startSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => endSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseSpotTwapArraySchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotTwapError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid Spot user TWAP
   *
   * @remarks
   * Get TWAP data scoped to a Hyperliquid user address.
   *
   * @returns Hyperliquid Spot user TWAP data
   *
   * @throws {@link HyperliquidSpot.GetHyperliquidSpotUserTwapError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotUserTwap(
    request: HyperliquidSpot.GetHyperliquidSpotUserTwapRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotUserTwapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/twap/user/{user}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "user", value: request.user, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => startSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => endSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseSpotTwapArraySchema },
        errorFactory: HyperliquidSpot.GetHyperliquidSpotUserTwapError,
      },
      options,
    );
  }

  /**
   * Get recent Hyperliquid spot trades
   *
   * @remarks
   * Get the most recent trades for a Hyperliquid spot pair, ordered by timestamp descending.
   *
   * @returns List of recent trades
   *
   * @throws {@link HyperliquidSpot.GetSpotTradesRecentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSpotTradesRecent(
    request: HyperliquidSpot.GetSpotTradesRecentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, HyperliquidSpot.GetSpotTradesRecentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/trades/{symbol}/recent"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseTradeArraySchema },
        errorFactory: HyperliquidSpot.GetSpotTradesRecentError,
      },
      options,
    );
  }
}

export namespace HyperliquidSpot {
  export type GetHyperliquidSpotFreshnessRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
  };

  export class GetHyperliquidSpotFreshnessError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotFreshnessError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotL4DiffsRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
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
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of records to return. @default 100 */
    limit?: number;
  };

  export const getHyperliquidSpotL4DiffsRequestSchema: Schema<GetHyperliquidSpotL4DiffsRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidSpotL4DiffsRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(10000)), 100),
      }),
    );

  export class GetHyperliquidSpotL4DiffsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotL4DiffsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotL4HistoryRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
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
    /** Maximum number of records to return (default: 10, hard cap: 10). @default 10 */
    limit?: number;
  };

  export const getHyperliquidSpotL4HistoryRequestSchema: Schema<GetHyperliquidSpotL4HistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidSpotL4HistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(10)), 10),
      }),
    );

  export class GetHyperliquidSpotL4HistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotL4HistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotL4OrderbookRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
    /**
     * Unix timestamp in milliseconds for the Hyperliquid Spot snapshot. If omitted, returns the
     * latest snapshot. ISO 8601 strings are rejected.
     */
    timestamp?: number;
    /**
     * Maximum number of resting orders retained per side for this Hyperliquid Spot L4 snapshot.
     * Omit for the full stored depth.
     */
    depth?: number;
  };

  export class GetHyperliquidSpotL4OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotL4OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotOrderHistoryRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
    /** Start timestamp, Unix milliseconds (e.g. 1767225600000) */
    start?: number;
    /** End timestamp, Unix milliseconds */
    end?: number;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of records to return. @default 100 */
    limit?: number;
  };

  export const getHyperliquidSpotOrderHistoryRequestSchema: Schema<GetHyperliquidSpotOrderHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidSpotOrderHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(10000)), 100),
      }),
    );

  export class GetHyperliquidSpotOrderHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotOrderHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotOrderbookRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
    /** Timestamp for historical lookup. Supports the timestamp format used by the route family. */
    timestamp?: TimestampModel;
    /** Number of price levels per side. */
    depth?: number;
  };

  export class GetHyperliquidSpotOrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotOrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotPairRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
  };

  export class GetHyperliquidSpotPairError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotPairError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class GetHyperliquidSpotPairsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotPairsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotTradesRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
    /** Start timestamp for bounded historical queries. */
    start?: Start;
    /** End timestamp for bounded historical queries. */
    end?: End;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of records to return. @default 100 */
    limit?: number;
  };

  export const getHyperliquidSpotTradesRequestSchema: Schema<GetHyperliquidSpotTradesRequest> = s.lazySchema(
    () =>
      s.object<GetHyperliquidSpotTradesRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => startSchema)),
        end: s.optional(s.lazy(() => endSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(10000)), 100),
      }),
  );

  export class GetHyperliquidSpotTradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotTradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotTwapRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC */
    symbol: string;
    /** Start timestamp for bounded historical queries. */
    start?: Start;
    /** End timestamp for bounded historical queries. */
    end?: End;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of records to return. @default 100 */
    limit?: number;
  };

  export const getHyperliquidSpotTwapRequestSchema: Schema<GetHyperliquidSpotTwapRequest> = s.lazySchema(() =>
    s.object<GetHyperliquidSpotTwapRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => startSchema)),
      end: s.optional(s.lazy(() => endSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 100),
    }),
  );

  export class GetHyperliquidSpotTwapError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotTwapError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSpotUserTwapRequest = {
    /** Hyperliquid user address. */
    user: string;
    /** Start timestamp for bounded historical queries. */
    start?: Start;
    /** End timestamp for bounded historical queries. */
    end?: End;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of records to return. @default 100 */
    limit?: number;
  };

  export const getHyperliquidSpotUserTwapRequestSchema: Schema<GetHyperliquidSpotUserTwapRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidSpotUserTwapRequest>({
        user: s.string(),
        start: s.optional(s.lazy(() => startSchema)),
        end: s.optional(s.lazy(() => endSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(10000)), 100),
      }),
    );

  export class GetHyperliquidSpotUserTwapError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotUserTwapError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetSpotTradesRecentRequest = {
    /** Spot trading pair symbol in dashed form (e.g., HYPE-USDC, PURR-USDC) */
    symbol: string;
    /** Number of trades to return (default: 100, max: 10000) @default 100 */
    limit?: number;
  };

  export const getSpotTradesRecentRequestSchema: Schema<GetSpotTradesRecentRequest> = s.lazySchema(() =>
    s.object<GetSpotTradesRecentRequest>({
      symbol: s.string(),
      limit: s.defaulted(s.int().check(s.lte(10000)), 100),
    }),
  );

  export class GetSpotTradesRecentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSpotTradesRecentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
