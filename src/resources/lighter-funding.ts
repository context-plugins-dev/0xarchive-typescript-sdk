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
 * Lighter funding rate history. Data from August 2025.
 */
export class LighterFunding {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current Lighter funding rate
   *
   * @remarks
   * Get the latest Lighter funding rate for a coin. `funding_rate` is a fractional, non-annualized
   * decimal, not percentage points.
   *
   * @returns Current funding rate
   *
   * @throws {@link LighterFunding.GetCurrentLighterFundingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentLighterFunding(
    request: LighterFunding.GetCurrentLighterFundingRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingRate, LighterFunding.GetCurrentLighterFundingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/funding/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseFundingRateSchema },
        errorFactory: LighterFunding.GetCurrentLighterFundingError,
      },
      options,
    );
  }

  /**
   * Get Lighter funding rate history
   *
   * @remarks
   * Get historical Lighter funding rates. `funding_rate` is a fractional, non-annualized decimal,
   * not percentage points. Data available from August 2025.
   *
   * @returns Funding rate history
   *
   * @throws {@link LighterFunding.GetLighterFundingHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterFundingHistory(
    request: LighterFunding.GetLighterFundingHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingRateArray, LighterFunding.GetLighterFundingHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/funding/{symbol}"),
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
        errorFactory: LighterFunding.GetLighterFundingHistoryError,
      },
      options,
    );
  }
}

export namespace LighterFunding {
  export type GetCurrentLighterFundingRequest = {
    /** Trading pair symbol (e.g., ETH, BTC) */
    symbol: string;
  };

  export class GetCurrentLighterFundingError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentLighterFundingError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetLighterFundingHistoryRequest = {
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
    /** Aggregation interval. When omitted, returns raw ~10 sec updates. */
    interval?: Interval;
  };

  export const getLighterFundingHistoryRequestSchema: Schema<GetLighterFundingHistoryRequest> = s.lazySchema(
    () =>
      s.object<GetLighterFundingHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.optional(s.lazy(() => intervalSchema)),
      }),
  );

  export class GetLighterFundingHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterFundingHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
