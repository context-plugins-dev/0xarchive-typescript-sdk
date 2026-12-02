import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseBreadthSnapshotArrayInternalSchema,
  type ApiResponseBreadthSnapshotArray,
} from "../models/api-response-breadth-snapshot-array.js";
import {
  apiResponseBreadthSnapshotInternalSchema,
  type ApiResponseBreadthSnapshot,
} from "../models/api-response-breadth-snapshot.js";
import { errorSchema, type Error } from "../models/error.js";
import { intervalSchema, type Interval } from "../models/interval.js";
import type { Servers } from "../servers.js";

/**
 * HIP-3 market breadth snapshots: percentage of eligible instruments trading above their current
 * UTC-session VWAP.
 */
export class Hip3BuilderPerpsBreadth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 breadth above session VWAP history
   *
   * @remarks
   * Get historical aggregate HIP-3 breadth snapshots. Each row reports the percentage of eligible
   * instruments above their current UTC-session VWAP and its auditable counts. Eligibility excludes
   * instruments with no session volume or a last completed candle older than 5 minutes, so coverage
   * varies by market hours. `start` and `end` are Unix timestamps in milliseconds and default to
   * the last 24 hours. The optional `interval` downsamples by selecting the last stored snapshot in
   * each bucket; percentages are never averaged because the denominator can vary. The optional
   * `cursor` is an epoch-millisecond timestamp from `meta.next_cursor` and is exclusive. Snapshots
   * are written every minute. Data collection begins August 28, 2026.
   *
   * @returns Historical HIP-3 breadth snapshots
   *
   * @throws {@link Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3BreadthAboveVwap(
    request: Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseBreadthSnapshotArray, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/breadth/above-vwap"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "interval", value: request.interval, schema: s.optional(s.lazy(() => intervalSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseBreadthSnapshotArrayInternalSchema },
        errorFactory: Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError,
      },
      options,
    );
  }

  /**
   * Get current HIP-3 breadth above session VWAP
   *
   * @remarks
   * Get the latest aggregate percentage of eligible HIP-3 instruments trading above their current
   * UTC-session VWAP. Each instrument contributes one vote; VWAP uses candle quote volume divided
   * by base volume and compares the last completed 1-minute candle close. The session resets at
   * 00:00 UTC. Instruments with no session volume or a last completed candle older than 5 minutes
   * are excluded, so coverage varies by market hours. `value_pct` is null when no instruments are
   * eligible, never 0. This route is aggregate-only and does not expose per-symbol VWAPs. Snapshots
   * are written every minute. Data collection begins August 28, 2026.
   *
   * @returns Current HIP-3 breadth snapshot
   *
   * @throws {@link Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3BreadthAboveVwapCurrent(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseBreadthSnapshot, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/breadth/above-vwap/current"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseBreadthSnapshotInternalSchema },
        errorFactory: Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsBreadth {
  export type GetHip3BreadthAboveVwapRequest = {
    /** Start timestamp in Unix milliseconds. Defaults to 24h ago. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /**
     * Cursor timestamp in Unix milliseconds. Pass `meta.next_cursor` from the prior response;
     * results after this timestamp are returned.
     */
    cursor?: string;
    /** Maximum number of snapshots (default: 100, max: 1000). @default 100 */
    limit?: number;
    /**
     * Optional aggregation interval. Downsampled intervals select the last stored snapshot in each
     * bucket; percentages are never averaged.
     */
    interval?: Interval;
  };

  export const getHip3BreadthAboveVwapRequestSchema: Schema<GetHip3BreadthAboveVwapRequest> = s.lazySchema(
    () =>
      s.object<GetHip3BreadthAboveVwapRequest>({
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.optional(s.lazy(() => intervalSchema)),
      }),
  );

  export class GetHip3BreadthAboveVwapError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3BreadthAboveVwapError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class GetHip3BreadthAboveVwapCurrentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3BreadthAboveVwapCurrentError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
