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
  apiResponsePriceSnapshotArraySchema,
  type ApiResponsePriceSnapshotArray,
} from "../models/api-response-price-snapshot-array.js";
import { errorSchema, type Error } from "../models/error.js";
import { IntervalGetHip3Cvd, intervalGetHip3CvdSchema } from "../models/interval-get-hip3-cvd.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * HIP-3 convenience endpoints: freshness, summary, and price history.
 */
export class Hip3BuilderPerpsConvenience {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 cumulative volume delta
   *
   * @remarks
   * Get hourly cumulative volume delta buckets for a HIP-3 builder-perp symbol. Live responses
   * currently meter this route at 1 credit per request. Preserve the builder prefix and symbol
   * case.
   *
   * @returns HIP-3 CVD buckets
   *
   * @throws {@link Hip3BuilderPerpsConvenience.GetHip3CvdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Cvd(
    request: Hip3BuilderPerpsConvenience.GetHip3CvdRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCvdBucketArray, Hip3BuilderPerpsConvenience.GetHip3CvdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/cvd/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(intervalGetHip3CvdSchema, IntervalGetHip3Cvd._1H),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCvdBucketArraySchema },
        errorFactory: Hip3BuilderPerpsConvenience.GetHip3CvdError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 data freshness
   *
   * @remarks
   * Check when data was last updated for each data type for a specific HIP-3 coin. Coin names are
   * case-sensitive.
   *
   * @returns Data freshness for the coin
   *
   * @throws {@link Hip3BuilderPerpsConvenience.GetHip3FreshnessError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Freshness(
    request: Hip3BuilderPerpsConvenience.GetHip3FreshnessRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCoinFreshness, Hip3BuilderPerpsConvenience.GetHip3FreshnessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/freshness/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCoinFreshnessSchema },
        errorFactory: Hip3BuilderPerpsConvenience.GetHip3FreshnessError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 price history
   *
   * @remarks
   * Get mark/oracle/mid price history. Lightweight projection of open interest data. Coin names are
   * case-sensitive.
   *
   * @returns Price history data
   *
   * @throws {@link Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3PriceHistory(
    request: Hip3BuilderPerpsConvenience.GetHip3PriceHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePriceSnapshotArray, Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/prices/{symbol}"),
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
        errorFactory: Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 market summary
   *
   * @remarks
   * Get a combined market summary including price, mid price, funding, and open interest in a
   * single call.
   *
   * @returns Market summary for the coin
   *
   * @throws {@link Hip3BuilderPerpsConvenience.GetHip3SummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Summary(
    request: Hip3BuilderPerpsConvenience.GetHip3SummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCoinSummary, Hip3BuilderPerpsConvenience.GetHip3SummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/summary/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCoinSummarySchema },
        errorFactory: Hip3BuilderPerpsConvenience.GetHip3SummaryError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsConvenience {
  export type GetHip3CvdRequest = {
    /** HIP-3 symbol with builder prefix. Case-sensitive. */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults depend on the route family. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Aggregation interval. Supported public buckets are 1h, 4h, 1d, and 1w.
     *
     * @default IntervalGetHip3Cvd._1H
     */
    interval?: IntervalGetHip3Cvd;
  };

  export class GetHip3CvdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3CvdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3FreshnessRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., km:US500) */
    symbol: string;
  };

  export class GetHip3FreshnessError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3FreshnessError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3PriceHistoryRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., km:US500) */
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

  export const getHip3PriceHistoryRequestSchema: Schema<GetHip3PriceHistoryRequest> = s.lazySchema(() =>
    s.object<GetHip3PriceHistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      interval: s.optional(s.lazy(() => intervalSchema)),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetHip3PriceHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3PriceHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3SummaryRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., km:US500) */
    symbol: string;
  };

  export class GetHip3SummaryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3SummaryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
