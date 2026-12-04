import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseCoinFreshnessSchema,
  type ApiResponseCoinFreshness,
} from "../models/api-response-coin-freshness.js";
import {
  apiResponseCoinSummarySchema,
  type ApiResponseCoinSummary,
} from "../models/api-response-coin-summary.js";
import {
  apiResponseCvdBucketArraySchema,
  type ApiResponseCvdBucketArray,
} from "../models/api-response-cvd-bucket-array.js";
import {
  apiResponseLiquidationVolumeArraySchema,
  type ApiResponseLiquidationVolumeArray,
} from "../models/api-response-liquidation-volume-array.js";
import {
  apiResponsePriceSnapshotArraySchema,
  type ApiResponsePriceSnapshotArray,
} from "../models/api-response-price-snapshot-array.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  IntervalGetHyperliquidCvd,
  intervalGetHyperliquidCvdSchema,
} from "../models/interval-get-hyperliquid-cvd.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * Hyperliquid convenience endpoints: freshness, summary, and price history.
 */
export class HyperliquidConvenience {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid cumulative volume delta
   *
   * @remarks
   * Get hourly cumulative volume delta buckets for a Hyperliquid core symbol. Live responses
   * currently meter this route at 1 credit per request. Use `start`, `end`, and `interval` to bound
   * the returned window.
   *
   * @returns CVD buckets
   *
   * @throws {@link HyperliquidConvenience.GetHyperliquidCvdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidCvd(
    request: HyperliquidConvenience.GetHyperliquidCvdRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCvdBucketArray, HyperliquidConvenience.GetHyperliquidCvdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/cvd/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(intervalGetHyperliquidCvdSchema, IntervalGetHyperliquidCvd._1H),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCvdBucketArraySchema },
        errorFactory: HyperliquidConvenience.GetHyperliquidCvdError,
      },
      options,
    );
  }

  /**
   * Get data freshness
   *
   * @remarks
   * Check when data was last updated for each data type for a specific coin.
   *
   * @returns Data freshness for the coin
   *
   * @throws {@link HyperliquidConvenience.GetHyperliquidFreshnessError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidFreshness(
    request: HyperliquidConvenience.GetHyperliquidFreshnessRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCoinFreshness, HyperliquidConvenience.GetHyperliquidFreshnessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/freshness/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCoinFreshnessSchema },
        errorFactory: HyperliquidConvenience.GetHyperliquidFreshnessError,
      },
      options,
    );
  }

  /**
   * Get aggregated liquidation volume
   *
   * @remarks
   * Get pre-aggregated liquidation volumes in time-bucketed intervals. Returns total, long, and
   * short USD volumes with counts.
   *
   * @returns Aggregated liquidation volume data
   *
   * @throws {@link HyperliquidConvenience.GetHyperliquidLiquidationVolumeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidLiquidationVolume(
    request: HyperliquidConvenience.GetHyperliquidLiquidationVolumeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLiquidationVolumeArray,
    HyperliquidConvenience.GetHyperliquidLiquidationVolumeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/liquidations/{symbol}/volume"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseLiquidationVolumeArraySchema },
        errorFactory: HyperliquidConvenience.GetHyperliquidLiquidationVolumeError,
      },
      options,
    );
  }

  /**
   * Get price history
   *
   * @remarks
   * Get mark/oracle price history. Lightweight projection of open interest data returning only
   * price fields.
   *
   * @returns Price history data
   *
   * @throws {@link HyperliquidConvenience.GetHyperliquidPriceHistoryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidPriceHistory(
    request: HyperliquidConvenience.GetHyperliquidPriceHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePriceSnapshotArray, HyperliquidConvenience.GetHyperliquidPriceHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/prices/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponsePriceSnapshotArraySchema },
        errorFactory: HyperliquidConvenience.GetHyperliquidPriceHistoryError,
      },
      options,
    );
  }

  /**
   * Get market summary
   *
   * @remarks
   * Get a combined market summary including price, funding, OI, volume, and liquidation data in a
   * single call.
   *
   * @returns Market summary for the coin
   *
   * @throws {@link HyperliquidConvenience.GetHyperliquidSummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSummary(
    request: HyperliquidConvenience.GetHyperliquidSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCoinSummary, HyperliquidConvenience.GetHyperliquidSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/summary/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCoinSummarySchema },
        errorFactory: HyperliquidConvenience.GetHyperliquidSummaryError,
      },
      options,
    );
  }
}

export namespace HyperliquidConvenience {
  export type GetHyperliquidCvdRequest = {
    /** Trading pair symbol (e.g., BTC, ETH) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults depend on the route family. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Aggregation interval. Supported public buckets are 1h, 4h, 1d, and 1w.
     *
     * @default IntervalGetHyperliquidCvd._1H
     */
    interval?: IntervalGetHyperliquidCvd;
  };

  export class GetHyperliquidCvdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidCvdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidFreshnessRequest = {
    /** Coin symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetHyperliquidFreshnessError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidFreshnessError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidLiquidationVolumeRequest = {
    /** Coin symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in milliseconds */
    start?: number;
    /** End timestamp in milliseconds */
    end?: number;
    /** Aggregation interval */
    interval?: Interval;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Cursor for pagination */
    cursor?: string;
  };

  export const getHyperliquidLiquidationVolumeRequestSchema: Schema<GetHyperliquidLiquidationVolumeRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidLiquidationVolumeRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        interval: s.optional(s.lazy(() => intervalSchema)),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        cursor: s.optional(s.string()),
      }),
    );

  export class GetHyperliquidLiquidationVolumeError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidLiquidationVolumeError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidPriceHistoryRequest = {
    /** Coin symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in milliseconds */
    start?: number;
    /** End timestamp in milliseconds */
    end?: number;
    /** Aggregation interval */
    interval?: Interval;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Cursor for pagination */
    cursor?: string;
  };

  export const getHyperliquidPriceHistoryRequestSchema: Schema<GetHyperliquidPriceHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidPriceHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        interval: s.optional(s.lazy(() => intervalSchema)),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        cursor: s.optional(s.string()),
      }),
    );

  export class GetHyperliquidPriceHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidPriceHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidSummaryRequest = {
    /** Coin symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetHyperliquidSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSummaryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
