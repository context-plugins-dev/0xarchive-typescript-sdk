import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseTriggerLevelsHistorySchema,
  type ApiResponseTriggerLevelsHistory,
} from "../models/api-response-trigger-levels-history.js";
import {
  apiResponseTriggerLevelsSchema,
  type ApiResponseTriggerLevels,
} from "../models/api-response-trigger-levels.js";
import { errorSchema, type Error } from "../models/error.js";
import { granularitySchema, type Granularity } from "../models/granularity.js";
import { orderTypeSchema, type OrderType } from "../models/order-type.js";
import {
  side0XArchiveHip3LiquidationsApiSchema,
  type Side0XArchiveHip3LiquidationsApi,
} from "../models/side0-xarchive-hip3-liquidations-api.js";
import {
  status0XArchiveHip3BuilderPerpsOrdersApiSchema,
  type Status0XArchiveHip3BuilderPerpsOrdersApi,
} from "../models/status0-xarchive-hip3-builder-perps-orders-api.js";
import {
  v1HyperliquidOrdersFlowResponseSchema,
  type V1HyperliquidOrdersFlowResponse,
} from "../models/v1-hyperliquid-orders-flow-response.js";
import {
  v1HyperliquidOrdersHistoryResponseSchema,
  type V1HyperliquidOrdersHistoryResponse,
} from "../models/v1-hyperliquid-orders-history-response.js";
import {
  v1HyperliquidOrdersTpslResponseSchema,
  type V1HyperliquidOrdersTpslResponse,
} from "../models/v1-hyperliquid-orders-tpsl-response.js";
import type { Servers } from "../servers.js";

/**
 * Order lifecycle events for Hyperliquid perpetuals: placements, cancellations, fills, and TP/SL
 * triggers.
 */
