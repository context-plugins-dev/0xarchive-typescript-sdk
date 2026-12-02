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
 * Hyperliquid historical open interest and market context data. Data from May 2023.
 */
export class HyperliquidOpenInterest {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current Hyperliquid open interest
   *
   * @remarks
   * Get the latest open interest value and market context.
   *
   * @returns Current open interest
   *
   * @throws {@link HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentHyperliquidOpenInterest(
    request: HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOpenInterest, HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/openinterest/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOpenInterestSchema },
        errorFactory: HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid open interest history
   *
   * @remarks
   * Get historical open interest data with associated market context (mark price, oracle price,
   * volume, etc.). Data available from May 2023.
   *
   * @returns Open interest data
   *
   * @throws {@link HyperliquidOpenInterest.GetHyperliquidOpenInterestError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidOpenInterest(
    request: HyperliquidOpenInterest.GetHyperliquidOpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOpenInterestArray, HyperliquidOpenInterest.GetHyperliquidOpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/openinterest/{symbol}"),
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
        errorFactory: HyperliquidOpenInterest.GetHyperliquidOpenInterestError,
      },
      options,
    );
  }
}

export namespace HyperliquidOpenInterest {
  export type GetCurrentHyperliquidOpenInterestRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetCurrentHyperliquidOpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentHyperliquidOpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidOpenInterestRequest = {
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

  export const getHyperliquidOpenInterestRequestSchema: Schema<GetHyperliquidOpenInterestRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidOpenInterestRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.optional(s.lazy(() => intervalSchema)),
      }),
    );

  export class GetHyperliquidOpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidOpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
