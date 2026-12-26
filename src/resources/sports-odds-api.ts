import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { linesSchema, type Lines } from "../models/lines.js";
import { marketSchema, type Market } from "../models/market.js";
import { Outcomes, outcomesSchema } from "../models/outcomes.js";
import {
  sportsCoverageResponseSchema,
  type SportsCoverageResponse,
} from "../models/sports-coverage-response.js";
import { sportsEventResponseSchema, type SportsEventResponse } from "../models/sports-event-response.js";
import { sportsEventsResponseSchema, type SportsEventsResponse } from "../models/sports-events-response.js";
import {
  sportsLeaguesResponseSchema,
  type SportsLeaguesResponse,
} from "../models/sports-leagues-response.js";
import {
  sportsOddsHistoryResponseSchema,
  type SportsOddsHistoryResponse,
} from "../models/sports-odds-history-response.js";
import { sportsOddsResponseSchema, type SportsOddsResponse } from "../models/sports-odds-response.js";
import { sportsVenuesResponseSchema, type SportsVenuesResponse } from "../models/sports-venues-response.js";
import { statusWithoutUnknownSchema, type StatusWithoutUnknown } from "../models/status-without-unknown.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Main-line sports odds (moneyline, spread and total) for canonical events matched across venues,
 * with each venue's own price, its implied probability, decimal and American odds, and the
 * fee-adjusted price. Current state, the state at an instant, and every recorded change over a
 * window. Every plan, Free included.
 */
