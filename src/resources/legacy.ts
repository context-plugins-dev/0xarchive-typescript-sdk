import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseFundingRateArraySchema,
  type ApiResponseFundingRateArray,
} from "../models/api-response-funding-rate-array.js";
import {
  apiResponseFundingRateSchema,
  type ApiResponseFundingRate,
} from "../models/api-response-funding-rate.js";
import {
  apiResponseInstrumentArraySchema,
  type ApiResponseInstrumentArray,
} from "../models/api-response-instrument-array.js";
import {
  apiResponseInstrumentSchema,
  type ApiResponseInstrument,
} from "../models/api-response-instrument.js";
import {
  apiResponseOpenInterestArraySchema,
  type ApiResponseOpenInterestArray,
} from "../models/api-response-open-interest-array.js";
import {
  apiResponseOpenInterestSchema,
  type ApiResponseOpenInterest,
} from "../models/api-response-open-interest.js";
import {
  apiResponseOrderBookArraySchema,
  type ApiResponseOrderBookArray,
} from "../models/api-response-order-book-array.js";
import { apiResponseOrderBookSchema, type ApiResponseOrderBook } from "../models/api-response-order-book.js";
import {
  apiResponseTradeArraySchema,
  type ApiResponseTradeArray,
} from "../models/api-response-trade-array.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * Deprecated endpoints that default to Hyperliquid. Use the exchange-specific endpoints
 * (`/v1/hyperliquid/*`, `/v1/lighter/*`, `/v1/hyperliquid/hip3/*`) instead.
 */
