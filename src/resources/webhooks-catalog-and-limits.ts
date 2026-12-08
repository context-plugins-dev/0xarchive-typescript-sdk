import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseWebhookEventTypeArraySchema,
  type ApiResponseWebhookEventTypeArray,
} from "../models/api-response-webhook-event-type-array.js";
import {
  apiResponseWebhookLimitsSchema,
  type ApiResponseWebhookLimits,
} from "../models/api-response-webhook-limits.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * The served webhook event catalog and what a plan allows. Read these before creating anything: the
 * catalog is what a subscription is validated against, and the limits report is read from the same
 * place the caps are enforced from.
 */
export class WebhooksCatalogAndLimits {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get webhook plan limits and usage
   *
   * @remarks
   * What this plan allows for webhooks and what is currently in use: endpoints, subscriptions,
   * watched wallets, today's delivery budget and how many subscriptions are paused. Free has no
   * webhook delivery, so `included` is false and every cap is zero. Build allows 1 endpoint, 8
   * subscriptions, 2 watched wallets and 5,000 deliveries a day; Pro allows 4, 40, 15 and 50,000;
   * Scale allows 12, 200, 50 and 500,000; Enterprise allows 100, 2,000, 250 and deliveries without
   * a daily ceiling. The estimate and the dry-run stay available on every plan, so
   * `preview_included` is always true. The delivery budget resets on its own and a paused
   * subscription does not, which is why the paused count is reported here next to it. Authenticate
   * with an API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns Webhook plan limits and current usage
   *
   * @throws {@link WebhooksCatalogAndLimits.GetWebhookLimitsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhookLimits(
    request: WebhooksCatalogAndLimits.GetWebhookLimitsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookLimits, WebhooksCatalogAndLimits.GetWebhookLimitsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhooks/limits"),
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
        success: { kind: "json", schema: apiResponseWebhookLimitsSchema },
        errorFactory: WebhooksCatalogAndLimits.GetWebhookLimitsError,
      },
      options,
    );
  }

  /**
   * List webhook event types
   *
   * @remarks
   * Return the served event catalog: one declaration per event type, carrying its scope, covered
   * venues, accepted filters, tunable parameters, the metrics conditions may be written against,
   * the operator vocabulary for each metric type, and the smallest occurrence the type reports.
   * Subscriptions are validated against these declarations, so this is the authority on what a
   * configuration may contain. Types marked `live: false` are published but do not yet accept
   * subscriptions. Authenticate with an API key or a signed-in dashboard session. Costs no credits.
   *
   * @returns The served webhook event catalog
   *
   * @throws {@link WebhooksCatalogAndLimits.ListWebhookEventTypesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookEventTypes(
    request: WebhooksCatalogAndLimits.ListWebhookEventTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseWebhookEventTypeArray, WebhooksCatalogAndLimits.ListWebhookEventTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/webhooks/event-types"),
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
        success: { kind: "json", schema: apiResponseWebhookEventTypeArraySchema },
        errorFactory: WebhooksCatalogAndLimits.ListWebhookEventTypesError,
      },
      options,
    );
  }
}

export namespace WebhooksCatalogAndLimits {
  export type GetWebhookLimitsRequest = {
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

  export class GetWebhookLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWebhookLimitsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type ListWebhookEventTypesRequest = {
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

  export class ListWebhookEventTypesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebhookEventTypesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