export class SportsOddsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Sports odds coverage
   *
   * @remarks
   * Each venue's first served instant and the coverage gaps in a window: intervals when its prices
   * were not collected (`not_collected`) or were collected with a known loss (`incomplete`). Gaps
   * shorter than 5 minutes are not listed. The window must fit your plan's history window and
   * per-request span (403 `historical_depth_exceeded` or `historical_range_exceeded`).
   *
   * @returns Coverage per venue
   *
   * @throws {@link SportsOddsApi.GetSportsCoverageError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSportsCoverage(
    request: SportsOddsApi.GetSportsCoverageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SportsCoverageResponse, SportsOddsApi.GetSportsCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/coverage"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "venues", value: request.venues, schema: s.optional(s.string()) },
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        success: { kind: "json", schema: sportsCoverageResponseSchema },
        errorFactory: SportsOddsApi.GetSportsCoverageError,
      },
      options,
    );
  }

  /**
   * Get a sports event
   *
   * @remarks
   * One event: its teams, scheduled start and status, each venue listing matched to it (title,
   * participants, the venue's own start and status, match method and confidence), and the current
   * main lines of every market on every venue (`odds`). `meta.event_id` names the event. A merged
   * event answers 404 `not_found` with `merged_into`, the id to use.
   *
   * @returns The event
   *
   * @throws {@link SportsOddsApi.GetSportsEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSportsEvent(
    request: SportsOddsApi.GetSportsEventRequest,
    options?: RequestOptions,
  ): ApiPromise<SportsEventResponse, SportsOddsApi.GetSportsEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/events/{event_id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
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
        success: { kind: "json", schema: sportsEventResponseSchema },
        errorFactory: SportsOddsApi.GetSportsEventError,
      },
      options,
    );
  }

  /**
   * Get sports odds
   *
   * @remarks
   * Each venue's prices for the event now, or at `timestamp`: per market and line, each outcome's
   * takeable price as the venue quotes it (`price_native`, `price_format`) with its implied
   * probability, decimal and American odds, the exchange bid where there is one, and `fee_adjusted`
   * with its `basis` (`published` or `assumed`). Fees are applied when you read, from the schedule
   * in force at the price's time. `time` is the venue's (or the chain's) time of the price, null
   * when the venue gives none; `observed_at` is when it was received. A venue that was not
   * collecting at the instant has `collected: false` and no prices, and `meta.notice` says why.
   * Spread lines are keyed by the home team's handicap. By default only each market's main line: a
   * book's line, or on a contract ladder the rung whose home (spread) or over (total) probability
   * is nearest 0.5; `lines=all` returns every line with `main` set. The state at an instant holds
   * only prices we had received by then (`observed_at`): a price the venue stamped before the
   * instant but that reached us after it is not in that state, so a backtest never sees a price
   * early. HIP-4 states are on the chain's clock and name their block: `last_block_number` with
   * that block's `block_time` (null when the state is the stored snapshot's own block). A
   * `timestamp` must be inside your plan's history window (403 `historical_depth_exceeded`). A
   * merged event answers 404 `not_found` with `merged_into`, the id to use.
   *
   * @returns Odds per venue
   *
   * @throws {@link SportsOddsApi.GetSportsOddsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSportsOdds(
    request: SportsOddsApi.GetSportsOddsRequest,
    options?: RequestOptions,
  ): ApiPromise<SportsOddsResponse, SportsOddsApi.GetSportsOddsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/odds/{event_id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
        query: [
          { name: "market", value: request.market, schema: s.optional(s.lazy(() => marketSchema)) },
          { name: "venues", value: request.venues, schema: s.optional(s.string()) },
          { name: "lines", value: request.lines, schema: s.optional(s.lazy(() => linesSchema)) },
          {
            name: "outcomes",
            value: request.outcomes,
            schema: s.defaulted(outcomesSchema, Outcomes.Canonical),
          },
          { name: "timestamp", value: request.timestamp, schema: s.optional(s.lazy(() => timeInputSchema)) },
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
        success: { kind: "json", schema: sportsOddsResponseSchema },
        errorFactory: SportsOddsApi.GetSportsOddsError,
      },
      options,
    );
  }

  /**
   * Get sports odds history
   *
   * @remarks
   * Every recorded change of every outcome's price, status or line over a window, across venues, in
   * time order (then venue, market, outcome). HIP-4 and Polymarket are recorded at every update;
   * Kalshi and Polymarket US are polled over REST, about once a minute while a game is live or
   * close to its start and about every 10 minutes otherwise, so their rows are the changes each
   * poll found. Each row is the outcome's full state after the change (`kind` is `new`, `change` or
   * `removed`). Cursor paged. Coverage gaps overlapping the window are named in `meta.notice`.
   * Every line of a market is returned (on a contract ladder, every rung); filter by `market` and
   * pick the line you need from `line`. `time` is the venue's (or the chain's) clock and
   * `observed_at` our receipt; to replay what was knowable at each moment, order by `observed_at`
   * where it is set. The window must fit your plan's history window and per-request span (403
   * `historical_depth_exceeded` or `historical_range_exceeded`). Billed by rows: 1 credit per 1,000
   * rows, at least 1.
   *
   * @returns Changes
   *
   * @throws {@link SportsOddsApi.GetSportsOddsHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSportsOddsHistory(
    request: SportsOddsApi.GetSportsOddsHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<SportsOddsHistoryResponse, SportsOddsApi.GetSportsOddsHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/odds/{event_id}/history"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
        query: [
          { name: "market", value: request.market, schema: s.optional(s.lazy(() => marketSchema)) },
          { name: "venues", value: request.venues, schema: s.optional(s.string()) },
          {
            name: "outcomes",
            value: request.outcomes,
            schema: s.defaulted(outcomesSchema, Outcomes.Canonical),
          },
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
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
        success: { kind: "json", schema: sportsOddsHistoryResponseSchema },
        errorFactory: SportsOddsApi.GetSportsOddsHistoryError,
      },
      options,
    );
  }

  /**
   * List sports events
   *
   * @remarks
   * Canonical events (games) by scheduled start, each with the venue listings matched to it and the
   * match method and confidence. Only events at least one served venue lists. Cursor paged; ordered
   * by scheduled start, then event id. The window is on scheduled start and must fit your plan's
   * history window and per-request span (403 `historical_depth_exceeded` or
   * `historical_range_exceeded`).
   *
   * @returns Events
   *
   * @throws {@link SportsOddsApi.ListSportsEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSportsEvents(
    request: SportsOddsApi.ListSportsEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SportsEventsResponse, SportsOddsApi.ListSportsEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/events"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "league", value: request.league, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusWithoutUnknownSchema)),
          },
          { name: "venue", value: request.venue, schema: s.optional(s.string()) },
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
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
        success: { kind: "json", schema: sportsEventsResponseSchema },
        errorFactory: SportsOddsApi.ListSportsEventsError,
      },
      options,
    );
  }

  /**
   * List sports leagues
   *
   * @remarks
   * Leagues that at least one served venue lists, with those venues.
   *
   * @returns Leagues
   *
   * @throws {@link SportsOddsApi.ListSportsLeaguesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSportsLeagues(
    request: SportsOddsApi.ListSportsLeaguesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SportsLeaguesResponse, SportsOddsApi.ListSportsLeaguesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/leagues"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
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
        success: { kind: "json", schema: sportsLeaguesResponseSchema },
        errorFactory: SportsOddsApi.ListSportsLeaguesError,
      },
      options,
    );
  }

  /**
   * List sports venues
   *
   * @remarks
   * The venues served: kind, price format, which clock their prices carry, whether they quote a
   * bid, their fee schedule and the first instant they are served (`available_from`, null until
   * measured).
   *
   * @returns Venues
   *
   * @throws {@link SportsOddsApi.ListSportsVenuesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSportsVenues(
    request: SportsOddsApi.ListSportsVenuesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SportsVenuesResponse, SportsOddsApi.ListSportsVenuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sports/venues"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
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
        success: { kind: "json", schema: sportsVenuesResponseSchema },
        errorFactory: SportsOddsApi.ListSportsVenuesError,
      },
      options,
    );
  }
}

export namespace SportsOddsApi {
  export type GetSportsCoverageRequest = {
    /** Comma-separated venue slugs from `/v1/sports/venues`. Default: every venue served. */
    venues?: string;
    /** Window start (Unix ms or RFC 3339). Default: 30 days before `end`. */
    start?: TimeInput;
    /** Window end (Unix ms or RFC 3339). Default: now. */
    end?: TimeInput;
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

  export class GetSportsCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSportsCoverageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetSportsEventRequest = {
    /** Canonical sports event id (UUID), from `/v1/sports/events`. */
    eventId: string;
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

  export class GetSportsEventError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSportsEventError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetSportsOddsRequest = {
    /** Canonical sports event id (UUID), from `/v1/sports/events`. */
    eventId: string;
    /** Only this market: `moneyline` (2-way and 3-way game winner), `spread` or `total`. */
    market?: Market;
    /** Comma-separated venue slugs from `/v1/sports/venues`. Default: every venue served. */
    venues?: string;
    /**
     * `main` (default): each market's main line only; `all`: every line, each marked `main` or not.
     */
    lines?: Lines;
    /**
     * `canonical` (default): only outcomes on a canonical line. `all`: also the outcomes that are
     * not (the NO side of a moneyline, of a 3-way market, or at a line that can push), in
     * `other_outcomes` on the odds route and as rows on the history route.
     *
     * @default Outcomes.Canonical
     */
    outcomes?: Outcomes;
    /**
     * The instant (Unix ms or RFC 3339). Default: now. A time more than 60 seconds after the
     * server's clock is refused with `invalid_time_range`; within that, it reads as now.
     */
    timestamp?: TimeInput;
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

  export class GetSportsOddsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSportsOddsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetSportsOddsHistoryRequest = {
    /** Canonical sports event id (UUID), from `/v1/sports/events`. */
    eventId: string;
    /** Only this market: `moneyline` (2-way and 3-way game winner), `spread` or `total`. */
    market?: Market;
    /** Comma-separated venue slugs from `/v1/sports/venues`. Default: every venue served. */
    venues?: string;
    /**
     * `canonical` (default): only outcomes on a canonical line. `all`: also the outcomes that are
     * not (the NO side of a moneyline, of a 3-way market, or at a line that can push), in
     * `other_outcomes` on the odds route and as rows on the history route.
     *
     * @default Outcomes.Canonical
     */
    outcomes?: Outcomes;
    /** Window start (Unix ms or RFC 3339). Default: 24 hours before `end`. */
    start?: TimeInput;
    /** Window end (Unix ms or RFC 3339). Default: now. */
    end?: TimeInput;
    /**
     * Opaque cursor: `meta.next_cursor` of the previous page, passed back unchanged with the same
     * filters.
     */
    cursor?: string;
    /** Results per page (default 1000, max 5000). A larger value is read as 5000. @default 1000 */
    limit?: number;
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

  export const getSportsOddsHistoryRequestSchema: Schema<GetSportsOddsHistoryRequest> = s.lazySchema(() =>
    s.object<GetSportsOddsHistoryRequest>({
      eventId: s.string(),
      market: s.optional(s.lazy(() => marketSchema)),
      venues: s.optional(s.string()),
      outcomes: s.defaulted(outcomesSchema, Outcomes.Canonical),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 1000),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetSportsOddsHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSportsOddsHistoryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ListSportsEventsRequest = {
    /** League id from `/v1/sports/leagues` (e.g. `nfl`). */
    league?: string;
    /** Event status. */
    status?: StatusWithoutUnknown;
    /**
     * Only events at least one of these venues lists: one slug from `/v1/sports/venues`, or several
     * comma separated. Every venue that lists a returned event is still shown on it.
     */
    venue?: string;
    /** Earliest scheduled start (Unix ms or RFC 3339). Default: 24 hours ago. */
    start?: TimeInput;
    /** Latest scheduled start (Unix ms or RFC 3339). Default: 8 days after `start`. */
    end?: TimeInput;
    /**
     * Opaque cursor: `meta.next_cursor` of the previous page, passed back unchanged with the same
     * filters.
     */
    cursor?: string;
    /** Results per page (default 100, max 1000). A larger value is read as 1000. @default 100 */
    limit?: number;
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

  export const listSportsEventsRequestSchema: Schema<ListSportsEventsRequest> = s.lazySchema(() =>
    s.object<ListSportsEventsRequest>({
      league: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusWithoutUnknownSchema)),
      venue: s.optional(s.string()),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class ListSportsEventsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSportsEventsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ListSportsLeaguesRequest = {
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

  export class ListSportsLeaguesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSportsLeaguesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ListSportsVenuesRequest = {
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

  export class ListSportsVenuesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSportsVenuesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