export class HyperliquidOrders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid order flow
   *
   * @remarks
   * Get per-minute order flow aggregation for a symbol. Shows order placement and cancellation
   * rates over time.
   *
   * @returns Order flow aggregation data
   *
   * @throws {@link HyperliquidOrders.GetHyperliquidOrderFlowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidOrderFlow(
    request: HyperliquidOrders.GetHyperliquidOrderFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidOrdersFlowResponse, HyperliquidOrders.GetHyperliquidOrderFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orders/{symbol}/flow"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          {
            name: "granularity",
            value: request.granularity,
            schema: s.optional(s.lazy(() => granularitySchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1HyperliquidOrdersFlowResponseSchema },
        errorFactory: HyperliquidOrders.GetHyperliquidOrderFlowError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid order history
   *
   * @remarks
   * Get order lifecycle events for a symbol. Includes order placements, modifications, fills,
   * cancellations, and triggers.
   *
   * @returns Order lifecycle events
   *
   * @throws {@link HyperliquidOrders.GetHyperliquidOrderHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidOrderHistory(
    request: HyperliquidOrders.GetHyperliquidOrderHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidOrdersHistoryResponse, HyperliquidOrders.GetHyperliquidOrderHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orders/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => status0XArchiveHip3BuilderPerpsOrdersApiSchema)),
          },
          { name: "order_type", value: request.orderType, schema: s.optional(s.lazy(() => orderTypeSchema)) },
          { name: "triggered", value: request.triggered, schema: s.optional(s.boolean()) },
          { name: "user", value: request.user, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1HyperliquidOrdersHistoryResponseSchema },
        errorFactory: HyperliquidOrders.GetHyperliquidOrderHistoryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid TP/SL orders
   *
   * @remarks
   * Get take-profit and stop-loss order events for a symbol. Shows TP/SL placements, triggers, and
   * cancellations.
   *
   * @returns TP/SL order events
   *
   * @throws {@link HyperliquidOrders.GetHyperliquidTpslError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidTpsl(
    request: HyperliquidOrders.GetHyperliquidTpslRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidOrdersTpslResponse, HyperliquidOrders.GetHyperliquidTpslError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orders/{symbol}/tpsl"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "user", value: request.user, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1HyperliquidOrdersTpslResponseSchema },
        errorFactory: HyperliquidOrders.GetHyperliquidTpslError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid trigger levels
   *
   * @remarks
   * Currently pending stop-loss and take-profit trigger orders grouped into price buckets near the
   * current mid/mark price. These are voluntary trigger orders, not projected forced liquidations;
   * for forced-liquidation levels use /liquidations/{symbol}/levels. Current-state map with an
   * as_of freshness timestamp. Historical snapshots (15-minute cadence, retained from 2026-07-27)
   * are at the /history variant.
   *
   * @returns Get Hyperliquid trigger levels
   *
   * @throws {@link HyperliquidOrders.GetHyperliquidTriggerLevelsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidTriggerLevels(
    request: HyperliquidOrders.GetHyperliquidTriggerLevelsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTriggerLevels, HyperliquidOrders.GetHyperliquidTriggerLevelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orders/{symbol}/trigger-levels"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "range_pct", value: request.rangePct, schema: s.defaulted(s.float64(), 10) },
          { name: "buckets", value: request.buckets, schema: s.defaulted(s.int(), 50) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side0XArchiveHip3LiquidationsApiSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseTriggerLevelsSchema },
        errorFactory: HyperliquidOrders.GetHyperliquidTriggerLevelsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid trigger levels history
   *
   * @remarks
   * Historical trigger-levels snapshots (15-minute cadence, retained from 2026-07-27), ascending by
   * snapshot_ts. Cursor pagination: pass start/end/limit and follow meta.next_cursor as the cursor
   * parameter. summary=true lists snapshots cheaply without histograms.
   *
   * @returns Get Hyperliquid trigger levels history
   *
   * @throws {@link HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidTriggerLevelsHistory(
    request: HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTriggerLevelsHistory, HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/orders/{symbol}/trigger-levels/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 24) },
          { name: "summary", value: request.summary, schema: s.defaulted(s.boolean(), false) },
          { name: "range_pct", value: request.rangePct, schema: s.defaulted(s.float64(), 10) },
          { name: "buckets", value: request.buckets, schema: s.defaulted(s.int(), 50) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side0XArchiveHip3LiquidationsApiSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseTriggerLevelsHistorySchema },
        errorFactory: HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError,
      },
      options,
    );
  }
}

export namespace HyperliquidOrders {
  export type GetHyperliquidOrderFlowRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp, Unix milliseconds (e.g. 1767225600000) */
    start?: number;
    /** End timestamp, Unix milliseconds (e.g. 1767225600000) */
    end?: number;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 1000, max: 10000) @default 1000 */
    limit?: number;
    /** Aggregation granularity */
    granularity?: Granularity;
  };

  export const getHyperliquidOrderFlowRequestSchema: Schema<GetHyperliquidOrderFlowRequest> = s.lazySchema(
    () =>
      s.object<GetHyperliquidOrderFlowRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
        granularity: s.optional(s.lazy(() => granularitySchema)),
      }),
  );

  export class GetHyperliquidOrderFlowError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidOrderFlowError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidOrderHistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp, Unix milliseconds (e.g. 1767225600000) */
    start?: number;
    /** End timestamp, Unix milliseconds (e.g. 1767225600000) */
    end?: number;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 1000, max: 10000) @default 1000 */
    limit?: number;
    /** Filter by order status */
    status?: Status0XArchiveHip3BuilderPerpsOrdersApi;
    /** Filter by order type */
    orderType?: OrderType;
    /** Filter by whether order was triggered */
    triggered?: boolean;
    /** Filter by user wallet address */
    user?: string;
  };

  export const getHyperliquidOrderHistoryRequestSchema: Schema<GetHyperliquidOrderHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidOrderHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
        status: s.optional(s.lazy(() => status0XArchiveHip3BuilderPerpsOrdersApiSchema)),
        orderType: s.optional(s.lazy(() => orderTypeSchema)),
        triggered: s.optional(s.boolean()),
        user: s.optional(s.string()),
      }),
    );

  export class GetHyperliquidOrderHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidOrderHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidTpslRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /** Start timestamp, Unix milliseconds (e.g. 1767225600000) */
    start?: number;
    /** End timestamp, Unix milliseconds (e.g. 1767225600000) */
    end?: number;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 1000, max: 10000) @default 1000 */
    limit?: number;
    /** Filter by user wallet address */
    user?: string;
  };

  export const getHyperliquidTpslRequestSchema: Schema<GetHyperliquidTpslRequest> = s.lazySchema(() =>
    s.object<GetHyperliquidTpslRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      user: s.optional(s.string()),
    }),
  );

  export class GetHyperliquidTpslError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidTpslError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidTriggerLevelsRequest = {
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
    side?: Side0XArchiveHip3LiquidationsApi;
  };

  export const getHyperliquidTriggerLevelsRequestSchema: Schema<GetHyperliquidTriggerLevelsRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidTriggerLevelsRequest>({
        symbol: s.string(),
        rangePct: s.defaulted(s.float64().check(s.gte(1), s.lte(50)), 10),
        buckets: s.defaulted(s.int().check(s.gte(10), s.lte(200)), 50),
        side: s.optional(s.lazy(() => side0XArchiveHip3LiquidationsApiSchema)),
      }),
    );

  export class GetHyperliquidTriggerLevelsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidTriggerLevelsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHyperliquidTriggerLevelsHistoryRequest = {
    /** Trading pair symbol. */
    symbol: string;
    /** Range start, epoch milliseconds inclusive. Default: 24 hours before end. */
    start?: number;
    /** Range end, epoch milliseconds inclusive. Default: now. */
    end?: number;
    /**
     * Cursor from meta.next_cursor of the previous page (a snapshot_ts in epoch milliseconds,
     * exclusive). The page continues strictly after it.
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
     * When true, items contain snapshot_ts, mid price and totals only (no levels array). Cheap way
     * to discover which snapshots exist before fetching full histograms.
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
    side?: Side0XArchiveHip3LiquidationsApi;
  };

  export const getHyperliquidTriggerLevelsHistoryRequestSchema: Schema<GetHyperliquidTriggerLevelsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidTriggerLevelsHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 24),
        summary: s.defaulted(s.boolean(), false),
        rangePct: s.defaulted(s.float64().check(s.gte(1), s.lte(50)), 10),
        buckets: s.defaulted(s.int().check(s.gte(10), s.lte(200)), 50),
        side: s.optional(s.lazy(() => side0XArchiveHip3LiquidationsApiSchema)),
      }),
    );

  export class GetHyperliquidTriggerLevelsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidTriggerLevelsHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
