import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseLiquidationLevelsHistorySchema,
  type ApiResponseLiquidationLevelsHistory,
} from "../models/api-response-liquidation-levels-history.js";
import {
  apiResponseLiquidationLevelsSchema,
  type ApiResponseLiquidationLevels,
} from "../models/api-response-liquidation-levels.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  side0XarchiveHip3LiquidationsApiSchema,
  type Side0XarchiveHip3LiquidationsApi,
} from "../models/side0-xarchive-hip3-liquidations-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

export class Hip3Liquidations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 liquidation levels
   *
   * @remarks
   * Projected forced-liquidation levels computed from clearinghouse positions and margin state,
   * aggregated into price buckets around the snapshot mark price. Snapshots are computed roughly
   * every 5 minutes; the response's snapshot_ts identifies the snapshot served. Historical
   * snapshots are retained from 2026-07-27: use the at parameter for a point-in-time read, or the
   * /history variant to enumerate snapshots with cursor pagination. Available on every plan; the
   * endpoint carries a premium per-request credit cost. Note: before 2026-07-27 this path served a
   * pending trigger-order map; that data now lives at /orders/{symbol}/trigger-levels. For HIP-3,
   * cross-margined exposure is reported in flagged_notional and excluded from buckets.
   *
   * @returns Get HIP-3 liquidation levels
   *
   * @throws {@link Hip3Liquidations.GetHip3LiquidationLevelsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3LiquidationLevels(
    request: Hip3Liquidations.GetHip3LiquidationLevelsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLiquidationLevels, Hip3Liquidations.GetHip3LiquidationLevelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/liquidations/{symbol}/levels"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "range_pct", value: request.rangePct, schema: s.defaulted(s.float64(), 10) },
          { name: "buckets", value: request.buckets, schema: s.defaulted(s.int(), 50) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side0XarchiveHip3LiquidationsApiSchema)),
          },
          { name: "at", value: request.at, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        success: { kind: "json", schema: apiResponseLiquidationLevelsSchema },
        errorFactory: Hip3Liquidations.GetHip3LiquidationLevelsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 liquidation levels history
   *
   * @remarks
   * Historical liquidation-levels snapshots (about every 5 minutes, retained from 2026-07-27),
   * ascending by `snapshot_ts`. Cursor pagination: pass `start`/`end`/`limit` and follow
   * `meta.next_cursor` as the `cursor` parameter. `summary=true` omits only `levels` while
   * retaining `snapshot_ts`, `block_number`, `mid_price`, `total_long`, `total_short`, and
   * `flagged_notional`.
   *
   * @returns Get HIP-3 liquidation levels history
   *
   * @throws {@link Hip3Liquidations.GetHip3LiquidationLevelsHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3LiquidationLevelsHistory(
    request: Hip3Liquidations.GetHip3LiquidationLevelsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLiquidationLevelsHistory, Hip3Liquidations.GetHip3LiquidationLevelsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/liquidations/{symbol}/levels/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 24) },
          { name: "summary", value: request.summary, schema: s.defaulted(s.boolean(), false) },
          { name: "range_pct", value: request.rangePct, schema: s.defaulted(s.float64(), 10) },
          { name: "buckets", value: request.buckets, schema: s.defaulted(s.int(), 50) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side0XarchiveHip3LiquidationsApiSchema)),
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
        success: { kind: "json", schema: apiResponseLiquidationLevelsHistorySchema },
        errorFactory: Hip3Liquidations.GetHip3LiquidationLevelsHistoryError,
      },
      options,
    );
  }
}

export namespace Hip3Liquidations {
  export type GetHip3LiquidationLevelsRequest = {
    /** Trading pair symbol. */
    symbol: string;
    /**
     * Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.
     *
     * @default 10
     */
    rangePct?: number;
    /** Number of price buckets. Clamped between 10 and 200. Default 50. @default 50 */
    buckets?: number;
    /**
     * Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or
     * ask) side; the other side is zeroed.
     */
    side?: Side0XarchiveHip3LiquidationsApi;
    /**
     * Point-in-time read. Serves the newest snapshot at or before this instant. Omit for the latest
     * snapshot. History begins 2026-07-27; earlier instants return 404. Accepts Unix milliseconds
     * or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    at?: TimeInput;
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

  export const getHip3LiquidationLevelsRequestSchema: Schema<GetHip3LiquidationLevelsRequest> = s.lazySchema(
    () =>
      s.object<GetHip3LiquidationLevelsRequest>({
        symbol: s.string(),
        rangePct: s.defaulted(s.float64().check(s.gte(1), s.lte(50)), 10),
        buckets: s.defaulted(s.int().check(s.gte(10), s.lte(200)), 50),
        side: s.optional(s.lazy(() => side0XarchiveHip3LiquidationsApiSchema)),
        at: s.optional(s.lazy(() => timeInputSchema)),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetHip3LiquidationLevelsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3LiquidationLevelsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3LiquidationLevelsHistoryRequest = {
    /** Trading pair symbol. */
    symbol: string;
    /**
     * Range start, inclusive. Default: 24 hours before end. Accepts Unix milliseconds or an RFC
     * 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * Range end, inclusive. Default: now. Accepts Unix milliseconds or an RFC 3339 UTC string such
     * as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. The page continues strictly after it.
     */
    cursor?: string;
    /**
     * Snapshots per page. Default 24, maximum 100. When a page is full, meta.next_cursor carries
     * the cursor for the next page.
     *
     * @default 24
     */
    limit?: number;
    /**
     * When true, omits only `levels` while retaining `snapshot_ts`, `block_number`, `mid_price`,
     * `total_long`, `total_short`, and `flagged_notional`. Cheap way to discover which snapshots
     * exist before fetching full histograms.
     *
     * @default false
     */
    summary?: boolean;
    /**
     * Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.
     *
     * @default 10
     */
    rangePct?: number;
    /** Number of price buckets. Clamped between 10 and 200. Default 50. @default 50 */
    buckets?: number;
    /**
     * Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or
     * ask) side; the other side is zeroed.
     */
    side?: Side0XarchiveHip3LiquidationsApi;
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

  export const getHip3LiquidationLevelsHistoryRequestSchema: Schema<GetHip3LiquidationLevelsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHip3LiquidationLevelsHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 24),
        summary: s.defaulted(s.boolean(), false),
        rangePct: s.defaulted(s.float64().check(s.gte(1), s.lte(50)), 10),
        buckets: s.defaulted(s.int().check(s.gte(10), s.lte(200)), 50),
        side: s.optional(s.lazy(() => side0XarchiveHip3LiquidationsApiSchema)),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHip3LiquidationLevelsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3LiquidationLevelsHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
