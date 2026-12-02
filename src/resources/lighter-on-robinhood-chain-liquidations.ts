import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema,
  type ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi,
} from "../models/api-response-lighter-liquidation-array0-xarchive-lighter-on-robinhood-chain-liquidations-api.js";
import {
  apiResponseLighterLiquidationVolumeArraySchema,
  type ApiResponseLighterLiquidationVolumeArray,
} from "../models/api-response-lighter-liquidation-volume-array.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  Interval0XArchiveHyperliquidBreadthApi,
  interval0XArchiveHyperliquidBreadthApiSchema,
} from "../models/interval0-xarchive-hyperliquid-breadth-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain liquidation events and aggregated liquidation volume from June 26,
 * 2026 20:10:26 UTC. Rows from before live capture began on August 22, 2026 carry `source:
 * "bucket"` and an empty `raw_json`, and live-captured rows carry `source: "ws"` and the venue's
 * raw JSON. The earlier rows were backfilled from the venue's finalized export.
 */
export class LighterOnRobinhoodChainLiquidations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter on Robinhood Chain liquidation volume
   *
   * @remarks
   * Get aggregated Lighter on Robinhood Chain liquidation volume in time-bucketed intervals, from
   * June 26, 2026 20:10:26 UTC. Volume before live capture began on August 22, 2026 comes from rows
   * backfilled from the venue's finalized export. Long/short classification follows Lighter
   * liquidation trade semantics. Explicit endpoint cost is 3 credits per request.
   *
   * @returns Lighter liquidation volume buckets
   *
   * @throws {@link LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterLiquidationVolume(
    request: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLighterLiquidationVolumeArray,
    LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/liquidations/{symbol}/volume"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(
              interval0XArchiveHyperliquidBreadthApiSchema,
              Interval0XArchiveHyperliquidBreadthApi._1H,
            ),
          },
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
        success: { kind: "json", schema: apiResponseLighterLiquidationVolumeArraySchema },
        errorFactory: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError,
      },
      options,
    );
  }

  /**
   * Get Lighter on Robinhood Chain liquidation events
   *
   * @remarks
   * Get Lighter on Robinhood Chain liquidation events in a bounded time range using cursor
   * pagination. Served from June 26, 2026 20:10:26 UTC. Rows from before live capture began on
   * August 22, 2026 carry `source: "bucket"` and an empty `raw_json`, and live-captured rows carry
   * `source: "ws"` and the venue's raw JSON. The earlier rows were backfilled from the venue's
   * finalized export. Explicit endpoint cost is 3 credits per request.
   *
   * @returns Lighter liquidation events
   *
   * @throws {@link LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterLiquidations(
    request: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi,
    LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/liquidations/{symbol}"),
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
        success: {
          kind: "json",
          schema: apiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainLiquidations {
  export type GetRhLighterLiquidationVolumeRequest = {
    /**
     * Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have
     * no open interest, funding, or liquidations.
     */
    symbol: string;
    /**
     * Start timestamp. Defaults depend on the route family. Accepts Unix milliseconds or an RFC
     * 3339 UTC string such as `2026-01-01T00:00:00Z`.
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
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Aggregation interval. Defaults to 1h. @default Interval0XArchiveHyperliquidBreadthApi._1H */
    interval?: Interval0XArchiveHyperliquidBreadthApi;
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

  export const getRhLighterLiquidationVolumeRequestSchema: Schema<GetRhLighterLiquidationVolumeRequest> =
    s.lazySchema(() =>
      s.object<GetRhLighterLiquidationVolumeRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.defaulted(
          interval0XArchiveHyperliquidBreadthApiSchema,
          Interval0XArchiveHyperliquidBreadthApi._1H,
        ),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
    );

  export class GetRhLighterLiquidationVolumeError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterLiquidationVolumeError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetRhLighterLiquidationsRequest = {
    /**
     * Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have
     * no open interest, funding, or liquidations.
     */
    symbol: string;
    /**
     * Start timestamp. Defaults depend on the route family. Accepts Unix milliseconds or an RFC
     * 3339 UTC string such as `2026-01-01T00:00:00Z`.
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

  export const getRhLighterLiquidationsRequestSchema: Schema<GetRhLighterLiquidationsRequest> = s.lazySchema(
    () =>
      s.object<GetRhLighterLiquidationsRequest>({
        symbol: s.string(),
        start: s.optional(s.lazy(() => timeInputSchema)),
        end: s.optional(s.lazy(() => timeInputSchema)),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      }),
  );

  export class GetRhLighterLiquidationsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterLiquidationsError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
