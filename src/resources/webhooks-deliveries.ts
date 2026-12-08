import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseWebhookDeliveryArraySchema,
  type ApiResponseWebhookDeliveryArray,
} from "../models/api-response-webhook-delivery-array.js";
import {
  apiResponseWebhookRedeliverySchema,
  type ApiResponseWebhookRedelivery,
} from "../models/api-response-webhook-redelivery.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * The delivery log for an endpoint, and repeating a delivery that has already been attempted.
 */
export class WebhooksDeliveries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List deliveries for an endpoint
   *
   * @remarks
   * The endpoint's delivery log, newest first, with the event payload as sent, the attempt count,
   * the status your receiver returned and the timing of the last attempt. One event and one
   * endpoint share a single record for their whole life, so a repeat delivery rewrites that record
   * rather than adding another. Authenticate with an API key or a signed-in dashboard session.
   * Costs no credits.
   *
   * @returns The endpoint's delivery log
   *
   * @throws {@link WebhooksDeliveries.ListWebhookDeliveriesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookDeliveries(
    request: WebhooksDeliveries.ListWebhookDeliveriesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookDeliveryArray, WebhooksDeliveries.ListWebhookDeliveriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhooks/endpoints/{id}/deliveries"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) }],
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
        success: { kind: "json", schema: apiResponseWebhookDeliveryArraySchema },
        errorFactory: WebhooksDeliveries.ListWebhookDeliveriesError,
      },
      options,
    );
  }

  /**
   * Send a past delivery again
   *
   * @remarks
   * Queue a delivery that has already been attempted for another attempt. The delivery and event
   * identifiers are unchanged, so a receiver that already processed the event can deduplicate on
   * the event identifier. The record is reset in place: the retry window and the attempt counter
   * start again from now, and the previous attempt's status, error and timing are cleared, so the
   * log entry then describes the repeat rather than the original failure. If the delivery's
   * endpoint is switched off the request is refused rather than queued, because nothing would be
   * sent. A repeat delivery is a real signed delivery, so it counts against today's delivery
   * budget, and it is refused on a plan without webhook delivery or once that budget is spent.
   * Authenticate with an API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns The delivery was queued for another attempt
   *
   * @throws {@link WebhooksDeliveries.RedeliverWebhookDeliveryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  redeliverWebhookDelivery(
    request: WebhooksDeliveries.RedeliverWebhookDeliveryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookRedelivery, WebhooksDeliveries.RedeliverWebhookDeliveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/webhooks/deliveries/{id}/redeliver"),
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
        success: { kind: "json", schema: apiResponseWebhookRedeliverySchema },
        errorFactory: WebhooksDeliveries.RedeliverWebhookDeliveryError,
      },
      options,
    );
  }
}

export namespace WebhooksDeliveries {
  export type ListWebhookDeliveriesRequest = {
    /** Endpoint identifier. */
    id: string;
    /**
     * Deliveries to return, newest first. Values outside the range are clamped to it.
     *
     * @default 50
     */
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

  export const listWebhookDeliveriesRequestSchema: Schema<ListWebhookDeliveriesRequest> = s.lazySchema(() =>
    s.object<ListWebhookDeliveriesRequest>({
      id: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class ListWebhookDeliveriesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhookDeliveriesError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type RedeliverWebhookDeliveryRequest = {
    /** Delivery identifier. */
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

  export class RedeliverWebhookDeliveryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<RedeliverWebhookDeliveryError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
