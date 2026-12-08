import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseLiquidationArraySchema,
  type ApiResponseLiquidationArray,
} from "../models/api-response-liquidation-array.js";
import {
  apiResponseLiquidationVolumeArraySchema,
  type ApiResponseLiquidationVolumeArray,
} from "../models/api-response-liquidation-volume-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { Interval, intervalSchema } from "../models/interval.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * HIP-3 Builder Perps liquidation-related fills. Coverage is symbol-specific; verify the selected
 * market before choosing a time range.
 */
export class Hip3BuilderPerpsLiquidations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 aggregated liquidation volume
   *
   * @remarks
   * Get aggregated liquidation-related volume in time-bucketed intervals for a HIP-3 symbol.
   * total_* covers all liquidation rows; long_* and short_* are directional-family subtotals and
   * may not sum to total when upstream emits unclassified directions. Coverage is symbol-specific;
   * verify the selected market before choosing a time range.
   *
   * @returns Aggregated liquidation volume data
   *
   * @throws {@link Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3LiquidationVolume(
    request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLiquidationVolumeArray,
    Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/liquidations/{symbol}/volume"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "interval", value: request.interval, schema: s.defaulted(intervalSchema, Interval._1H) },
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
        success: { kind: "json", schema: apiResponseLiquidationVolumeArraySchema },
        errorFactory: Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 liquidation events
   *
   * @remarks
   * Get liquidation-related fills for a HIP-3 symbol. Results can include liquidated-user rows plus
   * counterparty/open-side rows. Coverage is symbol-specific; verify the selected market before
   * choosing a time range.
   *
   * @returns Liquidation events
   *
   * @throws {@link Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Liquidations(
    request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLiquidationArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/liquidations/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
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
        success: { kind: "json", schema: apiResponseLiquidationArraySchema },
        errorFactory: Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsLiquidations {
  export type GetHip3LiquidationVolumeRequest = {
    /** HIP-3 trading pair symbol (e.g., hyna:BTC, km:US500). Case-sensitive. */
    symbol: string;
    /**
     * Start timestamp. Defaults to 24 hours ago. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum buckets to return (default: 100, max: 1000). @default 100 */
    limit?: number;
    /** Aggregation interval @default Interval._1H */
    interval?: Interval;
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

  export const getHip3LiquidationVolumeRequestSchema: Schema<GetHip3LiquidationVolumeRequest> = s.lazySchema(
    () =>
      s.object<GetHip3LiquidationVolumeRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
        interval: s.defaulted(intervalSchema, Interval._1H),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetHip3LiquidationVolumeError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3LiquidationVolumeError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetHip3LiquidationsRequest = {
    /** HIP-3 trading pair symbol (e.g., hyna:BTC, km:US500). Case-sensitive. */
    symbol: string;
    /**
     * Start timestamp. Defaults to 24 hours ago. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as
     * `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page.
     */
    cursor?: string;
    /** Maximum records to return (default: 100, max: 1000). @default 100 */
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

  export const getHip3LiquidationsRequestSchema: Schema<GetHip3LiquidationsRequest> = s.lazySchema(() =>
    s.object<GetHip3LiquidationsRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 100),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3LiquidationsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3LiquidationsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
