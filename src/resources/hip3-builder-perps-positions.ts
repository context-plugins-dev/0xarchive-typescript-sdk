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
 * HIP-3 builder perpetual positions by wallet address, optionally scoped to one dex: current and
 * as-of positions, account summaries per dex, hourly history, the position change log, the funding
 * each position paid or received, and market-wide listings. Change log from October 13, 2025;
 * hourly history from June 7, 2026 18:00 UTC (later for some dexes); funding payments from October
 * 13, 2025 13:00 UTC; live snapshots every 5 minutes.
 */
export class Hip3BuilderPerpsPositions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get all HIP-3 positions
   *
   * @remarks
   * Every open position across all markets at one committed hourly snapshot (default: the latest),
   * for bulk loading. Each row carries `snapshot_ts`. Billed at 1 credit per 1,000 rows returned,
   * minimum 1 credit per request.
   *
   * @returns Get all HIP-3 positions
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3AllPositionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3AllPositions(
    request: Hip3BuilderPerpsPositions.GetHip3AllPositionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3AllPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/positions"),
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3AllPositionsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 market positions
   *
   * @remarks
   * Every open position in one market at the latest live snapshot, or at the committed hourly
   * snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals`
   * over the whole filtered set. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per
   * request.
   *
   * @returns Get HIP-3 market positions
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3MarketPositionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3MarketPositions(
    request: Hip3BuilderPerpsPositions.GetHip3MarketPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/positions/{symbol}"),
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3MarketPositionsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 market positions summary
   *
   * @remarks
   * Long and short counts, sizes, values, average entries, and top-10 concentration for one market.
   * Without `start` and `end`, one point at the latest live snapshot; with them, one point per
   * committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows
   * returned, minimum 1 credit per request.
   *
   * @returns Get HIP-3 market positions summary
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3MarketPositionsSummary(
    request: Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseMarketPositionsSummaryArray,
    Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/positions/{symbol}/summary"),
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 wallet account summary
   *
   * @remarks
   * Clearinghouse account summary of one wallet at the latest live snapshot: account value, margin
   * used, and position totals. HIP-3 keeps one account per dex: the response has one row per dex,
   * or one row with `dex`. Billed at 1 credit per request.
   *
   * @returns Get HIP-3 wallet account summary
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3WalletAccountError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3WalletAccount(
    request: Hip3BuilderPerpsPositions.GetHip3WalletAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/wallets/{address}/account"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [{ name: "dex", value: request.dex, schema: s.optional(s.string()) }],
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3WalletAccountError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 wallet account history
   *
   * @remarks
   * Hourly account summaries of one wallet in `[start, end)`, each with `snapshot_ts`. Takes no
   * `symbol` filter. Hourly history starts June 7, 2026 18:00 UTC. Billed at 1 credit per request.
   *
   * @returns Get HIP-3 wallet account history
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3WalletAccountHistory(
    request: Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/wallets/{address}/account/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "dex", value: request.dex, schema: s.optional(s.string()) },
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 wallet funding payments
   *
   * @remarks
   * Funding one wallet paid or received in `[start, end)` on HIP-3 dex markets: one row per
   * position per hourly settlement, ordered by timestamp, then symbol. `funding_amount` is the
   * wallet's cash flow in the market's collateral: positive when received, negative when paid. One
   * request covers at most 31 days; page through longer histories one window at a time. Funding
   * payments start October 13, 2025 13:00 UTC; an empty window before that carries
   * `meta.coverage_from` and `meta.notice`. Billed at 1 credit per 1,000 rows returned, minimum 1
   * credit per request.
   *
   * @returns Get HIP-3 wallet funding payments
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3WalletFundingError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3WalletFunding(
    request: Hip3BuilderPerpsPositions.GetHip3WalletFundingRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseFundingPaymentArray, Hip3BuilderPerpsPositions.GetHip3WalletFundingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/wallets/{address}/funding"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "dex", value: request.dex, schema: s.optional(s.string()) },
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3WalletFundingError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 wallet position changes
   *
   * @remarks
   * Position change log of one wallet in `[start, end)`: every trade, liquidation, deleverage, or
   * settlement leg with the position before and after, in timestamp order. `end` is clamped to
   * `meta.built_through`. A window too large to answer in time returns an error asking for a
   * narrower one. The change log starts October 13, 2025; hourly history starts June 7, 2026 18:00
   * UTC (later for some dexes); live snapshots refresh every 5 minutes. Billed at 1 credit per
   * 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get HIP-3 wallet position changes
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3WalletPositionChanges(
    request: Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositionChangeArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/wallets/{address}/positions/changes"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "dex", value: request.dex, schema: s.optional(s.string()) },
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 wallet positions
   *
   * @remarks
   * Open positions of one wallet: the latest live snapshot, or the state at `timestamp`. Scope to
   * one dex with `dex` to also get that dex's account summary. An empty result reports
   * `account_seen`. The change log starts October 13, 2025; hourly history starts June 7, 2026
   * 18:00 UTC (later for some dexes); live snapshots refresh every 5 minutes. Billed at 1 credit
   * per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get HIP-3 wallet positions
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3WalletPositionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3WalletPositions(
    request: Hip3BuilderPerpsPositions.GetHip3WalletPositionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWalletPositions, Hip3BuilderPerpsPositions.GetHip3WalletPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/wallets/{address}/positions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "dex", value: request.dex, schema: s.optional(s.string()) },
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3WalletPositionsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 wallet position history
   *
   * @remarks
   * Hourly position rows of one wallet in `[start, end)`, one row per open position per committed
   * hour, each with `snapshot_ts`. The change log starts October 13, 2025; hourly history starts
   * June 7, 2026 18:00 UTC (later for some dexes); live snapshots refresh every 5 minutes. Billed
   * at 1 credit per 1,000 rows returned, minimum 1 credit per request.
   *
   * @returns Get HIP-3 wallet position history
   *
   * @throws {@link Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3WalletPositionsHistory(
    request: Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositionArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/wallets/{address}/positions/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "symbol", value: request.symbol, schema: s.optional(s.string()) },
          { name: "dex", value: request.dex, schema: s.optional(s.string()) },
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
        errorFactory: Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsPositions {
  export type GetHip3AllPositionsRequest = {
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

  export const getHip3AllPositionsRequestSchema: Schema<GetHip3AllPositionsRequest> = s.lazySchema(() =>
    s.object<GetHip3AllPositionsRequest>({
      hour: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50000)), 1000),
      cursor: s.optional(s.string()),
      format: s.optional(s.lazy(() => formatSchema)),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3AllPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3AllPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3MarketPositionsRequest = {
    /** HIP-3 symbol in `dex:COIN` form (e.g. xyz:TSLA). */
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

  export const getHip3MarketPositionsRequestSchema: Schema<GetHip3MarketPositionsRequest> = s.lazySchema(() =>
    s.object<GetHip3MarketPositionsRequest>({
      symbol: s.string(),
      hour: s.optional(s.int()),
      side: s.optional(s.lazy(() => side0XarchiveHip3BuilderPerpsPositionsApiSchema)),
      minValue: s.optional(s.float64().check(s.gte(0))),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
      cursor: s.optional(s.string()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3MarketPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Declared<"errorResponse7", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3MarketPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse7", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3MarketPositionsSummaryRequest = {
    /** HIP-3 symbol in `dex:COIN` form (e.g. xyz:TSLA). */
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

  export const getHip3MarketPositionsSummaryRequestSchema: Schema<GetHip3MarketPositionsSummaryRequest> =
    s.lazySchema(() =>
      s.object<GetHip3MarketPositionsSummaryRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(2000)), 100),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHip3MarketPositionsSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3MarketPositionsSummaryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3WalletAccountRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
    /** Restrict to one HIP-3 dex (for example `xyz`). */
    dex?: string;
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

  export const getHip3WalletAccountRequestSchema: Schema<GetHip3WalletAccountRequest> = s.lazySchema(() =>
    s.object<GetHip3WalletAccountRequest>({
      address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
      dex: s.optional(s.string()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3WalletAccountError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3WalletAccountError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3WalletAccountHistoryRequest = {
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
    /** Restrict to one HIP-3 dex (for example `xyz`). */
    dex?: string;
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

  export const getHip3WalletAccountHistoryRequestSchema: Schema<GetHip3WalletAccountHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHip3WalletAccountHistoryRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        dex: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHip3WalletAccountHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3WalletAccountHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3WalletFundingRequest = {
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
    /**
     * Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are
     * set.
     */
    symbol?: string;
    /** Restrict to one HIP-3 dex (for example `xyz`). */
    dex?: string;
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

  export const getHip3WalletFundingRequestSchema: Schema<GetHip3WalletFundingRequest> = s.lazySchema(() =>
    s.object<GetHip3WalletFundingRequest>({
      address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      symbol: s.optional(s.string()),
      dex: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
      cursor: s.optional(s.string()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3WalletFundingError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3WalletFundingError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3WalletPositionChangesRequest = {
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
    /**
     * Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are
     * set.
     */
    symbol?: string;
    /** Restrict to one HIP-3 dex (for example `xyz`). */
    dex?: string;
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

  export const getHip3WalletPositionChangesRequestSchema: Schema<GetHip3WalletPositionChangesRequest> =
    s.lazySchema(() =>
      s.object<GetHip3WalletPositionChangesRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        dex: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHip3WalletPositionChangesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3WalletPositionChangesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3WalletPositionsRequest = {
    /** Wallet address: 0x followed by 40 hex characters (case-insensitive). */
    address: string;
    /**
     * As-of instant: the state after every event before it. An exact hour with a committed snapshot
     * serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and
     * clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds
     * or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`.
     */
    timestamp?: TimeInput;
    /**
     * Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are
     * set.
     */
    symbol?: string;
    /** Restrict to one HIP-3 dex (for example `xyz`). */
    dex?: string;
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

  export const getHip3WalletPositionsRequestSchema: Schema<GetHip3WalletPositionsRequest> = s.lazySchema(() =>
    s.object<GetHip3WalletPositionsRequest>({
      address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
      timestamp: s.optional(s.lazy(() => timeInputSchema)),
      symbol: s.optional(s.string()),
      dex: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
      cursor: s.optional(s.string()),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3WalletPositionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3WalletPositionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3WalletPositionsHistoryRequest = {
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
    /**
     * Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are
     * set.
     */
    symbol?: string;
    /** Restrict to one HIP-3 dex (for example `xyz`). */
    dex?: string;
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

  export const getHip3WalletPositionsHistoryRequestSchema: Schema<GetHip3WalletPositionsHistoryRequest> =
    s.lazySchema(() =>
      s.object<GetHip3WalletPositionsHistoryRequest>({
        address: s.string().check(s.pattern("^0x[0-9a-fA-F]{40}$")),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        symbol: s.optional(s.string()),
        dex: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 500),
        cursor: s.optional(s.string()),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetHip3WalletPositionsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3WalletPositionsHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
