import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseTradeArraySchema,
  type ApiResponseTradeArray,
} from "../models/api-response-trade-array.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * HIP-4 outcome markets historical trade/fill data. Data from May 2026.
 */
export class Hip4OutcomesTrades {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get recent HIP-4 trades
   *
   * @remarks
   * Get the most recent trades for a HIP-4 outcome side, ordered by timestamp descending. Data
   * available from May 2026.
   *
   * @returns List of recent trades
   *
   * @throws {@link Hip4OutcomesTrades.GetHip4RecentTradesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4RecentTrades(
    request: Hip4OutcomesTrades.GetHip4RecentTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4RecentTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/trades/{symbol}/recent"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseTradeArraySchema },
        errorFactory: Hip4OutcomesTrades.GetHip4RecentTradesError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 trades
   *
   * @remarks
   * Get historical trades (fills) for a HIP-4 outcome side within a time range. Data available from
   * May 2026.
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor` for efficient pagination.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link Hip4OutcomesTrades.GetHip4TradesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Trades(
    request: Hip4OutcomesTrades.GetHip4TradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4TradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/trades/{symbol}"),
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
        errorFactory: Hip4OutcomesTrades.GetHip4TradesError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesTrades {
  export type GetHip4RecentTradesRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /** Number of trades to return (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getHip4RecentTradesRequestSchema: Schema<GetHip4RecentTradesRequest> = s.lazySchema(() =>
    s.object<GetHip4RecentTradesRequest>({
      symbol: s.string(),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetHip4RecentTradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4RecentTradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4TradesRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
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

  export const getHip4TradesRequestSchema: Schema<GetHip4TradesRequest> = s.lazySchema(() =>
    s.object<GetHip4TradesRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetHip4TradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4TradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
