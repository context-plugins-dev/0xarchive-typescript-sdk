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
  apiResponseFundingPaymentArraySchema,
  type ApiResponseFundingPaymentArray,
} from "../models/api-response-funding-payment-array.js";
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
 * Hyperliquid core perpetual positions by wallet address: current and as-of positions, account
 * summaries, hourly history, the position change log, the funding each position paid or received,
 * and market-wide listings. Change log from May 25, 2025 15:00 UTC; hourly history from June 7,
 * 2026 18:00 UTC; funding payments from September 27, 2025 10:00 UTC; live snapshots every 5
 * minutes.
 */
export class HyperliquidPositions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get all Hyperliquid positions
   *
   * @remarks
   * Every open position across all markets at one committed hourly snapshot (default: the latest),
   * for bulk loading. Each row carries `snapshot_ts`. Billed at 1 credit per 1,000 rows returned,
   * minimum 1 credit per request.
   *
   * @returns Get all Hyperliquid positions
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidAllPositionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidAllPositions(
    request: HyperliquidPositions.GetHyperliquidAllPositionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidAllPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/positions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "hour", value: request.hour, schema: s.optional(s.int()) },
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
        errorFactory: HyperliquidPositions.GetHyperliquidAllPositionsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid market positions
   *
   * @remarks
   * Every open position in one market at the latest live snapshot, or at the committed hourly
   * snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals`
   * over the whole filtered set. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per
   * request.
   *
   * @returns Get Hyperliquid market positions
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidMarketPositionsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidMarketPositions(
    request: HyperliquidPositions.GetHyperliquidMarketPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidMarketPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/positions/{symbol}"),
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
        errorFactory: HyperliquidPositions.GetHyperliquidMarketPositionsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid market positions summary
   *
   * @remarks
   * Long and short counts, sizes, values, average entries, and top-10 concentration for one market.
   * Without `start` and `end`, one point at the latest live snapshot; with them, one point per
   * committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows
   * returned, minimum 1 credit per request.
   *
   * @returns Get Hyperliquid market positions summary
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidMarketPositionsSummary(
    request: HyperliquidPositions.GetHyperliquidMarketPositionsSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseMarketPositionsSummaryArray,
    HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/positions/{symbol}/summary"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        errorFactory: HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet account summary
   *
   * @remarks
   * Clearinghouse account summary of one wallet at the latest live snapshot: account value, margin
   * used, and position totals. Billed at 1 credit per request.
   *
   * @returns Get Hyperliquid wallet account summary
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidWalletAccountError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletAccount(
    request: HyperliquidPositions.GetHyperliquidWalletAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/account"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        errorFactory: HyperliquidPositions.GetHyperliquidWalletAccountError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet account history
   *
   * @remarks
   * Hourly account summaries of one wallet in `[start, end)`, each with `snapshot_ts`. Takes no
   * `symbol` filter. Hourly history starts June 7, 2026 18:00 UTC. Billed at 1 credit per request.
   *
   * @returns Get Hyperliquid wallet account history
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidWalletAccountHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletAccountHistory(
    request: HyperliquidPositions.GetHyperliquidWalletAccountHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseAccountSummaryArray,
    HyperliquidPositions.GetHyperliquidWalletAccountHistoryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/account/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        errorFactory: HyperliquidPositions.GetHyperliquidWalletAccountHistoryError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet funding payments
   *
   * @remarks
   * Funding one wallet paid or received in `[start, end)`: one row per position per hourly
   * settlement, ordered by timestamp, then symbol. `funding_amount` is the wallet's cash flow in
   * the market's collateral: positive when received, negative when paid. One request covers at most
   * 31 days; page through longer histories one window at a time. Funding payments start September
   * 27, 2025 10:00 UTC; an empty window before that carries `meta.coverage_from` and `meta.notice`.
   * Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Hyperliquid wallet funding payments
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidWalletFundingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletFunding(
    request: HyperliquidPositions.GetHyperliquidWalletFundingRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingPaymentArray, HyperliquidPositions.GetHyperliquidWalletFundingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/funding"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        success: { kind: "json", schema: apiResponseFundingPaymentArraySchema },
        errorFactory: HyperliquidPositions.GetHyperliquidWalletFundingError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet position changes
   *
   * @remarks
   * Position change log of one wallet in `[start, end)`: every trade, liquidation, deleverage, or
   * settlement leg with the position before and after, in timestamp order. `end` is clamped to
   * `meta.built_through`. A window too large to answer in time returns an error asking for a
   * narrower one. The change log starts May 25, 2025 15:00 UTC, so as-of reads reach back to then;
   * hourly history starts June 7, 2026 18:00 UTC; live snapshots refresh every 5 minutes. Billed at
   * 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Hyperliquid wallet position changes
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidWalletPositionChangesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletPositionChanges(
    request: HyperliquidPositions.GetHyperliquidWalletPositionChangesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponsePositionChangeArray,
    HyperliquidPositions.GetHyperliquidWalletPositionChangesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/positions/changes"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        errorFactory: HyperliquidPositions.GetHyperliquidWalletPositionChangesError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet positions
   *
   * @remarks
   * Open positions of one wallet: the latest live snapshot, or the state at `timestamp`.
   * Hyperliquid core also returns the account summary on the first page of a snapshot read. An
   * empty result reports `account_seen`. The change log starts May 25, 2025 15:00 UTC, so as-of
   * reads reach back to then; hourly history starts June 7, 2026 18:00 UTC; live snapshots refresh
   * every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Hyperliquid wallet positions
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidWalletPositionsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletPositions(
    request: HyperliquidPositions.GetHyperliquidWalletPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWalletPositions, HyperliquidPositions.GetHyperliquidWalletPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/positions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        errorFactory: HyperliquidPositions.GetHyperliquidWalletPositionsError,
      },
      options,
    );
  }

  /**
   * Get Hyperliquid wallet position history
   *
   * @remarks
   * Hourly position rows of one wallet in `[start, end)`, one row per open position per committed
   * hour, each with `snapshot_ts`. The change log starts May 25, 2025 15:00 UTC, so as-of reads
   * reach back to then; hourly history starts June 7, 2026 18:00 UTC; live snapshots refresh every
   * 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get Hyperliquid wallet position history
   *
   * @throws {@link HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidWalletPositionsHistory(
    request: HyperliquidPositions.GetHyperliquidWalletPositionsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositionArray, HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/wallets/{address}/positions/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        errorFactory: HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError,
      },
      options,
    );
  }
}

export namespace HyperliquidPositions {
  export type GetHyperliquidAllPositionsRequest = {
    /**
     * Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Defaults to the
     * latest committed hour.
     */
    hour?: number;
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

  export const getHyperliquidAllPositionsRequestSchema: Schema<GetHyperliquidAllPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidAllPositionsRequest>({
        hour: s.optional(s.int()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 1000),
        cursor: s.optional(s.string()),
        format: s.optional(s.lazy(() => formatSchema)),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidAllPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidAllPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidMarketPositionsRequest = {
    /** Hyperliquid perpetual symbol (e.g. BTC). */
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

  export const getHyperliquidMarketPositionsRequestSchema: Schema<GetHyperliquidMarketPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidMarketPositionsRequest>({
        symbol: s.string(),
        hour: s.optional(s.int()),
        side: s.optional(s.lazy(() => side0XarchiveHip3BuilderPerpsPositionsApiSchema)),
        minValue: s.optional(s.float64().check(s.gte(0))),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidMarketPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidMarketPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidMarketPositionsSummaryRequest = {
    /** Hyperliquid perpetual symbol (e.g. BTC). */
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

  export const getHyperliquidMarketPositionsSummaryRequestSchema: Schema<GetHyperliquidMarketPositionsSummaryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidMarketPositionsSummaryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidMarketPositionsSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidMarketPositionsSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletAccountRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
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

  export const getHyperliquidWalletAccountRequestSchema: Schema<GetHyperliquidWalletAccountRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletAccountRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletAccountHistoryRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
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

  export const getHyperliquidWalletAccountHistoryRequestSchema: Schema<GetHyperliquidWalletAccountHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletAccountHistoryRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletAccountHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletAccountHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletFundingRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
    /**
     * Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339
     * UTC string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * Exclusive end. Defaults to now. At most 31 days after `start`. Accepts Unix milliseconds or
     * an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /** Only this perpetual (e.g. BTC). */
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

  export const getHyperliquidWalletFundingRequestSchema: Schema<GetHyperliquidWalletFundingRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletFundingRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletFundingError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletFundingError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletPositionChangesRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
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
    /** Only this perpetual (e.g. BTC). */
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

  export const getHyperliquidWalletPositionChangesRequestSchema: Schema<GetHyperliquidWalletPositionChangesRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletPositionChangesRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletPositionChangesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletPositionChangesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletPositionsRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
    /**
     * As-of instant: the state after every event before it. An exact hour with a committed snapshot
     * serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and
     * clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds
     * or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    timestamp?: TimeInput;
    /** Only this perpetual (e.g. BTC). */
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

  export const getHyperliquidWalletPositionsRequestSchema: Schema<GetHyperliquidWalletPositionsRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletPositionsRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        timestamp: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHyperliquidWalletPositionsHistoryRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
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
    /** Only this perpetual (e.g. BTC). */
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

  export const getHyperliquidWalletPositionsHistoryRequestSchema: Schema<GetHyperliquidWalletPositionsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHyperliquidWalletPositionsHistoryRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHyperliquidWalletPositionsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidWalletPositionsHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
