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
import { errorSchema, type Error } from "../models/error.js";
import { Order, orderSchema } from "../models/order.js";
import { Sort, sortSchema } from "../models/sort.js";
import type { Servers } from "../servers.js";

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
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseWalletClassifyDataSchema },
        errorFactory: HyperliquidWallets.ClassifyHyperliquidWalletsError,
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
      }),
    );

  export class ClassifyHyperliquidWalletsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ClassifyHyperliquidWalletsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
