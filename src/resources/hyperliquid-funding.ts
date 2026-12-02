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
import { errorSchema, type Error } from "../models/error.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * Hyperliquid funding rate history. Data from May 2023.
 */
export class HyperliquidFunding {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current Hyperliquid funding rate
   *
   * @remarks
   * Get the latest funding rate for a coin.
   *
   * @returns Current funding rate
   *
   * @throws {@link HyperliquidFunding.GetCurrentHyperliquidFundingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentHyperliquidFunding(
    request: HyperliquidFunding.GetCurrentHyperliquidFundingRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingRate, HyperliquidFunding.GetCurrentHyperliquidFundingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/funding/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseFundingRateSchema },
        errorFactory: HyperliquidFunding.GetCurrentHyperliquidFundingError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid funding rate history
   *
   * @remarks
   * Get historical funding rates. Funding is settled every 8 hours on Hyperliquid. Data available
   * from May 2023.
   *
   * @returns Funding rate history
   *
   * @throws {@link HyperliquidFunding.GetHyperliquidFundingHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidFundingHistory(
    request: HyperliquidFunding.GetHyperliquidFundingHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingRateArray, HyperliquidFunding.GetHyperliquidFundingHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/funding/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseFundingRateArraySchema },
        errorFactory: HyperliquidFunding.GetHyperliquidFundingHistoryError,
      },
      options,
    );
  }
}

export namespace HyperliquidFunding {
  export type GetCurrentHyperliquidFundingRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetCurrentHyperliquidFundingError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentHyperliquidFundingError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidFundingHistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Aggregation interval. When omitted, returns raw ~1 min updates. */
    interval?: Interval;
  };

  export const getHyperliquidFundingHistoryRequestSchema: Schema<GetHyperliquidFundingHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidFundingHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.optional(s.lazy(() => intervalSchema)),
      }),
    );

  export class GetHyperliquidFundingHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidFundingHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