export class Legacy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current funding rate (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/funding/{symbol}/current` or
   * `/v1/lighter/funding/{symbol}/current` instead.
   *
   * Get the latest funding rate for a coin.
   *
   * @returns Current funding rate
   *
   * @throws {@link Legacy.GetCurrentFundingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getCurrentFunding(
    request: Legacy.GetCurrentFundingRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingRate, Legacy.GetCurrentFundingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/funding/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseFundingRateSchema },
        errorFactory: Legacy.GetCurrentFundingError,
      },
      options,
    );
  }

  /**
   * Get current open interest (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/openinterest/{symbol}/current` or
   * `/v1/lighter/openinterest/{symbol}/current` instead.
   *
   * Get the latest open interest value and market context.
   *
   * @returns Current open interest
   *
   * @throws {@link Legacy.GetCurrentOpenInterestError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getCurrentOpenInterest(
    request: Legacy.GetCurrentOpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOpenInterest, Legacy.GetCurrentOpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/openinterest/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOpenInterestSchema },
        errorFactory: Legacy.GetCurrentOpenInterestError,
      },
      options,
    );
  }

  /**
   * Get funding rate history (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/funding/{symbol}` or `/v1/lighter/funding/{symbol}`
   * instead.
   *
   * Get historical funding rates. Funding is settled every 8 hours on Hyperliquid.
   *
   * @returns Funding rate history
   *
   * @throws {@link Legacy.GetFundingHistoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getFundingHistory(
    request: Legacy.GetFundingHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingRateArray, Legacy.GetFundingHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/funding/{symbol}"),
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
        success: { kind: "json", schema: apiResponseFundingRateArraySchema },
        errorFactory: Legacy.GetFundingHistoryError,
      },
      options,
    );
  }

  /**
   * Get instrument (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/instruments/{symbol}` or
   * `/v1/lighter/instruments/{symbol}` instead.
   *
   * Get details for a specific trading instrument.
   *
   * @returns Instrument details
   *
   * @throws {@link Legacy.GetInstrumentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getInstrument(
    request: Legacy.GetInstrumentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseInstrument, Legacy.GetInstrumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/instruments/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseInstrumentSchema },
        errorFactory: Legacy.GetInstrumentError,
      },
      options,
    );
  }

  /**
   * Get open interest history (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/openinterest/{symbol}` or
   * `/v1/lighter/openinterest/{symbol}` instead.
   *
   * Get historical open interest data with associated market context (mark price, oracle price,
   * volume, etc.).
   *
   * @returns Open interest data
   *
   * @throws {@link Legacy.GetOpenInterestError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getOpenInterest(
    request: Legacy.GetOpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOpenInterestArray, Legacy.GetOpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/openinterest/{symbol}"),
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
        success: { kind: "json", schema: apiResponseOpenInterestArraySchema },
        errorFactory: Legacy.GetOpenInterestError,
      },
      options,
    );
  }

  /**
   * Get order book (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/orderbook/{symbol}` for the native 20-level Hyperliquid
   * snapshot or `/v1/hyperliquid/orderbook/{symbol}/l2` for full-depth aggregated L2. Use
   * `/v1/lighter/orderbook/{symbol}` for Lighter.
   *
   * Get the latest deprecated compatibility order book snapshot for a coin, or at a specific
   * timestamp. This Hyperliquid compatibility route is capped at the native 20 price levels per
   * side.
   *
   * @returns Order book snapshot
   *
   * @throws {@link Legacy.GetOrderbookError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getOrderbook(
    request: Legacy.GetOrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBook, Legacy.GetOrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/orderbook/{symbol}"),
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
        errorFactory: Legacy.GetOrderbookError,
      },
      options,
    );
  }

  /**
   * Get order book history (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/orderbook/{symbol}/history` for native 20-level
   * Hyperliquid history or `/v1/hyperliquid/orderbook/{symbol}/l2/history` for full-depth L2
   * checkpoint history. Use `/v1/lighter/orderbook/{symbol}/history` for Lighter.
   *
   * Get historical deprecated compatibility order book snapshots within a time range. Historical
   * windows use `start` and `end` Unix-millisecond query parameters. This Hyperliquid compatibility
   * route is capped at 20 levels per side.
   *
   * @returns List of order book snapshots
   *
   * @throws {@link Legacy.GetOrderbookHistoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getOrderbookHistory(
    request: Legacy.GetOrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBookArray, Legacy.GetOrderbookHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/orderbook/{symbol}/history"),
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
        errorFactory: Legacy.GetOrderbookHistoryError,
      },
      options,
    );
  }

  /**
   * Get trades (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/trades/{symbol}` or `/v1/lighter/trades/{symbol}` instead.
   *
   * Get historical trades (fills) for a coin within a time range. Includes full execution details
   * like fees, PnL, and position direction.
   *
   * **Pagination:** Use the `cursor` parameter with the timestamp from the previous response's
   * `next_cursor` for efficient pagination through large datasets.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link Legacy.GetTradesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getTrades(
    request: Legacy.GetTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, Legacy.GetTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/trades/{symbol}"),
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
        success: { kind: "json", schema: apiResponseTradeArraySchema },
        errorFactory: Legacy.GetTradesError,
      },
      options,
    );
  }

  /**
   * Get trades with cursor pagination (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/trades/{symbol}` or `/v1/lighter/trades/{symbol}` instead.
   *
   * Get historical trades using cursor-based pagination. This is the same as `/v1/trades/{symbol}`
   * with cursor pagination (which is now the default). This endpoint is maintained for backwards
   * compatibility and explicit cursor-only usage.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link Legacy.GetTradesCursorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getTradesCursor(
    request: Legacy.GetTradesCursorRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, Legacy.GetTradesCursorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/trades/{symbol}/cursor"),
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
        success: { kind: "json", schema: apiResponseTradeArraySchema },
        errorFactory: Legacy.GetTradesCursorError,
      },
      options,
    );
  }

  /**
   * List instruments (Deprecated)
   *
   * @remarks
   * **Deprecated:** Use `/v1/hyperliquid/instruments` or `/v1/lighter/instruments` instead.
   *
   * Get all available trading instruments with their specifications.
   *
   * @returns List of instruments
   *
   * @throws {@link Legacy.ListInstrumentsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listInstruments(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseInstrumentArray, Legacy.ListInstrumentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/instruments"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseInstrumentArraySchema },
        errorFactory: Legacy.ListInstrumentsError,
      },
      options,
    );
  }
}

export namespace Legacy {
  export type GetCurrentFundingRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetCurrentFundingError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentFundingError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetCurrentOpenInterestRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetCurrentOpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentOpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetFundingHistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Cursor for pagination (timestamp from previous response's `next_cursor`). If not provided,
     * starts from the beginning of the range.
     */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getFundingHistoryRequestSchema: Schema<GetFundingHistoryRequest> = s.lazySchema(() =>
    s.object<GetFundingHistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetFundingHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFundingHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetInstrumentRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstrumentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetOpenInterestRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Cursor for pagination (timestamp from previous response's `next_cursor`). If not provided,
     * starts from the beginning of the range.
     */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getOpenInterestRequestSchema: Schema<GetOpenInterestRequest> = s.lazySchema(() =>
    s.object<GetOpenInterestRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetOpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetOrderbookRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Unix timestamp in milliseconds. If not provided, returns latest snapshot. */
    timestamp?: number;
    /**
     * Requested price levels per side for this deprecated Hyperliquid compatibility route. Native
     * Hyperliquid L2 data is capped at 20 levels per side; values above 20 do not return full depth
     * here. Use /v1/hyperliquid/orderbook/{symbol}/l2 for full-depth aggregated L2.
     */
    depth?: number;
  };

  export const getOrderbookRequestSchema: Schema<GetOrderbookRequest> = s.lazySchema(() =>
    s.object<GetOrderbookRequest>({
      symbol: s.string(),
      timestamp: s.optional(s.int()),
      depth: s.optional(s.int().check(s.lte(20))),
    }),
  );

  export class GetOrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetOrderbookHistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Cursor for pagination (timestamp from previous response's `next_cursor`). If not provided,
     * starts from the beginning of the range.
     */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /**
     * Requested price levels per side for this deprecated Hyperliquid compatibility route. Native
     * Hyperliquid L2 data is capped at 20 levels per side; values above 20 do not return full depth
     * here. Use /v1/hyperliquid/orderbook/{symbol}/l2 for full-depth aggregated L2.
     */
    depth?: number;
  };

  export const getOrderbookHistoryRequestSchema: Schema<GetOrderbookHistoryRequest> = s.lazySchema(() =>
    s.object<GetOrderbookHistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      depth: s.optional(s.int().check(s.lte(20))),
    }),
  );

  export class GetOrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrderbookHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetTradesRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * **Recommended.** Cursor for pagination (use the value from previous response's
     * `next_cursor`). The cursor is an opaque string that should be passed as-is.
     */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getTradesRequestSchema: Schema<GetTradesRequest> = s.lazySchema(() =>
    s.object<GetTradesRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetTradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetTradesCursorRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Cursor for pagination (use the value from previous response's `next_cursor`). The cursor is
     * an opaque string that should be passed as-is.
     */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getTradesCursorRequestSchema: Schema<GetTradesCursorRequest> = s.lazySchema(() =>
    s.object<GetTradesCursorRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetTradesCursorError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTradesCursorError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class ListInstrumentsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListInstrumentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
