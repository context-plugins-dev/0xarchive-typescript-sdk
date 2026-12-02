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
 * HIP-3 Builder Perps historical trade/fill data. Coverage is symbol-specific; inspect
 * `/v1/symbols` `coverage_by_type.trades` before choosing a time range.
 */
export class Hip3BuilderPerpsTrades {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get recent HIP-3 trades
   *
   * @remarks
   * Get the most recent trades for a HIP-3 Builder Perps coin, ordered by timestamp descending.
   * Coverage is symbol-specific; inspect `/v1/symbols` `coverage_by_type.trades` before relying on
   * availability.
   *
   * @returns List of recent trades
   *
   * @throws {@link Hip3BuilderPerpsTrades.GetHip3RecentTradesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3RecentTrades(
    request: Hip3BuilderPerpsTrades.GetHip3RecentTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3RecentTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/trades/{symbol}/recent"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseTradeArraySchema },
        errorFactory: Hip3BuilderPerpsTrades.GetHip3RecentTradesError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 trades
   *
   * @remarks
   * Get historical trades (fills) for a HIP-3 Builder Perps coin within a time range. Coverage is
   * symbol-specific; inspect `/v1/symbols` `coverage_by_type.trades` before choosing a time range.
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor` for efficient pagination.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link Hip3BuilderPerpsTrades.GetHip3TradesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Trades(
    request: Hip3BuilderPerpsTrades.GetHip3TradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3TradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/trades/{symbol}"),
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
        errorFactory: Hip3BuilderPerpsTrades.GetHip3TradesError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsTrades {
  export type GetHip3RecentTradesRequest = {
    /** Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. */
    symbol: string;
    /** Number of trades to return (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getHip3RecentTradesRequestSchema: Schema<GetHip3RecentTradesRequest> = s.lazySchema(() =>
    s.object<GetHip3RecentTradesRequest>({
      symbol: s.string(),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetHip3RecentTradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3RecentTradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3TradesRequest = {
    /** Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. */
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

  export const getHip3TradesRequestSchema: Schema<GetHip3TradesRequest> = s.lazySchema(() =>
    s.object<GetHip3TradesRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetHip3TradesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3TradesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
