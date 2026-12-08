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
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  Interval0XarchiveHip3BuilderPerpsCandlesApi,
  interval0XarchiveHip3BuilderPerpsCandlesApiSchema,
} from "../models/interval0-xarchive-hip3-builder-perps-candles-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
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
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(
              interval0XarchiveHip3BuilderPerpsCandlesApiSchema,
              Interval0XarchiveHip3BuilderPerpsCandlesApi._1H,
            ),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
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
    /**
     * Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /** Candle interval (default: 1h) @default Interval0XarchiveHip3BuilderPerpsCandlesApi._1H */
    interval?: Interval0XarchiveHip3BuilderPerpsCandlesApi;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of candles (default: 100, max: 10000). @default 100 */
    limit?: number;
    /**
     * Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it
     * selects the same shapes. Without the header every response keeps its existing shape. With it:
     *
     * - The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard
     *   `{success, data, meta}` envelope.
     * - Record times that are integer milliseconds by default become RFC 3339 UTC strings with
     *   millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order
     *   `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on
     *   Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels
     *   `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.
     * - Error bodies carry the contract `error_code` names: `invalid_parameter` instead of
     *   `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of
     *   `history_window_exceeded`, and `historical_range_exceeded` instead of
     *   `request_range_exceeded`; a malformed cursor that fails to parse answers 400
     *   `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`,
     *   malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and
     *   order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route
     *   families treat a malformed cursor as no cursor and return the first page; order flow
     *   answers 400 `invalid_query_params`. Malformed trade time inputs answer 400
     *   `invalid_time_range` with the header and 400 `invalid_query_params` without it.
     *
     * The response echoes the selected version in its own `0xArchive-Version` header.
     */
    XArchiveVersion0?: XArchiveVersion0;
  };

  export const getHip4CandlesRequestSchema: Schema<GetHip4CandlesRequest> = s.lazySchema(() =>
    s.object<GetHip4CandlesRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      interval: s.defaulted(
        interval0XarchiveHip3BuilderPerpsCandlesApiSchema,
        Interval0XarchiveHip3BuilderPerpsCandlesApi._1H,
      ),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(10000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip4CandlesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4CandlesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
