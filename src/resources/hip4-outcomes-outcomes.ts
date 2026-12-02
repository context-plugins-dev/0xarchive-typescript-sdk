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
import { errorSchema, type Error } from "../models/error.js";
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
        headers: [],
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
        headers: [],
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
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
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
  };

  export class GetHip4OutcomeError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OutcomeError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip4OutcomeBySlugRequest = {
    /** HIP-4 outcome or side slug. */
    slug: string;
  };

  export class GetHip4OutcomeBySlugError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4OutcomeBySlugError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListHip4OutcomesRequest = {
    /** Filter by settlement status. Omit to return both live and settled outcomes. */
    isSettled?: boolean;
    /** Cursor for pagination (use the value from previous response's `next_cursor`) */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const listHip4OutcomesRequestSchema: Schema<ListHip4OutcomesRequest> = s.lazySchema(() =>
    s.object<ListHip4OutcomesRequest>({
      isSettled: s.optional(s.boolean()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class ListHip4OutcomesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHip4OutcomesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
