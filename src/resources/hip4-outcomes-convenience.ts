import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseCoinFreshnessSchema,
  type ApiResponseCoinFreshness,
} from "../models/api-response-coin-freshness.js";
import {
  apiResponseCoinSummarySchema,
  type ApiResponseCoinSummary,
} from "../models/api-response-coin-summary.js";
import {
  apiResponsePriceSnapshotArraySchema,
  type ApiResponsePriceSnapshotArray,
} from "../models/api-response-price-snapshot-array.js";
import { errorSchema, type Error } from "../models/error.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * HIP-4 convenience endpoints: freshness, summary, and price history. `mark_price` for HIP-4 is an
 * implied probability in [0,1], not a USD price.
 */
export class Hip4OutcomesConvenience {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 data freshness
   *
   * @remarks
   * Check when HIP-4 order book, trade, and outcome-side open-interest data was last updated. The
   * shared freshness envelope can describe funding and liquidations for other families; those
   * buckets are omitted for HIP-4 because HIP-4 has no funding dataset or liquidation endpoint.
   *
   * @returns Data freshness for the coin
   *
   * @throws {@link Hip4OutcomesConvenience.GetHip4FreshnessError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Freshness(
    request: Hip4OutcomesConvenience.GetHip4FreshnessRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCoinFreshness, Hip4OutcomesConvenience.GetHip4FreshnessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/freshness/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCoinFreshnessSchema },
        errorFactory: Hip4OutcomesConvenience.GetHip4FreshnessError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 price history
   *
   * @remarks
   * Get mark/mid price history for a HIP-4 outcome side. Lightweight projection of open interest
   * data. Note: `mark_price` for HIP-4 outcomes is an implied probability in [0,1], not a USD
   * price; same field name as perps because Hyperliquid upstream uses `markPx` for both.
   * `oracle_price` is omitted for HIP-4 (outcomes have no oracle feed).
   *
   * @returns Price history data
   *
   * @throws {@link Hip4OutcomesConvenience.GetHip4PriceHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4PriceHistory(
    request: Hip4OutcomesConvenience.GetHip4PriceHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePriceSnapshotArray, Hip4OutcomesConvenience.GetHip4PriceHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/prices/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponsePriceSnapshotArraySchema },
        errorFactory: Hip4OutcomesConvenience.GetHip4PriceHistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 market summary
   *
   * @remarks
   * Get a combined market summary for a HIP-4 outcome side: latest mark price (implied probability
   * in [0,1] for HIP-4, NOT USD), mid price, outcome-side open interest, and 24h volume. The shared
   * summary schema retains optional funding, premium, oracle-price, and liquidation fields for
   * compatibility across venue families; those fields are omitted for HIP-4 because they are not
   * applicable. HIP-4 has no funding dataset or liquidation endpoint.
   *
   * @returns Market summary for the coin
   *
   * @throws {@link Hip4OutcomesConvenience.GetHip4SummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Summary(
    request: Hip4OutcomesConvenience.GetHip4SummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseCoinSummary, Hip4OutcomesConvenience.GetHip4SummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/summary/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseCoinSummarySchema },
        errorFactory: Hip4OutcomesConvenience.GetHip4SummaryError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesConvenience {
  export type GetHip4FreshnessRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
  };

  export class GetHip4FreshnessError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4FreshnessError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4PriceHistoryRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /** Start timestamp in milliseconds */
    start?: number;
    /** End timestamp in milliseconds */
    end?: number;
    /** Aggregation interval */
    interval?: Interval;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Cursor for pagination */
    cursor?: string;
  };

  export const getHip4PriceHistoryRequestSchema: Schema<GetHip4PriceHistoryRequest> = s.lazySchema(() =>
    s.object<GetHip4PriceHistoryRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      interval: s.optional(s.lazy(() => intervalSchema)),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetHip4PriceHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4PriceHistoryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4SummaryRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
  };

  export class GetHip4SummaryError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4SummaryError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
