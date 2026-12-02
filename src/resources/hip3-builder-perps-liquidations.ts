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
import { errorSchema, type Error } from "../models/error.js";
import { Interval, intervalSchema } from "../models/interval.js";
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
          { name: "start", value: request.start, schema: s.int() },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "interval", value: request.interval, schema: s.defaulted(intervalSchema, Interval._1H) },
        ],
        headers: [],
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
          { name: "start", value: request.start, schema: s.int() },
          { name: "end", value: request.end, schema: s.optional(s.int()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
        ],
        headers: [],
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
    /** Start timestamp (Unix milliseconds) */
    start: number;
    /** End timestamp (Unix milliseconds). Defaults to now. */
    end?: number;
    /** Pagination cursor (timestamp in milliseconds) */
    cursor?: string;
    /** Maximum buckets to return (1-1000) @default 1000 */
    limit?: number;
    /** Aggregation interval @default Interval._1H */
    interval?: Interval;
  };

  export const getHip3LiquidationVolumeRequestSchema: Schema<GetHip3LiquidationVolumeRequest> = s.lazySchema(
    () =>
      s.object<GetHip3LiquidationVolumeRequest>({
        symbol: s.string(),
        start: s.int(),
        end: s.optional(s.int()),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.lte(1000)), 1000),
        interval: s.defaulted(intervalSchema, Interval._1H),
      }),
  );

  export class GetHip3LiquidationVolumeError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3LiquidationVolumeError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3LiquidationsRequest = {
    /** HIP-3 trading pair symbol (e.g., hyna:BTC, km:US500). Case-sensitive. */
    symbol: string;
    /** Start timestamp (Unix milliseconds) */
    start: number;
    /** End timestamp (Unix milliseconds). Defaults to now. */
    end?: number;
    /** Pagination cursor (format: {timestamp_ms}_{trade_id}) */
    cursor?: string;
    /** Maximum records to return (1-1000) @default 1000 */
    limit?: number;
  };

  export const getHip3LiquidationsRequestSchema: Schema<GetHip3LiquidationsRequest> = s.lazySchema(() =>
    s.object<GetHip3LiquidationsRequest>({
      symbol: s.string(),
      start: s.int(),
      end: s.optional(s.int()),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 1000),
    }),
  );

  export class GetHip3LiquidationsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3LiquidationsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
