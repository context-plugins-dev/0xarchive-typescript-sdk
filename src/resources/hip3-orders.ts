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
import {
  side0XArchiveHip3LiquidationsApiSchema,
  type Side0XArchiveHip3LiquidationsApi,
} from "../models/side0-xarchive-hip3-liquidations-api.js";
import type { Servers } from "../servers.js";

export class Hip3Orders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 trigger levels
   *
   * @remarks
   * Currently pending stop-loss and take-profit trigger orders grouped into price buckets near the
   * current mid/mark price. These are voluntary trigger orders, not projected forced liquidations;
   * for forced-liquidation levels use /liquidations/{symbol}/levels. Current-state map with an
   * as_of freshness timestamp. Historical snapshots (15-minute cadence, retained from 2026-07-27)
   * are at the /history variant.
   *
   * @returns Get HIP-3 trigger levels
   *
   * @throws {@link Hip3Orders.GetHip3TriggerLevelsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3TriggerLevels(
    request: Hip3Orders.GetHip3TriggerLevelsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTriggerLevels, Hip3Orders.GetHip3TriggerLevelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orders/{symbol}/trigger-levels"),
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
        errorFactory: Hip3Orders.GetHip3TriggerLevelsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 trigger levels history
   *
   * @remarks
   * Historical trigger-levels snapshots (15-minute cadence, retained from 2026-07-27), ascending by
   * snapshot_ts. Cursor pagination: pass start/end/limit and follow meta.next_cursor as the cursor
   * parameter. summary=true lists snapshots cheaply without histograms.
   *
   * @returns Get HIP-3 trigger levels history
   *
   * @throws {@link Hip3Orders.GetHip3TriggerLevelsHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3TriggerLevelsHistory(
    request: Hip3Orders.GetHip3TriggerLevelsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTriggerLevelsHistory, Hip3Orders.GetHip3TriggerLevelsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/orders/{symbol}/trigger-levels/history"),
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
        errorFactory: Hip3Orders.GetHip3TriggerLevelsHistoryError,
      },
      options,
    );
  }
}

export namespace Hip3Orders {
  export type GetHip3TriggerLevelsRequest = {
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

  export const getHip3TriggerLevelsRequestSchema: Schema<GetHip3TriggerLevelsRequest> = s.lazySchema(() =>
    s.object<GetHip3TriggerLevelsRequest>({
      symbol: s.string(),
      rangePct: s.defaulted(s.float64().check(s.gte(1), s.lte(50)), 10),
      buckets: s.defaulted(s.int().check(s.gte(10), s.lte(200)), 50),
      side: s.optional(s.lazy(() => side0XArchiveHip3LiquidationsApiSchema)),
    }),
  );

  export class GetHip3TriggerLevelsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3TriggerLevelsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3TriggerLevelsHistoryRequest = {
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

  export const getHip3TriggerLevelsHistoryRequestSchema: Schema<GetHip3TriggerLevelsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHip3TriggerLevelsHistoryRequest>({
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

  export class GetHip3TriggerLevelsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3TriggerLevelsHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
