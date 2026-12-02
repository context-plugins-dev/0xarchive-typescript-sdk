import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseL3OrderBookArraySchema,
  type ApiResponseL3OrderBookArray,
} from "../models/api-response-l3-order-book-array.js";
import {
  apiResponseL3OrderBookSchema,
  type ApiResponseL3OrderBook,
} from "../models/api-response-l3-order-book.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  Granularity0XArchiveLighterL3OrderBookApi,
  granularity0XArchiveLighterL3OrderBookApiSchema,
} from "../models/granularity0-xarchive-lighter-l3-order-book-api.js";
import type { Servers } from "../servers.js";

/**
 * Individual order-level (L3) orderbook data for Lighter. Data from March 2026.
 */
export class LighterL3OrderBook {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter L3 orderbook
   *
   * @remarks
   * Get the current Lighter L3 order-level snapshot with price, remaining size, order_index, and
   * owner_account_index. Returns up to 250 resting orders per side.
   *
   * @returns Typed L3 orderbook snapshot
   *
   * @throws {@link LighterL3OrderBook.GetLighterL3OrderbookError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterL3Orderbook(
    request: LighterL3OrderBook.GetLighterL3OrderbookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL3OrderBook, LighterL3OrderBook.GetLighterL3OrderbookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/l3orderbook/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.int()) },
          { name: "account", value: request.account, schema: s.optional(s.int()) },
          { name: "depth", value: request.depth, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseL3OrderBookSchema },
        errorFactory: LighterL3OrderBook.GetLighterL3OrderbookError,
      },
      options,
    );
  }

  /**
   * Get Lighter L3 orderbook history
   *
   * @remarks
   * Get historical Lighter L3 order-level snapshots with price, remaining size, order_index, and
   * owner_account_index. The public checkpoint-history response is an array of snapshots; each
   * snapshot returns up to 250 resting orders per side. Optional `granularity` selects checkpoint,
   * 30s, 10s, 1s, or tick resolution (checkpoint default); optional `account` filters by numeric
   * account index. Data available from March 2026.
   *
   * @returns Typed historical L3 orderbook snapshot array
   *
   * @throws {@link LighterL3OrderBook.GetLighterL3OrderbookHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterL3OrderbookHistory(
    request: LighterL3OrderBook.GetLighterL3OrderbookHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseL3OrderBookArray, LighterL3OrderBook.GetLighterL3OrderbookHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/l3orderbook/{symbol}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          {
            name: "granularity",
            value: request.granularity,
            schema: s.defaulted(
              granularity0XArchiveLighterL3OrderBookApiSchema,
              Granularity0XArchiveLighterL3OrderBookApi.Checkpoint,
            ),
          },
          { name: "account", value: request.account, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseL3OrderBookArraySchema },
        errorFactory: LighterL3OrderBook.GetLighterL3OrderbookHistoryError,
      },
      options,
    );
  }
}

export namespace LighterL3OrderBook {
  export type GetLighterL3OrderbookRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /**
     * Unix timestamp in milliseconds for the requested Lighter snapshot. If omitted, returns the
     * latest snapshot. ISO 8601 strings are rejected.
     */
    timestamp?: number;
    /** Optional numeric Lighter account index filter. */
    account?: number;
    /**
     * Optional maximum number of resting orders returned per side. Values are clamped to the 1–250
     * ingestion cap.
     */
    depth?: number;
  };

  export class GetLighterL3OrderbookError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterL3OrderbookError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetLighterL3OrderbookHistoryRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
    /**
     * Start timestamp in Unix milliseconds. Defaults to 24 hours before the request. ISO 8601
     * strings are rejected.
     */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. ISO 8601 strings are rejected. */
    end?: number;
    /** Timestamp cursor in Unix milliseconds from the previous response metadata. */
    cursor?: number;
    /**
     * Maximum number of snapshots per response; effective values are clamped to 1–1000 (default:
     * 100).
     *
     * @default 100
     */
    limit?: number;
    /**
     * Optional history resolution. Canonical values are checkpoint (default), 30s, 10s, 1s, and
     * tick.
     *
     * @default Granularity0XArchiveLighterL3OrderBookApi.Checkpoint
     */
    granularity?: Granularity0XArchiveLighterL3OrderBookApi;
    /** Optional numeric Lighter account index filter. */
    account?: number;
  };

  export const getLighterL3OrderbookHistoryRequestSchema: Schema<GetLighterL3OrderbookHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetLighterL3OrderbookHistoryRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        granularity: s.defaulted(
          granularity0XArchiveLighterL3OrderBookApiSchema,
          Granularity0XArchiveLighterL3OrderBookApi.Checkpoint,
        ),
        account: s.optional(s.int()),
      }),
    );

  export class GetLighterL3OrderbookHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterL3OrderbookHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
