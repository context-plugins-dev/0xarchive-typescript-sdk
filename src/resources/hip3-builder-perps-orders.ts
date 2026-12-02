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
  v1HyperliquidHip3OrdersFlowResponseSchema,
  type V1HyperliquidHip3OrdersFlowResponse,
} from "../models/v1-hyperliquid-hip3-orders-flow-response.js";
import {
  v1HyperliquidHip3OrdersHistoryResponseSchema,
  type V1HyperliquidHip3OrdersHistoryResponse,
} from "../models/v1-hyperliquid-hip3-orders-history-response.js";
import {
  v1HyperliquidHip3OrdersTpslResponseSchema,
  type V1HyperliquidHip3OrdersTpslResponse,
} from "../models/v1-hyperliquid-hip3-orders-tpsl-response.js";
import type { Servers } from "../servers.js";

/**
 * Order lifecycle events for HIP-3 builder perps.
 */
export class Hip3BuilderPerpsOrders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 order flow
   *
   * @remarks
   * Get per-minute order flow aggregation for a HIP-3 symbol. Shows order placement and
   * cancellation rates over time.
   *
   * @returns Order flow aggregation data
   *
   * @throws {@link Hip3BuilderPerpsOrders.GetHip3OrderFlowError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3OrderFlow(
    request: Hip3BuilderPerpsOrders.GetHip3OrderFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip3OrdersFlowResponse, Hip3BuilderPerpsOrders.GetHip3OrderFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orders/{symbol}/flow"),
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
        success: { kind: "json", schema: v1HyperliquidHip3OrdersFlowResponseSchema },
        errorFactory: Hip3BuilderPerpsOrders.GetHip3OrderFlowError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 order history
   *
   * @remarks
   * Get order lifecycle events for a HIP-3 symbol. Includes order placements, modifications, fills,
   * cancellations, and triggers.
   *
   * @returns Order lifecycle events
   *
   * @throws {@link Hip3BuilderPerpsOrders.GetHip3OrderHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3OrderHistory(
    request: Hip3BuilderPerpsOrders.GetHip3OrderHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip3OrdersHistoryResponse, Hip3BuilderPerpsOrders.GetHip3OrderHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orders/{symbol}/history"),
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
        success: { kind: "json", schema: v1HyperliquidHip3OrdersHistoryResponseSchema },
        errorFactory: Hip3BuilderPerpsOrders.GetHip3OrderHistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 TP/SL orders
   *
   * @remarks
   * Get take-profit and stop-loss order events for a HIP-3 symbol. Shows TP/SL placements,
   * triggers, and cancellations.
   *
   * @returns TP/SL order events
   *
   * @throws {@link Hip3BuilderPerpsOrders.GetHip3TpslError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Tpsl(
    request: Hip3BuilderPerpsOrders.GetHip3TpslRequest,
    options?: RequestOptions,
  ): ApiPromise<V1HyperliquidHip3OrdersTpslResponse, Hip3BuilderPerpsOrders.GetHip3TpslError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orders/{symbol}/tpsl"),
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
        success: { kind: "json", schema: v1HyperliquidHip3OrdersTpslResponseSchema },
        errorFactory: Hip3BuilderPerpsOrders.GetHip3TpslError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsOrders {
  export type GetHip3OrderFlowRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3OrderFlowRequestSchema: Schema<GetHip3OrderFlowRequest> = s.lazySchema(() =>
    s.object<GetHip3OrderFlowRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      granularity: s.optional(s.lazy(() => granularitySchema)),
    }),
  );

  export class GetHip3OrderFlowError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3OrderFlowError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3OrderHistoryRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3OrderHistoryRequestSchema: Schema<GetHip3OrderHistoryRequest> = s.lazySchema(() =>
    s.object<GetHip3OrderHistoryRequest>({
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

  export class GetHip3OrderHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3OrderHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3TpslRequest = {
    /** HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) */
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

  export const getHip3TpslRequestSchema: Schema<GetHip3TpslRequest> = s.lazySchema(() =>
    s.object<GetHip3TpslRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(10000)), 1000),
      user: s.optional(s.string()),
    }),
  );

  export class GetHip3TpslError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3TpslError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
