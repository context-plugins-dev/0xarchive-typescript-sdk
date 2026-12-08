import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseHip4OutcomeAggregateArraySchema,
  type ApiResponseHip4OutcomeAggregateArray,
} from "../models/api-response-hip4-outcome-aggregate-array.js";
import {
  apiResponseHip4OutcomeAggregateSchema,
  type ApiResponseHip4OutcomeAggregate,
} from "../models/api-response-hip4-outcome-aggregate.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * HIP-4 outcome market discovery (one row per outcome, both sides combined). Use these to enumerate
 * live and settled binary outcome markets. Data from May 2026.
 */
export class Hip4OutcomesOutcomes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 outcome detail
   *
   * @remarks
   * Get a single HIP-4 outcome by `outcome_id`. Response uses `Hip4OutcomeAggregate` WITH
   * `aggregated_oi` populated: latest both-sides OI snapshot including
   * `outcome_display_open_interest_contracts` (sum of side0 + side1), `paired_set_supply_contracts`
   * (paired-set notional), and `side_supply_parity` (whether side0 == side1 within tolerance).
   * Currency is always `USDH`. Data available from May 2026.
   *
   * @returns HIP-4 outcome detail (with `aggregated_oi`)
   *
   * @throws {@link Hip4OutcomesOutcomes.GetHip4OutcomeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Outcome(
    request: Hip4OutcomesOutcomes.GetHip4OutcomeRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/outcomes/{outcome_id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "outcome_id", value: request.outcomeId, schema: s.int() }],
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
        success: { kind: "json", schema: apiResponseHip4OutcomeAggregateSchema },
        errorFactory: Hip4OutcomesOutcomes.GetHip4OutcomeError,
      },
      options,
    );
  }

  /**
   * Get HIP-4 outcome by slug
   *
   * @remarks
   * Look up a HIP-4 outcome aggregate by synthesized outcome slug or side slug, for example
   * `btc-above-78213-may-04-0600` or `btc-above-78213-yes-may-04-0600`. Returns the same aggregate
   * shape as `/outcomes/{outcome_id}` with `aggregated_oi` populated when available.
   *
   * @returns HIP-4 outcome aggregate
   *
   * @throws {@link Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4OutcomeBySlug(
    request: Hip4OutcomesOutcomes.GetHip4OutcomeBySlugRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/outcomes/by-slug/{slug}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "slug", value: request.slug, schema: s.string() }],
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
        success: { kind: "json", schema: apiResponseHip4OutcomeAggregateSchema },
        errorFactory: Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError,
      },
      options,
    );
  }

  /**
   * List HIP-4 outcomes
   *
   * @remarks
   * List HIP-4 outcome markets (one row per outcome, both sides combined). Optional `is_settled`
   * filter. Cursor pagination. Response uses `Hip4OutcomeAggregate` and OMITS the `aggregated_oi`
   * field. Use `/outcomes/{outcome_id}` to fetch a single outcome with `aggregated_oi` populated.
   * Data available from May 2026.
   *
   * @returns List of HIP-4 outcomes (without `aggregated_oi`)
   *
   * @throws {@link Hip4OutcomesOutcomes.ListHip4OutcomesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHip4Outcomes(
    request: Hip4OutcomesOutcomes.ListHip4OutcomesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4OutcomeAggregateArray, Hip4OutcomesOutcomes.ListHip4OutcomesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/outcomes"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "is_settled", value: request.isSettled, schema: s.optional(s.boolean()) },
          { name: "slug", value: request.slug, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiResponseHip4OutcomeAggregateArraySchema },
        errorFactory: Hip4OutcomesOutcomes.ListHip4OutcomesError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesOutcomes {
  export type GetHip4OutcomeRequest = {
    /**
     * Numeric outcome ID (integer >= 0). Each outcome has two sides: side 0 (Yes) and side 1 (No).
     */
    outcomeId: number;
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

  export class GetHip4OutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OutcomeError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip4OutcomeBySlugRequest = {
    /** HIP-4 outcome or side slug. */
    slug: string;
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

  export class GetHip4OutcomeBySlugError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OutcomeBySlugError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ListHip4OutcomesRequest = {
    /** Filter by settlement status. Omit to return both live and settled outcomes. */
    isSettled?: boolean;
    /**
     * Return only the outcome whose per-outcome or per-side slug matches (a list of at most one).
     * ASCII, 1 to 200 characters. Combines with `is_settled`.
     */
    slug?: string;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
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

  export const listHip4OutcomesRequestSchema: Schema<ListHip4OutcomesRequest> = s.lazySchema(() =>
    s.object<ListHip4OutcomesRequest>({
      isSettled: s.optional(s.boolean()),
      slug: s.optional(s.string().check(s.maxLength(200))),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class ListHip4OutcomesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHip4OutcomesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
