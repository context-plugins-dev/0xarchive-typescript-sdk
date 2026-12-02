import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseOpenInterestArraySchema,
  type ApiResponseOpenInterestArray,
} from "../models/api-response-open-interest-array.js";
import {
  apiResponseOpenInterestSchema,
  type ApiResponseOpenInterest,
} from "../models/api-response-open-interest.js";
import { errorSchema, type Error } from "../models/error.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * HIP-3 Builder Perps historical open interest data. Coverage is symbol-specific; inspect
 * `/v1/symbols` `coverage_by_type.oi` before choosing a time range.
 */
export class Hip3BuilderPerpsOpenInterest {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current HIP-3 open interest
   *
   * @remarks
   * Get the latest open interest value for a HIP-3 Builder Perps coin. Availability is
   * symbol-specific; inspect `/v1/symbols` `coverage_by_type.oi` before relying on the route.
   *
   * @returns Current open interest
   *
   * @throws {@link Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentHip3OpenInterest(
    request: Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOpenInterest, Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/openinterest/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOpenInterestSchema },
        errorFactory: Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 open interest history
   *
   * @remarks
   * Get historical open interest data for a HIP-3 Builder Perps coin. Coverage is symbol-specific;
   * inspect `/v1/symbols` `coverage_by_type.oi` before choosing a time range.
   *
   * @returns Open interest data
   *
   * @throws {@link Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3OpenInterest(
    request: Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOpenInterestArray, Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/openinterest/{symbol}"),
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
        success: { kind: "json", schema: apiResponseOpenInterestArraySchema },
        errorFactory: Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsOpenInterest {
  export type GetCurrentHip3OpenInterestRequest = {
    /** Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. */
    symbol: string;
  };

  export class GetCurrentHip3OpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentHip3OpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3OpenInterestRequest = {
    /** Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. */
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

  export const getHip3OpenInterestRequestSchema: Schema<GetHip3OpenInterestRequest> = s.lazySchema(() =>
    s.object<GetHip3OpenInterestRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      interval: s.optional(s.lazy(() => intervalSchema)),
    }),
  );

  export class GetHip3OpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3OpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
