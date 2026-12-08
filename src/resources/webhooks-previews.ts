import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseWebhookDryRunSchema,
  type ApiResponseWebhookDryRun,
} from "../models/api-response-webhook-dry-run.js";
import {
  apiResponseWebhookEstimateSchema,
  type ApiResponseWebhookEstimate,
} from "../models/api-response-webhook-estimate.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  webhookDryRunRequestInternalSchema,
  type WebhookDryRunRequest,
} from "../models/webhook-dry-run-request.js";
import {
  webhookEstimateRequestInternalSchema,
  type WebhookEstimateRequest,
} from "../models/webhook-estimate-request.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Evaluate a would-be subscription against history before creating it. Nothing is stored and no
 * delivery is sent. Available on every plan, including Free.
 */
export class WebhooksPreviews {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Dry-run a webhook subscription
   *
   * @remarks
   * Which occurrences in the last `lookback_s` seconds would this configuration have delivered? The
   * configuration is validated and normalised exactly as a create, then evaluated against recent
   * history. Nothing is stored and no delivery is sent. Available for `account.fill`,
   * `account.transfer` and `market.liquidation`; another type is refused with the list of the ones
   * that work. An address scoped type needs at least one watched wallet to report on. Authenticate
   * with an API key or a signed-in dashboard session. Available on every plan, including Free, and
   * metered like the market data it returns. At most six estimates and dry-runs a minute per
   * account, shared between the two.
   *
   * @returns Occurrences the configuration would have delivered
   *
   * @throws {@link WebhooksPreviews.DryRunWebhookSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  dryRunWebhookSubscription(
    request: WebhooksPreviews.DryRunWebhookSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookDryRun, WebhooksPreviews.DryRunWebhookSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions/dry-run"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: webhookDryRunRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookDryRunSchema },
        errorFactory: WebhooksPreviews.DryRunWebhookSubscriptionError,
      },
      options,
    );
  }

  /**
   * Estimate a webhook subscription
   *
   * @remarks
   * How often would this configuration have fired over the last `lookback_days`? Returns the total,
   * a count per day of the window, the median and busiest day, the distribution of the event's
   * primary metric, a ladder of what the daily rate would be at other thresholds, and a sample of
   * real matches, so a threshold can be chosen against history rather than guessed. The
   * configuration is validated and normalised exactly as a create. Nothing is stored and no
   * delivery is sent. Available for `account.fill`, `account.transfer`, `account.liquidated`,
   * `market.liquidation`, `market.pga_payment`, `hip4.settlement`, `market.liquidation_burst`,
   * `market.oi_delta`, `oracle.jump` and `market.funding_flip`; another type is refused with the
   * list of the ones that work. An address scoped type needs at least one watched wallet to report
   * on. Authenticate with an API key or a signed-in dashboard session. Available on every plan,
   * including Free, and metered like the market data it returns. At most six estimates and dry-runs
   * a minute per account, shared between the two.
   *
   * @returns How often the configuration would have fired
   *
   * @throws {@link WebhooksPreviews.EstimateWebhookSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  estimateWebhookSubscription(
    request: WebhooksPreviews.EstimateWebhookSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookEstimate, WebhooksPreviews.EstimateWebhookSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions/estimate"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: webhookEstimateRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookEstimateSchema },
        errorFactory: WebhooksPreviews.EstimateWebhookSubscriptionError,
      },
      options,
    );
  }
}

export namespace WebhooksPreviews {
  export type DryRunWebhookSubscriptionRequest = {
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
    body: WebhookDryRunRequest;
  };

  export class DryRunWebhookSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DryRunWebhookSubscriptionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 504, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type EstimateWebhookSubscriptionRequest = {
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
    body: WebhookEstimateRequest;
  };

  export class EstimateWebhookSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<EstimateWebhookSubscriptionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
