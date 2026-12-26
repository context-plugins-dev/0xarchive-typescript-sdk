import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseUsdcFlowEventArraySchema,
  type ApiResponseUsdcFlowEventArray,
} from "../models/api-response-usdc-flow-event-array.js";
import {
  apiResponseUsdcFlowVolumeArraySchema,
  type ApiResponseUsdcFlowVolumeArray,
} from "../models/api-response-usdc-flow-volume-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { Interval, intervalSchema } from "../models/interval.js";
import { kindGetUsdcFlowsSchema, type KindGetUsdcFlows } from "../models/kind-get-usdc-flows.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * USDC entering and leaving HyperCore: Arbitrum bridge deposits and withdrawals, and transfers to
 * and from HyperEVM, as events and as totals per interval. Build, Pro, Scale and Enterprise plans.
 */
export class HyperliquidUsdcFlows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid USDC flow volume
   *
   * @remarks
   * Get USDC flow totals per bucket: the count and USD amount of each kind of flow, and `net_usd`
   * (deposits and HyperEVM inflows less withdrawals and HyperEVM outflows). Buckets with no flows
   * are returned with zeros. Totals count every flow, so this route does not take the events
   * route's `min_usd` or `kind` and answers 400 `invalid_parameter` if they are sent. Included with
   * the Build, Pro, Scale and Enterprise plans. A key on another plan receives 403 `forbidden`
   * naming the dataset, the plans that include it and where to upgrade, and is not charged.
   *
   * **Buckets:** open on UTC epoch boundaries (`1d` is the UTC day). A page holds the buckets whose
   * open is in `[start, end]`, oldest first, never past the bucket holding now, which is still
   * filling, and never before the bucket of the first flow (2025-09-27 09:33 UTC). A page that
   * starts with that partial first bucket says so in `meta.coverage_from` and `meta.notice`. Totals
   * of the last 3 hours can still change as gaps in the live record are repaired.
   *
   * **Pagination:** pass `meta.next_cursor` back with the same `start`, `end` and `interval` until
   * `meta.has_more` is `false`.
   *
   * **Credits:** 1 credit per 1,000 buckets returned, at least 1 per request.
   *
   * @returns USDC flow totals per bucket
   *
   * @throws {@link HyperliquidUsdcFlows.GetUsdcFlowVolumeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsdcFlowVolume(
    request: HyperliquidUsdcFlows.GetUsdcFlowVolumeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseUsdcFlowVolumeArray, HyperliquidUsdcFlows.GetUsdcFlowVolumeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/usdc-flows/volume"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "interval", value: request.interval, schema: s.defaulted(intervalSchema, Interval._1H) },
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
        success: { kind: "json", schema: apiResponseUsdcFlowVolumeArraySchema },
        errorFactory: HyperliquidUsdcFlows.GetUsdcFlowVolumeError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid USDC flow events
   *
   * @remarks
   * Get every USDC flow into and out of HyperCore, oldest first in execution order: Arbitrum bridge
   * deposits (`deposit`) and withdrawals (`withdraw`), and transfers from and to HyperEVM
   * (`evm_in`, `evm_out`), which is also how CCTP moves USDC in and out. Each event names the
   * HyperCore account in `user`. Included with the Build, Pro, Scale and Enterprise plans. A key on
   * another plan receives 403 `forbidden` naming the dataset, the plans that include it and where
   * to upgrade, and is not charged.
   *
   * **Coverage:** from the first recorded flow, 2025-09-27 09:33 UTC. A window that ends before it
   * returns an empty page with `meta.coverage_from` and `meta.notice`; a window that straddles it
   * is served from it.
   *
   * **Pagination:** pages follow execution order, so a page boundary inside a bridge batch neither
   * repeats nor skips an event. A page reads at most 31 days of history, so with a selective
   * `min_usd` a page can hold fewer than `limit` events, or none, and still carry
   * `meta.next_cursor`. Pass the cursor back with the same filters until `meta.has_more` is
   * `false`; never stop on a short or empty page.
   *
   * **Recent events:** an event in the last 3 hours can still be added after you have read past it,
   * when a gap in the live record is repaired. Re-read the last 3 hours and deduplicate on `id`.
   *
   * **Credits:** 1 credit per 1,000 events returned, at least 1 per request.
   *
   * @returns USDC flow events
   *
   * @throws {@link HyperliquidUsdcFlows.GetUsdcFlowsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUsdcFlows(
    request: HyperliquidUsdcFlows.GetUsdcFlowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseUsdcFlowEventArray, HyperliquidUsdcFlows.GetUsdcFlowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/usdc-flows"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "min_usd", value: request.minUsd, schema: s.defaulted(s.float64(), 0) },
          { name: "kind", value: request.kind, schema: s.optional(s.lazy(() => kindGetUsdcFlowsSchema)) },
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
        success: { kind: "json", schema: apiResponseUsdcFlowEventArraySchema },
        errorFactory: HyperliquidUsdcFlows.GetUsdcFlowsError,
      },
      options,
    );
  }
}

export namespace HyperliquidUsdcFlows {
  export type GetUsdcFlowVolumeRequest = {
    /**
     * Start of the window, inclusive. Defaults to 24 hours before `end`, so set it explicitly when
     * paging: the default moves with the clock. Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the window, inclusive. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /** Bucket width (default: 1h), on UTC epoch boundaries. @default Interval._1H */
    interval?: Interval;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. It is the open of the previous page's last bucket.
     */
    cursor?: string;
    /**
     * Buckets per page (default: 100, max: 1,000). A larger value is read as 1,000.
     *
     * @default 100
     */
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

  export const getUsdcFlowVolumeRequestSchema: Schema<GetUsdcFlowVolumeRequest> = s.lazySchema(() =>
    s.object<GetUsdcFlowVolumeRequest>({
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      interval: s.defaulted(intervalSchema, Interval._1H),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetUsdcFlowVolumeError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsdcFlowVolumeError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetUsdcFlowsRequest = {
    /**
     * Start of the window, inclusive. Defaults to 24 hours before `end`, so set it explicitly when
     * paging: the default moves with the clock. Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the window, inclusive. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Events per page (default: 100, max: 1,000). A larger value is read as 1,000. @default 100 */
    limit?: number;
    /** Only events of at least this many USD (default: 0, max: 1000000000000). @default 0 */
    minUsd?: number;
    /** Only events of this kind (default: every kind). */
    kind?: KindGetUsdcFlows;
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

  export const getUsdcFlowsRequestSchema: Schema<GetUsdcFlowsRequest> = s.lazySchema(() =>
    s.object<GetUsdcFlowsRequest>({
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      minUsd: s.defaulted(s.float64().check(s.gte(0), s.lte(1000000000000)), 0),
      kind: s.optional(s.lazy(() => kindGetUsdcFlowsSchema)),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetUsdcFlowsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsdcFlowsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
