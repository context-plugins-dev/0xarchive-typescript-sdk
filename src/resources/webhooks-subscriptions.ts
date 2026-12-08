import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseWebhookAckSchema,
  type ApiResponseWebhookAck,
} from "../models/api-response-webhook-ack.js";
import {
  apiResponseWebhookSubscriptionArraySchema,
  type ApiResponseWebhookSubscriptionArray,
} from "../models/api-response-webhook-subscription-array.js";
import {
  apiResponseWebhookSubscriptionResumeAllSchema,
  type ApiResponseWebhookSubscriptionResumeAll,
} from "../models/api-response-webhook-subscription-resume-all.js";
import {
  apiResponseWebhookSubscriptionResumeSchema,
  type ApiResponseWebhookSubscriptionResume,
} from "../models/api-response-webhook-subscription-resume.js";
import {
  apiResponseWebhookSubscriptionSchema,
  type ApiResponseWebhookSubscription,
} from "../models/api-response-webhook-subscription.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  webhookSubscriptionCreateRequestSchema,
  type WebhookSubscriptionCreateRequest,
} from "../models/webhook-subscription-create-request.js";
import {
  webhookSubscriptionUpdateRequestSchema,
  type WebhookSubscriptionUpdateRequest,
} from "../models/webhook-subscription-update-request.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Rules: one event type and one configuration delivered to one endpoint, including the pause state
 * a rule carries and the routes that clear it.
 */
