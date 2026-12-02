import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseLighterTradeArraySchema,
  type ApiResponseLighterTradeArray,
} from "../models/api-response-lighter-trade-array.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  side10XArchiveLighterOnRobinhoodChainTradesApiSchema,
  type Side10XArchiveLighterOnRobinhoodChainTradesApi,
} from "../models/side10-xarchive-lighter-on-robinhood-chain-trades-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain trade history from the venue launch on June 26, 2026 20:10:26 UTC.
 * History is canonical up to `meta.finalized_through`, about a day behind; `/recent` serves the
 * preliminary tier.
 */
export class LighterOnRobinhoodChainTrades {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get recent Lighter on Robinhood Chain trades
   *
   * @remarks
   * Get the most recent Lighter on Robinhood Chain trades, ordered by timestamp descending.
   * Includes preliminary real-time rows (`source: "ws"`) past `meta.finalized_through`;
   * `meta.preliminary_row_count` reports how many rows in the page are not final yet.
   *
   * @returns List of recent trades
   *
   * @throws {@link LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterRecentTrades(
    request: LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/trades/{symbol}/recent"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side10XArchiveLighterOnRobinhoodChainTradesApiSchema)),
          },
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
        success: { kind: "json", schema: apiResponseLighterTradeArraySchema },
        errorFactory: LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain trades
   *
   * @remarks
   * Get canonical Lighter on Robinhood Chain trades (two fill rows per trade, one per account)
   * within a time range. Served from the venue launch on June 26, 2026 20:10:26 UTC. History is
   * canonical only: `end` is clamped to `meta.finalized_through`, about a day behind real time, and
   * `meta.requested_end` plus `meta.clamped_to` report a clamp. Use `/recent` for the preliminary
   * tier.
   *
   * **Pagination:** Use the `cursor` parameter with the value from the previous response's
   * `next_cursor` for efficient pagination.
   *
   * @returns List of trades with cursor for next page
   *
   * @throws {@link LighterOnRobinhoodChainTrades.GetRhLighterTradesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterTrades(
    request: LighterOnRobinhoodChainTrades.GetRhLighterTradesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/trades/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side10XArchiveLighterOnRobinhoodChainTradesApiSchema)),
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
        success: { kind: "json", schema: apiResponseLighterTradeArraySchema },
        errorFactory: LighterOnRobinhoodChainTrades.GetRhLighterTradesError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainTrades {
  export type GetRhLighterRecentTradesRequest = {
    /**
     * Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC);
     * spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET
     * /v1/rh-lighter/instruments.
     */
    symbol: string;
    /** Maximum number of trades (default: 100, max: 50000). @default 100 */
    limit?: number;
    /**
     * Keep one side of the tape: `buy` or `sell` (case-insensitive). Omit it for both. The filter
     * runs before paging, so a full page still holds `limit` matching trades and the cursor pages
     * the filtered tape. Any other value answers 400 `invalid_parameter` with `param` and
     * `valid_values`.
     */
    side?: Side10XArchiveLighterOnRobinhoodChainTradesApi;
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

  export const getRhLighterRecentTradesRequestSchema: Schema<GetRhLighterRecentTradesRequest> = s.lazySchema(
    () =>
      s.object<GetRhLighterRecentTradesRequest>({
        symbol: s.string(),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 100),
        side: s.optional(s.lazy(() => side10XArchiveLighterOnRobinhoodChainTradesApiSchema)),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetRhLighterRecentTradesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterRecentTradesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRhLighterTradesRequest = {
    /**
     * Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC);
     * spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET
     * /v1/rh-lighter/instruments.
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
    /**
     * Keep one side of the tape: `buy` or `sell` (case-insensitive). Omit it for both. The filter
     * runs before paging, so a full page still holds `limit` matching trades and the cursor pages
     * the filtered tape. Any other value answers 400 `invalid_parameter` with `param` and
     * `valid_values`.
     */
    side?: Side10XArchiveLighterOnRobinhoodChainTradesApi;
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

  export const getRhLighterTradesRequestSchema: Schema<GetRhLighterTradesRequest> = s.lazySchema(() =>
    s.object<GetRhLighterTradesRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      side: s.optional(s.lazy(() => side10XArchiveLighterOnRobinhoodChainTradesApiSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetRhLighterTradesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterTradesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
