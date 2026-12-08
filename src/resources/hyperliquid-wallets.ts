import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseWalletClassifyDataSchema,
  type ApiResponseWalletClassifyData,
} from "../models/api-response-wallet-classify-data.js";
import {
  apiResponseWalletProfileSchema,
  type ApiResponseWalletProfile,
} from "../models/api-response-wallet-profile.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { Order, orderSchema } from "../models/order.js";
import { Sort, sortSchema } from "../models/sort.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Wallet behavioral metrics for Hyperliquid perpetuals: per-wallet profiles and filtered wallet
 * lists.
 */
export class HyperliquidWallets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Classify Hyperliquid wallets
   *
   * @remarks
   * Return precomputed daily behavioral metrics for active Hyperliquid wallets with filtering,
   * sorting, and pagination. Explicit endpoint cost is 10 credits per request, with row-based
   * metering applied to returned wallet count where enabled.
   *
   * @returns Wallet classification results
   *
   * @throws {@link HyperliquidWallets.ClassifyHyperliquidWalletsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  classifyHyperliquidWallets(
    request: HyperliquidWallets.ClassifyHyperliquidWalletsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWalletClassifyData, HyperliquidWallets.ClassifyHyperliquidWalletsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/classify"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "min_orders", value: request.minOrders, schema: s.defaulted(s.int(), 100) },
          { name: "min_volume_usd", value: request.minVolumeUsd, schema: s.defaulted(s.float64(), 0) },
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.TotalOrders) },
          { name: "order", value: request.order, schema: s.defaulted(orderSchema, Order.Desc) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "uses_twap", value: request.usesTwap, schema: s.optional(s.boolean()) },
          { name: "uses_priority_gas", value: request.usesPriorityGas, schema: s.optional(s.boolean()) },
          { name: "min_cancel_rate", value: request.minCancelRate, schema: s.optional(s.float64()) },
          { name: "max_cancel_rate", value: request.maxCancelRate, schema: s.optional(s.float64()) },
          { name: "date", value: request.date, schema: s.optional(s.dateOnly()) },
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
        success: { kind: "json", schema: apiResponseWalletClassifyDataSchema },
        errorFactory: HyperliquidWallets.ClassifyHyperliquidWalletsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet profile
   *
   * @remarks
   * Behavioral metrics for one wallet on Hyperliquid perpetuals over the last `hours`: order mix
   * (cancel, fill, IOC, post-only, TP/SL, and trigger ratios), order sizes, cancel speed, fill
   * volume and maker share, fees, realized PnL, liquidations, and TWAP, client order ID, priority
   * gas, and builder usage. Without `coin`, metrics come from daily aggregates: every UTC day that
   * overlaps the window counts in full, and `unique_coins_traded` and `unique_fill_coins` are the
   * largest single-day counts. With `coin`, the window is exact.
   *
   * @returns Wallet behavioral metrics
   *
   * @throws {@link HyperliquidWallets.GetHyperliquidWalletProfileError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletProfile(
    request: HyperliquidWallets.GetHyperliquidWalletProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWalletProfile, HyperliquidWallets.GetHyperliquidWalletProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/profile"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "coin", value: request.coin, schema: s.optional(s.string()) },
          { name: "hours", value: request.hours, schema: s.defaulted(s.int(), 24) },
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
        success: { kind: "json", schema: apiResponseWalletProfileSchema },
        errorFactory: HyperliquidWallets.GetHyperliquidWalletProfileError,
      },
      options,
    );
  }
}

export namespace HyperliquidWallets {
  export type ClassifyHyperliquidWalletsRequest = {
    /** Minimum order count. Default 100. @default 100 */
    minOrders?: number;
    /** Minimum fill volume in USD. @default 0 */
    minVolumeUsd?: number;
    /** Metric to sort by. @default Sort.TotalOrders */
    sort?: Sort;
    /** Sort order. @default Order.Desc */
    order?: Order;
    /** Maximum wallets to return (default: 100, max: 1000). @default 100 */
    limit?: number;
    /** Pagination offset. Capped at 100000. @default 0 */
    offset?: number;
    /** Filter wallets by TWAP usage. */
    usesTwap?: boolean;
    /** Filter wallets by priority-gas usage. */
    usesPriorityGas?: boolean;
    /** Minimum cancel rate, from 0.0 to 1.0. */
    minCancelRate?: number;
    /** Maximum cancel rate, from 0.0 to 1.0. */
    maxCancelRate?: number;
    /** Daily snapshot date (YYYY-MM-DD). Defaults to yesterday. */
    date?: string;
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

  export const classifyHyperliquidWalletsRequestSchema: Schema<ClassifyHyperliquidWalletsRequest> =
    s.lazySchema(() =>
      s.object<ClassifyHyperliquidWalletsRequest>({
        minOrders: s.defaulted(s.int(), 100),
        minVolumeUsd: s.defaulted(s.float64(), 0),
        sort: s.defaulted(sortSchema, Sort.TotalOrders),
        order: s.defaulted(orderSchema, Order.Desc),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
        offset: s.defaulted(s.int().check(s.lte(100000)), 0),
        usesTwap: s.optional(s.boolean()),
        usesPriorityGas: s.optional(s.boolean()),
        minCancelRate: s.optional(s.float64().check(s.gte(0), s.lte(1))),
        maxCancelRate: s.optional(s.float64().check(s.gte(0), s.lte(1))),
        date: s.optional(s.dateOnly()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class ClassifyHyperliquidWalletsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ClassifyHyperliquidWalletsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletProfileRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
    /**
     * Limit the metrics to one perpetual market (case-insensitive, e.g., BTC). Omit for all
     * markets.
     */
    coin?: string;
    /**
     * Lookback window in hours, from 1 to 168 (7 days). Larger values are capped at 168.
     *
     * @default 24
     */
    hours?: number;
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

  export const getHyperliquidWalletProfileRequestSchema: Schema<GetHyperliquidWalletProfileRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletProfileRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        coin: s.optional(s.string()),
        hours: s.defaulted(s.int().check(s.gte(1), s.lte(168)), 24),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletProfileError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