export class WebhooksSubscriptions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a webhook subscription
   *
   * @remarks
   * Subscribe an endpoint to an event type. The configuration is checked against the event type's
   * catalog declaration before anything is stored, so an unknown key, an undeclared parameter, an
   * out of range value or a condition on a metric the event does not carry is refused rather than
   * quietly dropped. The endpoint must be one of yours. Addresses used in the configuration must
   * already be on your watched list. A plan without webhook delivery, or one already at its
   * subscription cap, is refused with the reason and the way forward. Authenticate with an API key
   * or a signed-in dashboard session. Costs no credits.
   *
   * @returns The new subscription
   *
   * @throws {@link WebhooksSubscriptions.CreateWebhookSubscriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhookSubscription(
    request: WebhooksSubscriptions.CreateWebhookSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookSubscription, WebhooksSubscriptions.CreateWebhookSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions"),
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
        body: { kind: "json", value: request.body, schema: webhookSubscriptionCreateRequestSchema },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookSubscriptionSchema },
        errorFactory: WebhooksSubscriptions.CreateWebhookSubscriptionError,
      },
      options,
    );
  }

  /**
   * Delete a webhook subscription
   *
   * @remarks
   * Remove a rule. Its endpoint and any other rule pointing at it are untouched. Authenticate with
   * an API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns The subscription was deleted
   *
   * @throws {@link WebhooksSubscriptions.DeleteWebhookSubscriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebhookSubscription(
    request: WebhooksSubscriptions.DeleteWebhookSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookAck, WebhooksSubscriptions.DeleteWebhookSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookAckSchema },
        errorFactory: WebhooksSubscriptions.DeleteWebhookSubscriptionError,
      },
      options,
    );
  }

  /**
   * List webhook subscriptions
   *
   * @remarks
   * Your rules across every endpoint, with their configuration and their pause state. A paused rule
   * also carries `pause_message`, which says why it is paused and what clears it. Authenticate with
   * an API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns Your webhook subscriptions
   *
   * @throws {@link WebhooksSubscriptions.ListWebhookSubscriptionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookSubscriptions(
    request: WebhooksSubscriptions.ListWebhookSubscriptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookSubscriptionArray, WebhooksSubscriptions.ListWebhookSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions"),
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
        success: { kind: "json", schema: apiResponseWebhookSubscriptionArraySchema },
        errorFactory: WebhooksSubscriptions.ListWebhookSubscriptionsError,
      },
      options,
    );
  }

  /**
   * Resume every paused subscription
   *
   * @remarks
   * Put every paused rule on the account back into service in one call. The daily delivery limit is
   * counted per account while the pause is written per rule, so one busy rule can pause all of
   * them; this is how an account comes back without a call per rule. Nothing is buffered while a
   * rule is paused, so the response hands back the window that was missed instead of replaying it.
   * If nothing is paused, nothing changes and the response says so. If resuming would be undone
   * within seconds, because the plan has no webhook delivery or today's budget is already spent,
   * the request is refused with the reason rather than granted and reversed. Authenticate with an
   * API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns The rules that were put back into service, and the window they missed
   *
   * @throws {@link WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeAllWebhookSubscriptions(
    request: WebhooksSubscriptions.ResumeAllWebhookSubscriptionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseWebhookSubscriptionResumeAll,
    WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions/resume"),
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookSubscriptionResumeAllSchema },
        errorFactory: WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError,
      },
      options,
    );
  }

  /**
   * Resume a paused subscription
   *
   * @remarks
   * Put one paused rule back into service. Nothing is buffered while a rule is paused, so the
   * response hands back the window that was missed, how much of it was counted and what can be
   * re-read from the REST routes, instead of replaying it. A rule that is already serving is left
   * exactly as it is, with `gap` null. If resuming would be undone within seconds, because the plan
   * has no webhook delivery or today's budget is already spent, the request is refused with the
   * reason rather than granted and reversed. Your own on and off switch is never touched by a
   * resume. Authenticate with an API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns The subscription, and the window it missed
   *
   * @throws {@link WebhooksSubscriptions.ResumeWebhookSubscriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resumeWebhookSubscription(
    request: WebhooksSubscriptions.ResumeWebhookSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookSubscriptionResume, WebhooksSubscriptions.ResumeWebhookSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions/{id}/resume"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookSubscriptionResumeSchema },
        errorFactory: WebhooksSubscriptions.ResumeWebhookSubscriptionError,
      },
      options,
    );
  }

  /**
   * Update a webhook subscription
   *
   * @remarks
   * Edit a rule in place. A configuration you send replaces the stored one and is validated exactly
   * as it was at create; `enabled` switches the rule on or off without touching its configuration.
   * A field you leave out is left alone. Authenticate with an API key or a signed-in dashboard
   * session. Costs no credits.
   *
   * @returns The updated subscription
   *
   * @throws {@link WebhooksSubscriptions.UpdateWebhookSubscriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWebhookSubscription(
    request: WebhooksSubscriptions.UpdateWebhookSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookSubscription, WebhooksSubscriptions.UpdateWebhookSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/webhooks/subscriptions/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: webhookSubscriptionUpdateRequestSchema },
      },
      {
        success: { kind: "json", schema: apiResponseWebhookSubscriptionSchema },
        errorFactory: WebhooksSubscriptions.UpdateWebhookSubscriptionError,
      },
      options,
    );
  }
}

export namespace WebhooksSubscriptions {
  export type CreateWebhookSubscriptionRequest = {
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
    body: WebhookSubscriptionCreateRequest;
  };

  export class CreateWebhookSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWebhookSubscriptionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type DeleteWebhookSubscriptionRequest = {
    /** Subscription identifier. */
    id: string;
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

  export class DeleteWebhookSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWebhookSubscriptionError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ListWebhookSubscriptionsRequest = {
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

  export class ListWebhookSubscriptionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhookSubscriptionsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ResumeAllWebhookSubscriptionsRequest = {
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

  export class ResumeAllWebhookSubscriptionsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeAllWebhookSubscriptionsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ResumeWebhookSubscriptionRequest = {
    /** Subscription identifier. */
    id: string;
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

  export class ResumeWebhookSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResumeWebhookSubscriptionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type UpdateWebhookSubscriptionRequest = {
    /** Subscription identifier. */
    id: string;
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
    body: WebhookSubscriptionUpdateRequest;
  };

  export class UpdateWebhookSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWebhookSubscriptionError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
