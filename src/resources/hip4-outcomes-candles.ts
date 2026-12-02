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
 * OHLCV candles for HIP-4 outcome sides. Prices are implied probabilities (0..1); quote_volume in
 * USDH.
 */
export class Hip4OutcomesCandles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 OHLCV candles
   *
   * @remarks
   * Historical OHLCV candle data for a HIP-4 outcome side, aggregated from archived HIP-4 trade
   * data. Coverage begins 2026-05-02 (HIP-4 mainnet launch).
   *
   * **Note on HIP-4 prices:** HIP-4 prices are implied probabilities (0..1), not USD.
   * `quote_volume` is denominated in USDH (the collateral). The OHLCV shape is identical to perp
   * candles so SDKs work unchanged.
   *
   * **Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor`.
   *
   * @returns List of OHLCV candles with cursor for next page
   *
   * @throws {@link Hip4OutcomesCandles.GetHip4CandlesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Candles(
    request: Hip4OutcomesCandles.GetHip4CandlesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCandleArray, Hip4OutcomesCandles.GetHip4CandlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/candles/{symbol}"),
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
        errorFactory: Hip4OutcomesCandles.GetHip4CandlesError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesCandles {
  export type GetHip4CandlesRequest = {
    /**
     * HIP-4 coin id (numeric `0`, `1`, `10`, `11`, ...) where id = `10*outcome_id + side`. The
     * `#`-prefixed form (`#0`, `#10`) is also accepted.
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

  export const getHip4CandlesRequestSchema: Schema<GetHip4CandlesRequest> = s.lazySchema(() =>
    s.object<GetHip4CandlesRequest>({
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

  export class GetHip4CandlesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4CandlesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
