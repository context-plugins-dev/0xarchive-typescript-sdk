import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseAccountSummaryArraySchema,
  type ApiResponseAccountSummaryArray,
} from "../models/api-response-account-summary-array.js";
import {
  apiResponseMarketPositionArraySchema,
  type ApiResponseMarketPositionArray,
} from "../models/api-response-market-position-array.js";
import {
  apiResponseMarketPositionsSummaryArraySchema,
  type ApiResponseMarketPositionsSummaryArray,
} from "../models/api-response-market-positions-summary-array.js";
import {
  apiResponsePositionArraySchema,
  type ApiResponsePositionArray,
} from "../models/api-response-position-array.js";
import {
  apiResponsePositionChangeArraySchema,
  type ApiResponsePositionChangeArray,
} from "../models/api-response-position-change-array.js";
import {
  apiResponseWalletPositionsSchema,
  type ApiResponseWalletPositions,
} from "../models/api-response-wallet-positions.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { formatSchema, type Format } from "../models/format.js";
import {
  side0XarchiveHip3BuilderPerpsPositionsApiSchema,
  type Side0XarchiveHip3BuilderPerpsPositionsApi,
} from "../models/side0-xarchive-hip3-builder-perps-positions-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain account positions by account index: current and as-of positions,
 * hourly history, the position change log, and market-wide listings. Change log and hourly history
 * from June 26, 2026; live snapshots every 2 minutes. Quoted and settled in USDG.
 */
