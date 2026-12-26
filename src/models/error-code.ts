import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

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
export const ErrorCode = {
  InvalidParameter: "invalid_parameter",
  InvalidSymbol: "invalid_symbol",
  InvalidInterval: "invalid_interval",
  InvalidCursor: "invalid_cursor",
  InvalidTimeRange: "invalid_time_range",
  RangeBeforeCoverage: "range_before_coverage",
  HistoricalRangeExceeded: "historical_range_exceeded",
  HistoricalDepthExceeded: "historical_depth_exceeded",
  UnsupportedForVenue: "unsupported_for_venue",
  RouteNotFound: "route_not_found",
  NotFound: "not_found",
  Unauthorized: "unauthorized",
  Forbidden: "forbidden",
  InsufficientCredits: "insufficient_credits",
  RateLimited: "rate_limited",
  Conflict: "conflict",
  UpstreamUnavailable: "upstream_unavailable",
  InternalError: "internal_error",
  EndpointUnsupported: "endpoint_unsupported",
  SlowConsumer: "slow_consumer",
  PositionsUnavailable: "positions_unavailable",
  ReconstructionUnavailable: "reconstruction_unavailable",
  SnapshotAdvanced: "snapshot_advanced",
  PaginationUnavailable: "pagination_unavailable",
  ApiKeyLimitReached: "api_key_limit_reached",
  WalletRequiresPlan: "wallet_requires_plan",
  WalletAccountRequired: "wallet_account_required",
  WalletFreeSignupRetired: "wallet_free_signup_retired",
  AccountDisabled: "account_disabled",
  OauthNotPermitted: "oauth_not_permitted",
  InsufficientScope: "insufficient_scope",
  InvalidQueryParams: "invalid_query_params",
  InvalidPathParams: "invalid_path_params",
  HistoryWindowExceeded: "history_window_exceeded",
  RequestRangeExceeded: "request_range_exceeded",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
