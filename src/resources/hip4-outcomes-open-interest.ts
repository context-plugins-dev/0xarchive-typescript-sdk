import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseHip4OpenInterestArraySchema,
  type ApiResponseHip4OpenInterestArray,
} from "../models/api-response-hip4-open-interest-array.js";
import {
  apiResponseHip4OpenInterestSchema,
  type ApiResponseHip4OpenInterest,
} from "../models/api-response-hip4-open-interest.js";
import { errorSchema, type Error } from "../models/error.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * HIP-4 outcome markets per-side open interest history. Display/paired/parity aggregates live on
 * the `/outcomes/{outcome_id}` detail endpoint, not here. Data from May 2026.
 */
export class Hip4OutcomesOpenInterest {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get current HIP-4 open interest
   *
   * @remarks
   * Get the latest per-side open interest value for a HIP-4 outcome side. Mirrors HIP-3 OI shape
   * plus `outcome_id` and `side` fields. Note: `mark_price` for HIP-4 outcomes is an implied
   * probability in [0,1], not a USD price; same field name as perps because Hyperliquid upstream
   * uses `markPx` for both.
   *
   * @returns Current open interest
   *
   * @throws {@link Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentHip4OpenInterest(
    request: Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4OpenInterest, Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/openinterest/{symbol}/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip4OpenInterestSchema },
        errorFactory: Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 open interest history
   *
   * @remarks
   * Get historical per-side open interest data for a HIP-4 outcome side. Mirrors HIP-3 OI shape
   * plus `outcome_id` and `side` fields. Display/paired/parity aggregates (sum across both sides,
   * paired-set supply, side-supply parity check) live on `/outcomes/{outcome_id}.aggregated_oi`,
   * NOT on this endpoint. Note: `mark_price` for HIP-4 outcomes is an implied probability in [0,1],
   * not a USD price; same field name as perps because Hyperliquid upstream uses `markPx` for both.
   * Data available from May 2026.
   *
   * @returns Open interest data
   *
   * @throws {@link Hip4OutcomesOpenInterest.GetHip4OpenInterestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OpenInterest(
    request: Hip4OutcomesOpenInterest.GetHip4OpenInterestRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4OpenInterestArray, Hip4OutcomesOpenInterest.GetHip4OpenInterestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/openinterest/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip4OpenInterestArraySchema },
        errorFactory: Hip4OutcomesOpenInterest.GetHip4OpenInterestError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesOpenInterest {
  export type GetCurrentHip4OpenInterestRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
  };

  export class GetCurrentHip4OpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentHip4OpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4OpenInterestRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /**
     * Aggregation interval. When omitted, returns raw ~10 sec outcome-side open-interest updates.
     */
    interval?: Interval;
  };

  export const getHip4OpenInterestRequestSchema: Schema<GetHip4OpenInterestRequest> = s.lazySchema(() =>
    s.object<GetHip4OpenInterestRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      interval: s.optional(s.lazy(() => intervalSchema)),
    }),
  );

  export class GetHip4OpenInterestError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OpenInterestError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
