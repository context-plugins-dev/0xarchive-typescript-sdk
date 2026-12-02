import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseOrderBookArraySchema,
  type ApiResponseOrderBookArray,
} from "../models/api-response-order-book-array.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

export class HyperliquidSpotOrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid Spot order book history
   *
   * @remarks
   * Get historical Hyperliquid Spot L2 order book snapshots for a pair. The route is scoped to Spot
   * pair symbols such as `HYPE-USDC`; do not use core perp symbols or HIP identifiers. Explicit
   * endpoint cost is 5 credits per request.
   *
   * @returns Spot order book snapshots
   *
   * @throws {@link HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidSpotOrderbookHistory(
    request: HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBookArray, HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/orderbook/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseOrderBookArraySchema },
        errorFactory: HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError,
      },
      options,
    );
  }
}

export namespace HyperliquidSpotOrderBook {
  export type GetHyperliquidSpotOrderbookHistoryRequest = {
    /** Hyperliquid Spot pair symbol, for example HYPE-USDC. */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults depend on the route family. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Number of price levels per side. */
    depth?: number;
  };

  export const getHyperliquidSpotOrderbookHistoryRequestSchema: Schema<GetHyperliquidSpotOrderbookHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidSpotOrderbookHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        depth: s.optional(s.int()),
      }),
    );

  export class GetHyperliquidSpotOrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidSpotOrderbookHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
