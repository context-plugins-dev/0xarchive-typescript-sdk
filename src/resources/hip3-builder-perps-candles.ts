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
 * HIP-3 Builder Perps OHLCV candle data. Intervals: 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w. Coverage is
 * symbol-specific; verify the selected market before choosing a time range.
 */
export class Hip3BuilderPerpsCandles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 OHLCV candles
   *
   * @remarks
   * Get historical OHLCV candle data aggregated from HIP-3 trades. Coverage is symbol-specific;
   * verify the selected market before choosing a time range.
   *
   * **Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor` for efficient pagination.
   *
   * @returns List of OHLCV candles with cursor for next page
   *
   * @throws {@link Hip3BuilderPerpsCandles.GetHip3CandlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Candles(
    request: Hip3BuilderPerpsCandles.GetHip3CandlesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCandleArray, Hip3BuilderPerpsCandles.GetHip3CandlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/candles/{symbol}"),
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
        errorFactory: Hip3BuilderPerpsCandles.GetHip3CandlesError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsCandles {
  export type GetHip3CandlesRequest = {
    /** Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Candle interval (default: 1h) @default Interval0XArchiveHip3BuilderPerpsCandlesApi._1H */
    interval?: Interval0XArchiveHip3BuilderPerpsCandlesApi;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 10000) @default 100 */
    limit?: number;
  };

  export const getHip3CandlesRequestSchema: Schema<GetHip3CandlesRequest> = s.lazySchema(() =>
    s.object<GetHip3CandlesRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      interval: s.defaulted(
        interval0XArchiveHip3BuilderPerpsCandlesApiSchema,
        Interval0XArchiveHip3BuilderPerpsCandlesApi._1H,
      ),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 100),
    }),
  );

  export class GetHip3CandlesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3CandlesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
