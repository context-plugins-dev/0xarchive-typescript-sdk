import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { coverageResponseSchema, type CoverageResponse } from "../models/coverage-response.js";
import { errorSchema, type Error } from "../models/error.js";
import { healthResponseSchema, type HealthResponse } from "../models/health-response.js";
import { statsResponseSchema, type StatsResponse } from "../models/stats-response.js";
import { symbolsResponseInternalSchema, type SymbolsResponse } from "../models/symbols-response.js";
import type { Servers } from "../servers.js";

/**
 * Health checks and system status
 */
export class System {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get public coverage status
   *
   * @remarks
   * Get the public coverage summary used by status and discovery surfaces. Response is cached by
   * the API for five minutes. This no-auth public utility route reuses the data-quality coverage
   * shape and is not a legacy alias.
   *
   * @returns Public coverage status
   *
   * @throws {@link System.GetPublicCoverageStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPublicCoverageStatus(
    options?: RequestOptions,
  ): ApiPromise<CoverageResponse, System.GetPublicCoverageStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/status/coverage"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: coverageResponseSchema },
        errorFactory: System.GetPublicCoverageStatusError,
      },
      options,
    );
  }

  /**
   * Get public API stats
   *
   * @remarks
   * Get lightweight public statistics used by website/product surfaces. This is a no-auth public
   * utility route, not a legacy alias.
   *
   * @returns Public statistics
   *
   * @throws {@link System.GetPublicStatsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPublicStats(options?: RequestOptions): ApiPromise<StatsResponse, System.GetPublicStatsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/stats"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: statsResponseSchema },
        errorFactory: System.GetPublicStatsError,
      },
      options,
    );
  }

  /**
   * Health check
   *
   * @remarks
   * Check API health status. No authentication required.
   *
   * @returns API is healthy
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  healthCheck(options?: RequestOptions): ApiPromise<HealthResponse, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/health"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: healthResponseSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List public symbols
   *
   * @remarks
   * List the public market symbol universe across supported 0xArchive venue families. This no-auth
   * feed powers website discovery and can be used before choosing a venue-specific route. It is a
   * public utility route, not a legacy alias.
   *
   * @returns Public symbol universe
   *
   * @throws {@link System.ListSymbolsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSymbols(options?: RequestOptions): ApiPromise<SymbolsResponse, System.ListSymbolsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/symbols"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: symbolsResponseInternalSchema },
        errorFactory: System.ListSymbolsError,
      },
      options,
    );
  }
}

export namespace System {
  export class GetPublicCoverageStatusError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetPublicCoverageStatusError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class GetPublicStatsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetPublicStatsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class ListSymbolsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListSymbolsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
