import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponsePositioningArraySchema,
  type ApiResponsePositioningArray,
} from "../models/api-response-positioning-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  windowGetHip3PositioningSchema,
  type WindowGetHip3Positioning,
} from "../models/window-get-hip3-positioning.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Every active HIP-3 perp over a trailing window in one response: open interest change, taker flow,
 * liquidations and typical moves. Build, Pro, Scale and Enterprise plans.
 */
export class Hip3BuilderPerpsPositioning {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 positioning
   *
   * @remarks
   * Get every HIP-3 perp with open interest in the last hour over a trailing window in one
   * response: open interest and mark at the window's start and end, taker buy and sell notional,
   * long and short liquidations, and the market's typical move over windows of the same length, so
   * HIP-3 markets can be ranked or grouped by positioning without a history read per market.
   * Included with the Build, Pro, Scale and Enterprise plans. A key on another plan receives 403
   * `forbidden` naming the dataset, the plans that include it and where to upgrade, and is not
   * charged.
   *
   * **Window:** `window` is required: `1h`, `4h` or `24h`. The window is `[window_start,
   * window_end)` and ends at the newest 5-minute boundary at least 4 minutes old; `meta.as_of`
   * names it. Shortly after a new boundary a response can still describe the previous one while the
   * next is prepared, so compare `meta.as_of` across responses. Current window only: history is not
   * served, and every parameter other than `window` is refused with 400 `invalid_parameter` naming
   * it.
   *
   * **Records:** one per market, sorted by symbol, not paged. `oi_start` and `mark_start` are the
   * 5-minute readings of the bucket before the window, `oi_end` and `mark_end` those of its last
   * bucket; each is null, never 0, when its bucket has no reading. `typical_price`, `typical_oi`
   * and `typical_flow` are the median absolute move over every window of the same length sliding by
   * 5 minutes through the last 2,000 five-minute buckets (about 6.9 days); under 288 counted
   * windows they are null.
   *
   * If the cross-section is still being prepared, the route answers 503 `upstream_unavailable` with
   * `Retry-After`.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns One positioning record per HIP-3 perp
   *
   * @throws {@link Hip3BuilderPerpsPositioning.GetHip3PositioningError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Positioning(
    request: Hip3BuilderPerpsPositioning.GetHip3PositioningRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositioningArray, Hip3BuilderPerpsPositioning.GetHip3PositioningError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/positioning"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [{ name: "window", value: request.window, schema: windowGetHip3PositioningSchema }],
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
        success: { kind: "json", schema: apiResponsePositioningArraySchema },
        errorFactory: Hip3BuilderPerpsPositioning.GetHip3PositioningError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsPositioning {
  export type GetHip3PositioningRequest = {
    /** The trailing window. Required. */
    window: WindowGetHip3Positioning;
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

  export class GetHip3PositioningError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3PositioningError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
