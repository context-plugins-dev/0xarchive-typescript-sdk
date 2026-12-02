import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseCandleArraySchema,
  type ApiResponseCandleArray,
} from "../models/api-response-candle-array.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  Interval0XArchiveHip3BuilderPerpsCandlesApi,
  interval0XArchiveHip3BuilderPerpsCandlesApiSchema,
} from "../models/interval0-xarchive-hip3-builder-perps-candles-api.js";
import type { Servers } from "../servers.js";

/**
 * OHLCV candles for spot pairs (1m base, rolled up on demand).
 */
export class HyperliquidSpotCandles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get spot OHLCV candles
   *
   * @remarks
   * Historical OHLCV candle data for a Hyperliquid spot pair, aggregated from archived spot trade
   * data. Coverage matches archived spot trade history, beginning 2025-03-22.
   *
   * **Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor`.
   *
   * @returns List of OHLCV candles with cursor for next page
   *
   * @throws {@link HyperliquidSpotCandles.GetSpotCandlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSpotCandles(
    request: HyperliquidSpotCandles.GetSpotCandlesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCandleArray, HyperliquidSpotCandles.GetSpotCandlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/spot/candles/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(
              interval0XArchiveHip3BuilderPerpsCandlesApiSchema,
              Interval0XArchiveHip3BuilderPerpsCandlesApi._1H,
            ),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCandleArraySchema },
        errorFactory: HyperliquidSpotCandles.GetSpotCandlesError,
      },
      options,
    );
  }
}

export namespace HyperliquidSpotCandles {
  export type GetSpotCandlesRequest = {
    /**
     * Spot pair symbol. Accepts dashed canonical (`PURR-USDC`, `HYPE-USDC`), the wire-format coin
     * (`@107`), or a bare base-token name (`HFUN`).
     */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Candle interval (default: 1h) @default Interval0XArchiveHip3BuilderPerpsCandlesApi._1H */
    interval?: Interval0XArchiveHip3BuilderPerpsCandlesApi;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getSpotCandlesRequestSchema: Schema<GetSpotCandlesRequest> = s.lazySchema(() =>
    s.object<GetSpotCandlesRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      interval: s.defaulted(
        interval0XArchiveHip3BuilderPerpsCandlesApiSchema,
        Interval0XArchiveHip3BuilderPerpsCandlesApi._1H,
      ),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetSpotCandlesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSpotCandlesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
