import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import { granularitySchema, type Granularity } from "../models/granularity.js";
import { orderTypeSchema, type OrderType } from "../models/order-type.js";
import {
  status0XArchiveHip3BuilderPerpsOrdersApiSchema,
  type Status0XArchiveHip3BuilderPerpsOrdersApi,
} from "../models/status0-xarchive-hip3-builder-perps-orders-api.js";
import {
  v1HyperliquidHip4OrdersFlowResponseSchema,
  type V1HyperliquidHip4OrdersFlowResponse,
} from "../models/v1-hyperliquid-hip4-orders-flow-response.js";
import {
  v1HyperliquidHip4OrdersHistoryResponseSchema,
  type V1HyperliquidHip4OrdersHistoryResponse,
} from "../models/v1-hyperliquid-hip4-orders-history-response.js";
import {
  v1HyperliquidHip4OrdersTpslResponseSchema,
  type V1HyperliquidHip4OrdersTpslResponse,
} from "../models/v1-hyperliquid-hip4-orders-tpsl-response.js";
import type { Servers } from "../servers.js";

/**
 * Order lifecycle events for HIP-4 outcome markets: placements, cancellations, fills, and TP/SL
 * triggers.
 */
export class Hip4OutcomesOrders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 order flow
   *
   * @remarks
   * Get per-minute order flow aggregation for a HIP-4 outcome side. Shows order placement and
   * cancellation rates over time.
   *
   * @returns Order flow aggregation data
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4OrderFlowError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OrderFlow(
    request: Hip4OutcomesOrders.GetHip4OrderFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrdersFlowResponse, Hip4OutcomesOrders.GetHip4OrderFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orders/{symbol}/flow"),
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
        success: { kind: "json", schema: v1HyperliquidHip4OrdersFlowResponseSchema },
        errorFactory: Hip4OutcomesOrders.GetHip4OrderFlowError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 order history
   *
   * @remarks
   * Get order lifecycle events for a HIP-4 outcome side. Includes order placements, modifications,
   * fills, cancellations, and triggers.
   *
   * @returns Order lifecycle events
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4OrderHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OrderHistory(
    request: Hip4OutcomesOrders.GetHip4OrderHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrdersHistoryResponse, Hip4OutcomesOrders.GetHip4OrderHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orders/{symbol}/history"),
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
        success: { kind: "json", schema: v1HyperliquidHip4OrdersHistoryResponseSchema },
        errorFactory: Hip4OutcomesOrders.GetHip4OrderHistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 TP/SL orders
   *
   * @remarks
   * Get take-profit and stop-loss order events for a HIP-4 outcome side. Shows TP/SL placements,
   * triggers, and cancellations.
   *
   * @returns TP/SL order events
   *
   * @throws {@link Hip4OutcomesOrders.GetHip4TpslError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Tpsl(
    request: Hip4OutcomesOrders.GetHip4TpslRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip4OrdersTpslResponse, Hip4OutcomesOrders.GetHip4TpslError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/orders/{symbol}/tpsl"),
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
        success: { kind: "json", schema: v1HyperliquidHip4OrdersTpslResponseSchema },
        errorFactory: Hip4OutcomesOrders.GetHip4TpslError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesOrders {
  export type GetHip4OrderFlowRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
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

  export const getHip4OrderFlowRequestSchema: Schema<GetHip4OrderFlowRequest> = s.lazySchema(() =>
    s.object<GetHip4OrderFlowRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      granularity: s.optional(s.lazy(() => granularitySchema)),
    }),
  );

  export class GetHip4OrderFlowError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OrderFlowError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4OrderHistoryRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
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

  export const getHip4OrderHistoryRequestSchema: Schema<GetHip4OrderHistoryRequest> = s.lazySchema(() =>
    s.object<GetHip4OrderHistoryRequest>({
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

  export class GetHip4OrderHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OrderHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4TpslRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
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

  export const getHip4TpslRequestSchema: Schema<GetHip4TpslRequest> = s.lazySchema(() =>
    s.object<GetHip4TpslRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      user: s.optional(s.string()),
    }),
  );

  export class GetHip4TpslError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4TpslError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