export class LighterOnRobinhoodChainPositions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter on Robinhood Chain account position changes
   *
   * @remarks
   * Position change log of one account in `[start, end)`: every trade, liquidation, deleverage, or
   * settlement leg with the position before and after, in timestamp order. `end` is clamped to
   * `meta.built_through`. A window too large to answer in time returns an error asking for a
   * narrower one. The change log and hourly history start June 26, 2026; live snapshots refresh
   * every 2 minutes. Values are in USDG. Rows past the trade finalization watermark are preliminary
   * (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Lighter on Robinhood Chain account position changes
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterAccountPositionChanges(
    request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponsePositionChangeArray,
    LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/accounts/{account_index}/positions/changes"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "account_index", value: request.accountIndex, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 500) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponsePositionChangeArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain account positions
   *
   * @remarks
   * Open positions of one account: the latest live snapshot, or the state at `timestamp`. The first
   * page of a snapshot read without `symbol` also returns the account's position aggregates. An
   * empty result reports `account_seen`. The change log and hourly history start June 26, 2026;
   * live snapshots refresh every 2 minutes. Values are in USDG. Rows past the trade finalization
   * watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned,
   * minimum 1 credit per request.
   *
   * @returns Get Lighter on Robinhood Chain account positions
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterAccountPositions(
    request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseWalletPositions,
    LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/accounts/{account_index}/positions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "account_index", value: request.accountIndex, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 500) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponseWalletPositionsSchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain account position history
   *
   * @remarks
   * Hourly position rows of one account in `[start, end)`, one row per open position per committed
   * hour, each with `snapshot_ts`. The change log and hourly history start June 26, 2026; live
   * snapshots refresh every 2 minutes. Values are in USDG. Rows past the trade finalization
   * watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned,
   * minimum 1 credit per request.
   *
   * @returns Get Lighter on Robinhood Chain account position history
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterAccountPositionsHistory(
    request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponsePositionArray,
    LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/accounts/{account_index}/positions/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "account_index", value: request.accountIndex, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 500) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponsePositionArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain account summary
   *
   * @remarks
   * Position aggregates of one account at the latest live snapshot: totals, long and short value,
   * and the number of open positions. Lighter returns position aggregates only, not balances.
   * Billed at 1 credit per request.
   *
   * @returns Get Lighter on Robinhood Chain account summary
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterAccountSummary(
    request: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseAccountSummaryArray,
    LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/accounts/{account_index}/account"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "account_index", value: request.accountIndex, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: apiResponseAccountSummaryArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain account summary history
   *
   * @remarks
   * Hourly position aggregates of one account in `[start, end)`, one point per committed hour
   * (hours with no open position read as zeros). Takes no `symbol` or `dex` filter. Billed at 1
   * credit per request.
   *
   * @returns Get Lighter on Robinhood Chain account summary history
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterAccountSummaryHistory(
    request: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseAccountSummaryArray,
    LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/accounts/{account_index}/account/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "account_index", value: request.accountIndex, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 500) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponseAccountSummaryArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError,
      },
      options,
    );
  }

  /**
   * Get all Lighter on Robinhood Chain positions
   *
   * @remarks
   * Every open position across all markets at one committed hourly snapshot (default: the latest),
   * for bulk loading. Each row carries `snapshot_ts`. System accounts are excluded unless
   * `include_system=true`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per
   * request.
   *
   * @returns Get all Lighter on Robinhood Chain positions
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterAllPositions(
    request: LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseMarketPositionArray,
    LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/positions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "hour", value: request.hour, schema: s.optional(s.int()) },
          { name: "include_system", value: request.includeSystem, schema: s.defaulted(s.boolean(), false) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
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
        success: { kind: "json", schema: apiResponseMarketPositionArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain market positions
   *
   * @remarks
   * Every open position in one market at the latest live snapshot, or at the committed hourly
   * snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals`
   * over the whole filtered set. System accounts are excluded unless `include_system=true`. Billed
   * at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Lighter on Robinhood Chain market positions
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterMarketPositions(
    request: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseMarketPositionArray,
    LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/positions/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "hour", value: request.hour, schema: s.optional(s.int()) },
          {
            name: "side",
            value: request.side,
            schema: s.optional(s.lazy(() => side0XarchiveHip3BuilderPerpsPositionsApiSchema)),
          },
          { name: "min_value", value: request.minValue, schema: s.optional(s.float64()) },
          { name: "include_system", value: request.includeSystem, schema: s.defaulted(s.boolean(), false) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponseMarketPositionArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain market positions summary
   *
   * @remarks
   * Long and short counts, sizes, values, average entries, and top-10 concentration for one market.
   * Without `start` and `end`, one point at the latest live snapshot; with them, one point per
   * committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows
   * returned, minimum 1 credit per request.
   *
   * @returns Get Lighter on Robinhood Chain market positions summary
   *
   * @throws {@link LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterMarketPositionsSummary(
    request: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseMarketPositionsSummaryArray,
    LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/positions/{symbol}/summary"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "include_system", value: request.includeSystem, schema: s.defaulted(s.boolean(), false) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponseMarketPositionsSummaryArraySchema },
        errorFactory: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainPositions {
  export type GetRhLighterAccountPositionChangesRequest = {
    /**
     * Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET
     * /v1/lighter/accounts?l1_address=0x...
     */
    accountIndex: string;
    /**
     * Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339
     * UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in
     * uppercase.
     */
    symbol?: string;
    /** Maximum rows per page (default 500, max 5000). @default 500 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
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

  export const getRhLighterAccountPositionChangesRequestSchema: Schema<GetRhLighterAccountPositionChangesRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterAccountPositionChangesRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterAccountPositionChangesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterAccountPositionChangesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterAccountPositionsRequest = {
    /**
     * Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET
     * /v1/lighter/accounts?l1_address=0x...
     */
    accountIndex: string;
    /**
     * As-of instant: the state after every event before it. An exact hour with a committed snapshot
     * serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and
     * clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds
     * or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    timestamp?: TimeInput;
    /**
     * Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in
     * uppercase.
     */
    symbol?: string;
    /** Maximum rows per page (default 500, max 5000). @default 500 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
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

  export const getRhLighterAccountPositionsRequestSchema: Schema<GetRhLighterAccountPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterAccountPositionsRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        timestamp: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterAccountPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterAccountPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterAccountPositionsHistoryRequest = {
    /**
     * Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET
     * /v1/lighter/accounts?l1_address=0x...
     */
    accountIndex: string;
    /**
     * Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339
     * UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in
     * uppercase.
     */
    symbol?: string;
    /** Maximum rows per page (default 500, max 5000). @default 500 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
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

  export const getRhLighterAccountPositionsHistoryRequestSchema: Schema<GetRhLighterAccountPositionsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterAccountPositionsHistoryRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterAccountPositionsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterAccountPositionsHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterAccountSummaryRequest = {
    /**
     * Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET
     * /v1/lighter/accounts?l1_address=0x...
     */
    accountIndex: string;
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

  export const getRhLighterAccountSummaryRequestSchema: Schema<GetRhLighterAccountSummaryRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterAccountSummaryRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterAccountSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterAccountSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterAccountSummaryHistoryRequest = {
    /**
     * Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET
     * /v1/lighter/accounts?l1_address=0x...
     */
    accountIndex: string;
    /**
     * Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339
     * UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /** Maximum rows per page (default 500, max 5000). @default 500 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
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

  export const getRhLighterAccountSummaryHistoryRequestSchema: Schema<GetRhLighterAccountSummaryHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterAccountSummaryHistoryRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterAccountSummaryHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterAccountSummaryHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterAllPositionsRequest = {
    /**
     * Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Defaults to the
     * latest committed hour.
     */
    hour?: number;
    /**
     * Include settlement, insurance, and other system accounts (excluded by default).
     *
     * @default false
     */
    includeSystem?: boolean;
    /** Maximum rows per page (default 1000; max 2000 as JSON, 50,000 as Arrow). @default 1000 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
    /**
     * `arrow` returns an Apache Arrow IPC stream (`application/vnd.apache.arrow.stream`) with up to
     * 50,000 rows per page and the page metadata in the `x-count`, `x-next-cursor`, and
     * `x-schema-version: positions.v1` headers, where Arrow output is enabled for this route;
     * otherwise the response is JSON. Sending `Accept: application/vnd.apache.arrow.stream` has the
     * same effect.
     */
    format?: Format;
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

  export const getRhLighterAllPositionsRequestSchema: Schema<GetRhLighterAllPositionsRequest> = s.lazySchema(
    () =>
      s.object<GetRhLighterAllPositionsRequest>({
        hour: s.optional(s.int()),
        includeSystem: s.defaulted(s.boolean(), false),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 1000),
        cursor: s.optional(s.string()),
        format: s.optional(s.lazy(() => formatSchema)),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetRhLighterAllPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterAllPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterMarketPositionsRequest = {
    /**
     * Perpetual symbol on Lighter on Robinhood Chain (e.g. BTC). Spot pairs have no positions. Pass
     * it exactly as the instruments route lists it, in uppercase.
     */
    symbol: string;
    /**
     * Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Echoed as
     * `meta.snapshot_ts`. Defaults to the latest live snapshot.
     */
    hour?: number;
    /** Only long or only short positions. */
    side?: Side0XarchiveHip3BuilderPerpsPositionsApi;
    /** Only positions worth at least this much in USD. */
    minValue?: number;
    /**
     * Include settlement, insurance, and other system accounts (excluded by default).
     *
     * @default false
     */
    includeSystem?: boolean;
    /** Maximum rows per page (default 100, max 2000). @default 100 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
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

  export const getRhLighterMarketPositionsRequestSchema: Schema<GetRhLighterMarketPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterMarketPositionsRequest>({
        symbol: s.string(),
        hour: s.optional(s.int()),
        side: s.optional(s.lazy(() => side0XarchiveHip3BuilderPerpsPositionsApiSchema)),
        minValue: s.optional(s.float64().check(s.gte(0))),
        includeSystem: s.defaulted(s.boolean(), false),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterMarketPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterMarketPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetRhLighterMarketPositionsSummaryRequest = {
    /**
     * Perpetual symbol on Lighter on Robinhood Chain (e.g. BTC). Spot pairs have no positions. Pass
     * it exactly as the instruments route lists it, in uppercase.
     */
    symbol: string;
    /**
     * Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339
     * UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Include settlement, insurance, and other system accounts (excluded by default).
     *
     * @default false
     */
    includeSystem?: boolean;
    /** Maximum rows per page (default 100, max 2000). @default 100 */
    limit?: number;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. Keep every other parameter unchanged.
     */
    cursor?: string;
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

  export const getRhLighterMarketPositionsSummaryRequestSchema: Schema<GetRhLighterMarketPositionsSummaryRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterMarketPositionsSummaryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        includeSystem: s.defaulted(s.boolean(), false),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterMarketPositionsSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterMarketPositionsSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
