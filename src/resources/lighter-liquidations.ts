import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseLighterLiquidationArraySchema,
  type ApiResponseLighterLiquidationArray,
} from "../models/api-response-lighter-liquidation-array.js";
import {
  apiResponseLiquidationVolumeArraySchema,
  type ApiResponseLiquidationVolumeArray,
} from "../models/api-response-liquidation-volume-array.js";
import { errorSchema, type Error } from "../models/error.js";
import { Interval, intervalSchema } from "../models/interval.js";
import type { Servers } from "../servers.js";

export class LighterLiquidations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter liquidation volume
   *
   * @remarks
   * Get aggregated Lighter liquidation volume in time-bucketed intervals. Long/short classification
   * follows Lighter liquidation trade semantics. Explicit endpoint cost is 3 credits per request.
   *
   * @returns Lighter liquidation volume buckets
   *
   * @throws {@link LighterLiquidations.GetLighterLiquidationVolumeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterLiquidationVolume(
    request: LighterLiquidations.GetLighterLiquidationVolumeRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLiquidationVolumeArray, LighterLiquidations.GetLighterLiquidationVolumeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/liquidations/{symbol}/volume"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
          { name: "interval", value: request.interval, schema: s.defaulted(intervalSchema, Interval._1H) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseLiquidationVolumeArraySchema },
        errorFactory: LighterLiquidations.GetLighterLiquidationVolumeError,
      },
      options,
    );
  }

  /**
   * Get Lighter liquidation events
   *
   * @remarks
   * Get Lighter liquidation events in a bounded time range using cursor pagination. Lighter
   * liquidations are available only from the start of live capture; no public historical backfill
   * is available before that window. Explicit endpoint cost is 3 credits per request.
   *
   * @returns Lighter liquidation events
   *
   * @throws {@link LighterLiquidations.GetLighterLiquidationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterLiquidations(
    request: LighterLiquidations.GetLighterLiquidationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterLiquidationArray, LighterLiquidations.GetLighterLiquidationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/liquidations/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.int()) },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseLighterLiquidationArraySchema },
        errorFactory: LighterLiquidations.GetLighterLiquidationsError,
      },
      options,
    );
  }
}

export namespace LighterLiquidations {
  export type GetLighterLiquidationVolumeRequest = {
    /** Lighter market symbol. */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults depend on the route family. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
    /** Aggregation interval. Defaults to 1h. @default Interval._1H */
    interval?: Interval;
  };

  export const getLighterLiquidationVolumeRequestSchema: Schema<GetLighterLiquidationVolumeRequest> =
    s.lazySchema(() =>
      s.object<GetLighterLiquidationVolumeRequest>({
        symbol: s.string(),
        start: s.optional(s.int()),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 100),
        interval: s.defaulted(intervalSchema, Interval._1H),
      }),
    );

  export class GetLighterLiquidationVolumeError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterLiquidationVolumeError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetLighterLiquidationsRequest = {
    /** Lighter market symbol. */
    symbol: string;
    /** Start timestamp in Unix milliseconds. Defaults depend on the route family. */
    start?: number;
    /** End timestamp in Unix milliseconds. Defaults to now. */
    end?: number;
    /** Cursor for pagination. Use the value from the previous response metadata. */
    cursor?: string;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const getLighterLiquidationsRequestSchema: Schema<GetLighterLiquidationsRequest> = s.lazySchema(() =>
    s.object<GetLighterLiquidationsRequest>({
      symbol: s.string(),
      start: s.optional(s.int()),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class GetLighterLiquidationsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterLiquidationsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
