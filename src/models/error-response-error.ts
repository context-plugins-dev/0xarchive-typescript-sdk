import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availableOnSchema, type AvailableOn } from "./available-on.js";
import { buildReachSchema, type BuildReach } from "./build-reach.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import { suggestionSchema, type Suggestion } from "./suggestion.js";

/**
 * Body of every non-2xx JSON response. `code` repeats the HTTP status, `error_code` is the stable
 * machine-readable code (see `ErrorCode`), `error` is a human-readable message, and `request_id`
 * identifies the request for support. Validation failures add `param` and, where the accepted set
 * is fixed, `valid_values`. A 404 for a datatype the venue does not offer (`unsupported_for_venue`)
 * adds `venue`, `datatype` and `available_on`; any other unknown path answers 404
 * `route_not_found`.
 */
export type ErrorResponseError = {
  /** Always `false` on an error. @default false */
  success?: false;
  /** HTTP status code. */
  code: number;
  /**
   * Stable, machine-readable error code. Branch on this value, not on the `error` text.
   *
   * **Contract codes**
   *
   * | Code | HTTP | Meaning |
   * |---|---|---|
   * | `invalid_parameter` | 400 | A parameter failed to parse or validate. `param` names it and `valid_values` lists accepted values where the set is fixed. |
   * | `invalid_symbol` | 400 | The symbol is not listed on this venue. |
   * | `invalid_interval` | 400 | The `interval` (bucket width) is not one this route accepts. |
   * | `invalid_cursor` | 400 | The `cursor` is malformed, stale, or was issued for other filters. Restart pagination without a cursor. Trades, liquidations, L2 and L4 diffs, order history and TP/SL routes currently return the first page for a malformed cursor instead. |
   * | `invalid_time_range` | 400 | `start` is after `end`, a time value could not be parsed, or an order-book `timestamp` is outside the supported range. |
   * | `range_before_coverage` | 400 | The whole requested range ends before the first instant this dataset is served from. |
   * | `historical_range_exceeded` | 403 | The requested span is longer than the plan allows in one request or replay. The SEC filings routes answer it with HTTP 400. |
   * | `historical_depth_exceeded` | 403 | The request reaches further back than the plan's history window. |
   * | `unsupported_for_venue` | 404 | The venue does not offer this datatype. The message, `datatype` and `available_on` name where it is served. |
   * | `route_not_found` | 404 | No route matches the path or method. `GET /v1/capabilities` lists the routes each venue serves. |
   * | `not_found` | 404 | The route exists but the requested resource (for example an incident, endpoint or outcome id) does not. |
   * | `unauthorized` | 401 | The API key is missing or invalid. |
   * | `forbidden` | 403 | The key is valid but not allowed to make this request, including a dataset its plan does not include: `datatype`, `required_plans` and `upgrade_url` name it. A refused request is not charged. |
   * | `insufficient_credits` | 429 | The monthly credit allowance is spent (402 on pay-per-request routes). |
   * | `rate_limited` | 429 | For request-rate limits, wait the number of seconds in `retry_after`. If all slots for the plan are in use, the API waits up to 5 seconds for a slot before returning 429. For a concurrency 429, wait `Retry-After` (or `retry_after`) seconds before retrying and keep in-flight requests at or below `max_concurrent`. The concurrency retry delay is 2 seconds. |
   * | `conflict` | 409 | The request conflicts with the current state of the resource. |
   * | `upstream_unavailable` | 503 | A dependency is unavailable or saturated. Retry shortly; the response carries `Retry-After`. |
   * | `internal_error` | 500 | An unexpected server error. Quote `request_id` when contacting support. |
   *
   * **WebSocket only** (sent in `{"type":"error"}` messages, never by REST)
   *
   * | Code | Where | Meaning |
   * |---|---|---|
   * | `endpoint_unsupported` | WebSocket | This WebSocket endpoint does not serve the channel or operation. The message names the endpoint that does. |
   * | `slow_consumer` | WebSocket | The connection fell behind a stream and messages were dropped. Re-subscribe, or restart the replay, to resynchronise. |
   *
   * **Route-specific codes**
   *
   * | Code | HTTP | Meaning |
   * |---|---|---|
   * | `positions_unavailable` | 503 | Account positions are temporarily unavailable for this venue. |
   * | `reconstruction_unavailable` | 503 | The as-of positions state for this instant cannot be reconstructed right now. |
   * | `snapshot_advanced` | 409 | A positions market cursor pinned a snapshot that has since been replaced or expired. Restart pagination. |
   * | `pagination_unavailable` | 503 | The next positions page cannot be served right now. Retry the same cursor shortly. |
   * | `api_key_limit_reached` | 403 | The account already holds the maximum number of API keys for its plan. |
   * | `wallet_requires_plan` | 402 | A wallet-authenticated key needs an active plan for this request. |
   * | `wallet_account_required` | 403 | Wallet sign-in needs an existing account linked to the wallet. |
   * | `wallet_free_signup_retired` | 410 | Free wallet sign-up is no longer offered. |
   * | `account_disabled` | 403 | The account is disabled. |
   * | `oauth_not_permitted` | 403 | This route is not available to OAuth access tokens. |
   * | `insufficient_scope` | 403 | The OAuth access token lacks the scope this route requires. |
   *
   * **Legacy names.** Requests without `0xArchive-Version: 2026-10-01` keep the four names that
   * predate the contract; with the header they receive the contract names instead.
   *
   * | Code | HTTP | Meaning |
   * |---|---|---|
   * | `invalid_query_params` | 400 | Legacy name of `invalid_parameter` (query parameter), or of `invalid_cursor` when the parameter is `cursor`, sent without the version header. |
   * | `invalid_path_params` | 400 | Legacy name of `invalid_parameter` (path parameter), sent without the version header. |
   * | `history_window_exceeded` | 403 | Legacy name of `historical_depth_exceeded`, sent without the version header. |
   * | `request_range_exceeded` | 403 | Legacy name of `historical_range_exceeded`, sent without the version header (HTTP 400 on the SEC filings routes). |
   *
   * Treat any value not listed here as a generic error of the HTTP status.
   */
  errorCode: ErrorCode;
  /** Human-readable message. Wording can change; do not parse it. */
  error: string;
  /** Unique request ID for support. */
  requestId: string;
  /** The parameter that failed validation, when one did. */
  param?: string;
  /** Accepted values of `param`, when the set is fixed. */
  validValues?: string[];
  /** `unsupported_for_venue` only: the venue the request asked. */
  venue?: string;
  /**
   * `unsupported_for_venue` and plan refusals (`forbidden`): the datatype the request asked for, as
   * `GET /v1/capabilities` names it.
   */
  datatype?: string;
  /** `unsupported_for_venue` only: the venues and routes that serve the datatype. */
  availableOn?: AvailableOn[];
  /** `insufficient_credits` only: credits used this period. */
  creditsUsed?: number;
  /** `insufficient_credits` only: the period's credit allowance. */
  creditsLimit?: number;
  /** `rate_limited` concurrency refusals only: simultaneous queries the plan allows. */
  maxConcurrent?: number;
  /** Seconds to wait before retrying a `rate_limited` response, when provided. */
  retryAfter?: number;
  /** Whether the request can be retried, when provided. Always `true` on a concurrency 429. */
  retryable?: boolean;
  /** Present when the symbol exists on another venue: where to request it instead. */
  suggestion?: Suggestion;
  /** Plan refusals (`forbidden`) only: the plans that include the datatype. */
  requiredPlans?: string[];
  /** Plan refusals (`forbidden`) only: where to change plan. */
  upgradeUrl?: string;
  buildReach?: BuildReach;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorResponseErrorProperties: s.Shape<ErrorResponseError> = {
  success: s.defaulted(s.literal(false), false),
  code: s.int(),
  errorCode: errorCodeSchema,
  error: s.string(),
  requestId: s.string(),
  param: s.optional(s.string()),
  validValues: s.optional(s.array(s.string())),
  venue: s.optional(s.string()),
  datatype: s.optional(s.string()),
  availableOn: s.optional(s.array(s.lazy(() => availableOnSchema))),
  creditsUsed: s.optional(s.int()),
  creditsLimit: s.optional(s.int()),
  maxConcurrent: s.optional(s.int()),
  retryAfter: s.optional(s.int()),
  retryable: s.optional(s.boolean()),
  suggestion: s.optional(s.lazy(() => suggestionSchema)),
  requiredPlans: s.optional(s.array(s.string())),
  upgradeUrl: s.optional(s.string()),
  buildReach: s.optional(s.lazy(() => buildReachSchema)),
  _keysMap: {
    errorCode: "error_code",
    requestId: "request_id",
    validValues: "valid_values",
    availableOn: "available_on",
    creditsUsed: "credits_used",
    creditsLimit: "credits_limit",
    maxConcurrent: "max_concurrent",
    retryAfter: "retry_after",
    requiredPlans: "required_plans",
    upgradeUrl: "upgrade_url",
    buildReach: "build_reach",
  },
};

export const errorResponseErrorInternalSchema: Schema<ErrorResponseError> = s.object<ErrorResponseError>(
  errorResponseErrorProperties,
  { additionalProperties: s.json() },
);

export const errorResponseErrorSchema: Schema<ErrorResponseError> = s.lazySchema(() =>
  s.object<ErrorResponseError>(
    {
      ...errorResponseErrorProperties,
      upgradeUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
