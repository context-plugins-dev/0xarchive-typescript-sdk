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
  apiResponseLighterL1AccountsSchema,
  type ApiResponseLighterL1Accounts,
} from "../models/api-response-lighter-l1-accounts.js";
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
 * Lighter mainnet account positions by account index: current and as-of positions, hourly history,
 * the position change log, market-wide listings, and an L1 address resolver. Change log and hourly
 * history from January 17, 2025; live snapshots every 2 minutes.
 */
export class LighterPositions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter account position changes
   *
   * @remarks
   * Position change log of one account in `[start, end)`: every trade, liquidation, deleverage, or
   * settlement leg with the position before and after, in timestamp order. `end` is clamped to
   * `meta.built_through`. A window too large to answer in time returns an error asking for a
   * narrower one. The change log and hourly history start January 17, 2025; live snapshots refresh
   * every 2 minutes. Rows past the trade finalization watermark are preliminary (`finalized:
   * false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Lighter account position changes
   *
   * @throws {@link LighterPositions.GetLighterAccountPositionChangesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAccountPositionChanges(
    request: LighterPositions.GetLighterAccountPositionChangesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositionChangeArray, LighterPositions.GetLighterAccountPositionChangesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/accounts/{account_index}/positions/changes"),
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
        errorFactory: LighterPositions.GetLighterAccountPositionChangesError,
      },
      options,
    );
  }

  /**
   * Get Lighter account positions
   *
   * @remarks
   * Open positions of one account: the latest live snapshot, or the state at `timestamp`. The first
   * page of a snapshot read without `symbol` also returns the account's position aggregates. An
   * empty result reports `account_seen`. The change log and hourly history start January 17, 2025;
   * live snapshots refresh every 2 minutes. Rows past the trade finalization watermark are
   * preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit
   * per request.
   *
   * @returns Get Lighter account positions
   *
   * @throws {@link LighterPositions.GetLighterAccountPositionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAccountPositions(
    request: LighterPositions.GetLighterAccountPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWalletPositions, LighterPositions.GetLighterAccountPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/accounts/{account_index}/positions"),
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
        errorFactory: LighterPositions.GetLighterAccountPositionsError,
      },
      options,
    );
  }

  /**
   * Get Lighter account position history
   *
   * @remarks
   * Hourly position rows of one account in `[start, end)`, one row per open position per committed
   * hour, each with `snapshot_ts`. The change log and hourly history start January 17, 2025; live
   * snapshots refresh every 2 minutes. Rows past the trade finalization watermark are preliminary
   * (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Lighter account position history
   *
   * @throws {@link LighterPositions.GetLighterAccountPositionsHistoryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAccountPositionsHistory(
    request: LighterPositions.GetLighterAccountPositionsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositionArray, LighterPositions.GetLighterAccountPositionsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/accounts/{account_index}/positions/history"),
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
        errorFactory: LighterPositions.GetLighterAccountPositionsHistoryError,
      },
      options,
    );
  }

  /**
   * Get Lighter account summary
   *
   * @remarks
   * Position aggregates of one account at the latest live snapshot: totals, long and short value,
   * and the number of open positions. Lighter returns position aggregates only, not balances.
   * Billed at 1 credit per request.
   *
   * @returns Get Lighter account summary
   *
   * @throws {@link LighterPositions.GetLighterAccountSummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAccountSummary(
    request: LighterPositions.GetLighterAccountSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/accounts/{account_index}/account"),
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
        errorFactory: LighterPositions.GetLighterAccountSummaryError,
      },
      options,
    );
  }

  /**
   * Get Lighter account summary history
   *
   * @remarks
   * Hourly position aggregates of one account in `[start, end)`, one point per committed hour
   * (hours with no open position read as zeros). Takes no `symbol` or `dex` filter. Billed at 1
   * credit per request.
   *
   * @returns Get Lighter account summary history
   *
   * @throws {@link LighterPositions.GetLighterAccountSummaryHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAccountSummaryHistory(
    request: LighterPositions.GetLighterAccountSummaryHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/accounts/{account_index}/account/history"),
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
        errorFactory: LighterPositions.GetLighterAccountSummaryHistoryError,
      },
      options,
    );
  }

  /**
   * Resolve Lighter accounts by L1 address
   *
   * @remarks
   * List the Lighter mainnet account indices owned by an L1 address, with `total_accounts`. Lighter
   * position routes take account indices. Not available on Lighter on Robinhood Chain. Billed at 1
   * credit per request.
   *
   * @returns Resolve Lighter accounts by L1 address
   *
   * @throws {@link LighterPositions.GetLighterAccountsByL1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAccountsByL1(
    request: LighterPositions.GetLighterAccountsByL1Request,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterL1Accounts, LighterPositions.GetLighterAccountsByL1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/accounts"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "l1_address", value: request.l1Address, schema: s.string() },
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
        success: { kind: "json", schema: apiResponseLighterL1AccountsSchema },
        errorFactory: LighterPositions.GetLighterAccountsByL1Error,
      },
      options,
    );
  }

  /**
   * Get all Lighter positions
   *
   * @remarks
   * Every open position across all markets at one committed hourly snapshot (default: the latest),
   * for bulk loading. Each row carries `snapshot_ts`. System accounts are excluded unless
   * `include_system=true`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per
   * request.
   *
   * @returns Get all Lighter positions
   *
   * @throws {@link LighterPositions.GetLighterAllPositionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterAllPositions(
    request: LighterPositions.GetLighterAllPositionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMarketPositionArray, LighterPositions.GetLighterAllPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/positions"),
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
        errorFactory: LighterPositions.GetLighterAllPositionsError,
      },
      options,
    );
  }

  /**
   * Get Lighter market positions
   *
   * @remarks
   * Every open position in one market at the latest live snapshot, or at the committed hourly
   * snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals`
   * over the whole filtered set. System accounts are excluded unless `include_system=true`. Billed
   * at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Lighter market positions
   *
   * @throws {@link LighterPositions.GetLighterMarketPositionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterMarketPositions(
    request: LighterPositions.GetLighterMarketPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMarketPositionArray, LighterPositions.GetLighterMarketPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/positions/{symbol}"),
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
        errorFactory: LighterPositions.GetLighterMarketPositionsError,
      },
      options,
    );
  }

  /**
   * Get Lighter market positions summary
   *
   * @remarks
   * Long and short counts, sizes, values, average entries, and top-10 concentration for one market.
   * Without `start` and `end`, one point at the latest live snapshot; with them, one point per
   * committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows
   * returned, minimum 1 credit per request.
   *
   * @returns Get Lighter market positions summary
   *
   * @throws {@link LighterPositions.GetLighterMarketPositionsSummaryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterMarketPositionsSummary(
    request: LighterPositions.GetLighterMarketPositionsSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseMarketPositionsSummaryArray,
    LighterPositions.GetLighterMarketPositionsSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/positions/{symbol}/summary"),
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
        errorFactory: LighterPositions.GetLighterMarketPositionsSummaryError,
      },
      options,
    );
  }
}

export namespace LighterPositions {
  export type GetLighterAccountPositionChangesRequest = {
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

  export const getLighterAccountPositionChangesRequestSchema: Schema<GetLighterAccountPositionChangesRequest> =
    s.lazySchema(() =>
      s.object<GetLighterAccountPositionChangesRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetLighterAccountPositionChangesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAccountPositionChangesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterAccountPositionsRequest = {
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

  export const getLighterAccountPositionsRequestSchema: Schema<GetLighterAccountPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetLighterAccountPositionsRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        timestamp: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetLighterAccountPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAccountPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterAccountPositionsHistoryRequest = {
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

  export const getLighterAccountPositionsHistoryRequestSchema: Schema<GetLighterAccountPositionsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetLighterAccountPositionsHistoryRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetLighterAccountPositionsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAccountPositionsHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterAccountSummaryRequest = {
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

  export const getLighterAccountSummaryRequestSchema: Schema<GetLighterAccountSummaryRequest> = s.lazySchema(
    () =>
      s.object<GetLighterAccountSummaryRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetLighterAccountSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAccountSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterAccountSummaryHistoryRequest = {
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

  export const getLighterAccountSummaryHistoryRequestSchema: Schema<GetLighterAccountSummaryHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetLighterAccountSummaryHistoryRequest>({
        accountIndex: s.string().check(s.pattern("^[0-9]+$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetLighterAccountSummaryHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAccountSummaryHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterAccountsByL1Request = {
    /** L1 address: 0x followed by 40 hex characters. */
    l1Address: string;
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

  export const getLighterAccountsByL1RequestSchema: Schema<GetLighterAccountsByL1Request> = s.lazySchema(() =>
    s.object<GetLighterAccountsByL1Request>({
      l1Address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
      cursor: s.optional(s.string()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetLighterAccountsByL1Error extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAccountsByL1Error> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterAllPositionsRequest = {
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

  export const getLighterAllPositionsRequestSchema: Schema<GetLighterAllPositionsRequest> = s.lazySchema(() =>
    s.object<GetLighterAllPositionsRequest>({
      hour: s.optional(s.int()),
      includeSystem: s.defaulted(s.boolean(), false),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 1000),
      cursor: s.optional(s.string()),
      format: s.optional(s.lazy(() => formatSchema)),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetLighterAllPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterAllPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterMarketPositionsRequest = {
    /**
     * Lighter perpetual symbol (e.g. BTC). Spot markets have no positions. Pass it exactly as the
     * instruments route lists it, in uppercase.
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

  export const getLighterMarketPositionsRequestSchema: Schema<GetLighterMarketPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetLighterMarketPositionsRequest>({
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

  export class GetLighterMarketPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterMarketPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLighterMarketPositionsSummaryRequest = {
    /**
     * Lighter perpetual symbol (e.g. BTC). Spot markets have no positions. Pass it exactly as the
     * instruments route lists it, in uppercase.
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

  export const getLighterMarketPositionsSummaryRequestSchema: Schema<GetLighterMarketPositionsSummaryRequest> =
    s.lazySchema(() =>
      s.object<GetLighterMarketPositionsSummaryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        includeSystem: s.defaulted(s.boolean(), false),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetLighterMarketPositionsSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterMarketPositionsSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
