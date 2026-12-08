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
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { sideBuySchema, type SideBuy } from "../models/side-buy.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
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
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "side", value: request.side, schema: s.optional(s.lazy(() => sideBuySchema)) },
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
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "side", value: request.side, schema: s.optional(s.lazy(() => sideBuySchema)) },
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
    /** Maximum number of trades (default: 100, max: 50000). @default 100 */
    limit?: number;
    /**
     * Keep one side of the tape: `buy` or `sell` (case-insensitive). Omit it for both. The filter
     * runs before paging, so a full page still holds `limit` matching trades and the cursor pages
     * the filtered tape. Any other value answers 400 `invalid_parameter` with `param` and
     * `valid_values`.
     */
    side?: SideBuy;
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

  export const getHip3RecentTradesRequestSchema: Schema<GetHip3RecentTradesRequest> = s.lazySchema(() =>
    s.object<GetHip3RecentTradesRequest>({
      symbol: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 100),
      side: s.optional(s.lazy(() => sideBuySchema)),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3RecentTradesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3RecentTradesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3TradesRequest = {
    /** Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. */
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
    /**
     * Keep one side of the tape: `buy` or `sell` (case-insensitive). Omit it for both. The filter
     * runs before paging, so a full page still holds `limit` matching trades and the cursor pages
     * the filtered tape. Any other value answers 400 `invalid_parameter` with `param` and
     * `valid_values`.
     */
    side?: SideBuy;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of trades (default: 100, max: 50000). @default 100 */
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

  export const getHip3TradesRequestSchema: Schema<GetHip3TradesRequest> = s.lazySchema(() =>
    s.object<GetHip3TradesRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      side: s.optional(s.lazy(() => sideBuySchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3TradesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3TradesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
