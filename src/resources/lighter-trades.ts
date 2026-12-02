import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseLighterTradeArray0XArchiveLighterTradesApiSchema,
  type ApiResponseLighterTradeArray0XArchiveLighterTradesApi,
} from "../models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * Lighter historical fill data across more than 200 markets. Served history begins August 27, 2025,
 * with exact starts varying by market.
 */
export class LighterTrades {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get recent Lighter trades
   *
   * @remarks
   * Get the most recent trades for a coin, ordered by timestamp descending.
   *
   * @returns List of recent trades
   *
   * @throws {@link LighterTrades.GetLighterRecentTradesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterRecentTrades(
    request: LighterTrades.GetLighterRecentTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLighterTradeArray0XArchiveLighterTradesApi,
    LighterTrades.GetLighterRecentTradesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/trades/{symbol}/recent"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseLighterTradeArray0XArchiveLighterTradesApiSchema },
        errorFactory: LighterTrades.GetLighterRecentTradesError,
      },
      options,
    );
  }

  /**
   * Get Lighter trades
   *
   * @remarks
   * Get historical trades (fills) for a coin within a time range. Served fill history begins August
   * 27, 2025; exact starts vary by market.
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor` for efficient pagination.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link LighterTrades.GetLighterTradesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterTrades(
    request: LighterTrades.GetLighterTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/trades/{symbol}"),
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
        success: { kind: "json", schema: apiResponseLighterTradeArray0XArchiveLighterTradesApiSchema },
        errorFactory: LighterTrades.GetLighterTradesError,
      },
      options,
    );
  }
}

export namespace LighterTrades {
  export type GetLighterRecentTradesRequest = {
    /** Trading pair symbol (e.g., ETH, BTC) */
    symbol: string;
    /** Number of trades to return (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getLighterRecentTradesRequestSchema: Schema<GetLighterRecentTradesRequest> = s.lazySchema(() =>
    s.object<GetLighterRecentTradesRequest>({
      symbol: s.string(),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetLighterRecentTradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterRecentTradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetLighterTradesRequest = {
    /** Trading pair symbol (e.g., ETH, BTC) */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getLighterTradesRequestSchema: Schema<GetLighterTradesRequest> = s.lazySchema(() =>
    s.object<GetLighterTradesRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetLighterTradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterTradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
