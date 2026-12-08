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
import { apiResponseOrderBookSchema, type ApiResponseOrderBook } from "../models/api-response-order-book.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi,
  granularity0XarchiveLighterOnRobinhoodChainOrderBookApiSchema,
} from "../models/granularity0-xarchive-lighter-on-robinhood-chain-order-book-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain L2 order book snapshots and history from August 22, 2026 18:43 UTC. L3
 * order-level data is not captured on this deployment.
 */
export class LighterOnRobinhoodChainOrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter on Robinhood Chain order book
   *
   * @remarks
   * Get the latest Lighter on Robinhood Chain L2 order book, or the book at a specific timestamp.
   * Returns price, size, and order count at each level. Served from August 22, 2026 18:43 UTC. The
   * book's `timestamp` is the time of its last recorded change at or before the requested instant,
   * or of the checkpoint when nothing changed after it (for the latest book, the newest of these),
   * not the instant requested.
   *
   * @returns Order book snapshot
   *
   * @throws {@link LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterOrderbook(
    request: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseOrderBook, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/orderbook/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: apiResponseOrderBookSchema },
        errorFactory: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain order book history
   *
   * @remarks
   * Get historical Lighter on Robinhood Chain L2 order book snapshots within a time range with
   * configurable resolution. History starts August 22, 2026 18:43 UTC at every granularity. Use the
   * `granularity` parameter to control data resolution. At `30s`, `10s` and `1s` granularity, a
   * window that ends after the book's newest recorded change or checkpoint stops there instead of
   * repeating the last book up to `end`.
   *
   * **Tick-Level Data:** When `granularity=tick`, the response format changes. Instead of returning
   * snapshots in the `data` array, it returns:
   * - `checkpoint`: Full orderbook state at the start of the time range
   * - `deltas`: Array of incremental changes to apply to the checkpoint
   *
   * This is the most efficient format for reconstructing high-frequency orderbook states. Use the
   * SDK's `OrderBookReconstructor` class for client-side reconstruction.
   *
   * @returns List of order book snapshots
   *
   * @throws {@link LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterOrderbookHistory(
    request: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseOrderBookArray,
    LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/orderbook/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "cursor_seq", value: request.cursorSeq, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
          {
            name: "granularity",
            value: request.granularity,
            schema: s.defaulted(
              granularity0XarchiveLighterOnRobinhoodChainOrderBookApiSchema,
              Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi.Checkpoint,
            ),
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
        success: { kind: "json", schema: apiResponseOrderBookArraySchema },
        errorFactory: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainOrderBook {
  export type GetRhLighterOrderbookRequest = {
    /**
     * Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC);
     * spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET
     * /v1/rh-lighter/instruments.
     */
    symbol: string;
    /**
     * Instant to read. If not provided, returns latest snapshot. Accepts Unix milliseconds or an
     * RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    timestamp?: TimeInput;
    /** Requested price levels per side. The Lighter native L2 route includes all served levels. */
    depth?: number;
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

  export class GetRhLighterOrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterOrderbookError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterOrderbookHistoryRequest = {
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
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /**
     * `granularity=tick` only: the `data.next_cursor_seq` of the previous page, sent with `cursor`.
     * Many deltas share a millisecond, so tick paging needs both. Ignored at other granularities.
     */
    cursorSeq?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Requested price levels per side. The Lighter native L2 route includes all served levels. */
    depth?: number;
    /**
     * Data resolution: checkpoint (1min, default), 30s, 10s, 1s, tick. History starts August 22,
     * 2026 18:43 UTC at every granularity. Billed per row returned (about 1 credit per 1,000 rows,
     * minimum 1 credit per request). Higher resolutions return more rows. **Note:** When
     * granularity=tick, the response format changes to return `checkpoint` and `deltas` instead of
     * a `data` array. `60s` and `1m` are accepted for `checkpoint`, and `delta` and `deltas` for
     * `tick`. An unrecognised value is currently served as `checkpoint`.
     *
     * @default Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi.Checkpoint
     */
    granularity?: Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi;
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

  export const getRhLighterOrderbookHistoryRequestSchema: Schema<GetRhLighterOrderbookHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterOrderbookHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        cursorSeq: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        depth: s.optional(s.int()),
        granularity: s.defaulted(
          granularity0XarchiveLighterOnRobinhoodChainOrderBookApiSchema,
          Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi.Checkpoint,
        ),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterOrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterOrderbookHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
