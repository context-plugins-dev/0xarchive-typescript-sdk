import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { coverageResponseSchema, type CoverageResponse } from "../models/coverage-response.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  exchangeCoverageResponseSchema,
  type ExchangeCoverageResponse,
} from "../models/exchange-coverage-response.js";
import { exchangeSchema, type Exchange } from "../models/exchange.js";
import { incidentSchema, type Incident } from "../models/incident.js";
import { incidentsResponseSchema, type IncidentsResponse } from "../models/incidents-response.js";
import { latencyResponseSchema, type LatencyResponse } from "../models/latency-response.js";
import { slaResponseSchema, type SlaResponse } from "../models/sla-response.js";
import { statusOpenSchema, type StatusOpen } from "../models/status-open.js";
import { statusResponseSchema, type StatusResponse } from "../models/status-response.js";
import {
  symbolCoverageResponseSchema,
  type SymbolCoverageResponse,
} from "../models/symbol-coverage-response.js";
import type { Servers } from "../servers.js";

/**
 * Data quality monitoring: system status, coverage, incidents, latency, and SLA metrics.
 */
export class DataQuality {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get coverage summary
   *
   * @remarks
   * Get data coverage summary for supported venue families, including earliest/latest data, record
   * counts, and completeness. Note: May take 30-60 seconds on first request (results are cached
   * server-side for 5 minutes).
   *
   * @returns Coverage summary
   *
   * @throws {@link DataQuality.GetDataQualityCoverageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataQualityCoverage(
    options?: RequestOptions,
  ): ApiPromise<CoverageResponse, DataQuality.GetDataQualityCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/coverage"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: coverageResponseSchema },
        errorFactory: DataQuality.GetDataQualityCoverageError,
      },
      options,
    );
  }

  /**
   * Get system status
   *
   * @remarks
   * Get overall system health status including per-exchange and per-data-type status.
   *
   * @returns System status
   *
   * @throws {@link DataQuality.GetDataQualityStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataQualityStatus(
    options?: RequestOptions,
  ): ApiPromise<StatusResponse, DataQuality.GetDataQualityStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/status"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: statusResponseSchema },
        errorFactory: DataQuality.GetDataQualityStatusError,
      },
      options,
    );
  }

  /**
   * Get exchange coverage
   *
   * @remarks
   * Get data coverage for a specific exchange. Note: May take 30-60 seconds on first request
   * (results are cached server-side for 5 minutes).
   *
   * @returns Exchange coverage
   *
   * @throws {@link DataQuality.GetExchangeCoverageError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getExchangeCoverage(
    request: DataQuality.GetExchangeCoverageRequest,
    options?: RequestOptions,
  ): ApiPromise<ExchangeCoverageResponse, DataQuality.GetExchangeCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/coverage/{exchange}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "exchange", value: request.exchange, schema: exchangeSchema }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: exchangeCoverageResponseSchema },
        errorFactory: DataQuality.GetExchangeCoverageError,
      },
      options,
    );
  }

  /**
   * Get incident
   *
   * @remarks
   * Get a specific incident by ID.
   *
   * @returns Incident details
   *
   * @throws {@link DataQuality.GetIncidentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIncident(
    request: DataQuality.GetIncidentRequest,
    options?: RequestOptions,
  ): ApiPromise<Incident, DataQuality.GetIncidentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/incidents/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: incidentSchema },
        errorFactory: DataQuality.GetIncidentError,
      },
      options,
    );
  }

  /**
   * Get latency metrics
   *
   * @remarks
   * Get current latency metrics for supported venue families including WebSocket, REST API, and
   * data freshness.
   *
   * @returns Latency metrics
   *
   * @throws {@link DataQuality.GetLatencyMetricsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLatencyMetrics(
    options?: RequestOptions,
  ): ApiPromise<LatencyResponse, DataQuality.GetLatencyMetricsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/latency"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: latencyResponseSchema },
        errorFactory: DataQuality.GetLatencyMetricsError,
      },
      options,
    );
  }

  /**
   * Get SLA metrics
   *
   * @remarks
   * Get SLA compliance metrics for a specific month including uptime, completeness, and latency
   * targets vs actuals.
   *
   * @returns SLA metrics
   *
   * @throws {@link DataQuality.GetSlaMetricsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSlaMetrics(
    request: DataQuality.GetSlaMetricsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SlaResponse, DataQuality.GetSlaMetricsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/sla"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "year", value: request.year, schema: s.optional(s.int()) },
          { name: "month", value: request.month, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: slaResponseSchema },
        errorFactory: DataQuality.GetSlaMetricsError,
      },
      options,
    );
  }

  /**
   * Get symbol coverage with gaps
   *
   * @remarks
   * Get data coverage for a specific symbol on an exchange, including gap detection showing periods
   * where data may be missing. Supports optional `from`/`to` query params (Unix ms) to bound the
   * gap detection window (default: last 30 days). Returns empirical data cadence when sufficient
   * data is available. Historical coverage uses hour-level granularity. Note: May take 30-60
   * seconds on first request (gap detection results are cached server-side for 1 hour).
   *
   * @returns Symbol coverage with gaps
   *
   * @throws {@link DataQuality.GetSymbolCoverageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSymbolCoverage(
    request: DataQuality.GetSymbolCoverageRequest,
    options?: RequestOptions,
  ): ApiPromise<SymbolCoverageResponse, DataQuality.GetSymbolCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/coverage/{exchange}/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [
          { name: "exchange", value: request.exchange, schema: exchangeSchema },
          { name: "symbol", value: request.symbol, schema: s.string() },
        ],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.int()) },
          { name: "to", value: request.to, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: symbolCoverageResponseSchema },
        errorFactory: DataQuality.GetSymbolCoverageError,
      },
      options,
    );
  }

  /**
   * List incidents
   *
   * @remarks
   * List data quality incidents with filtering and pagination.
   *
   * @returns List of incidents
   *
   * @throws {@link DataQuality.ListIncidentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIncidents(
    request: DataQuality.ListIncidentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<IncidentsResponse, DataQuality.ListIncidentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/incidents"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusOpenSchema)) },
          { name: "exchange", value: request.exchange, schema: s.optional(s.string()) },
          { name: "since", value: request.since, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: incidentsResponseSchema },
        errorFactory: DataQuality.ListIncidentsError,
      },
      options,
    );
  }
}

export namespace DataQuality {
  export class GetDataQualityCoverageError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetDataQualityCoverageError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class GetDataQualityStatusError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetDataQualityStatusError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetExchangeCoverageRequest = {
    /** Exchange name */
    exchange: Exchange;
  };

  export class GetExchangeCoverageError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetExchangeCoverageError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetIncidentRequest = {
    /** Incident ID */
    id: string;
  };

  export class GetIncidentError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetIncidentError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class GetLatencyMetricsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetLatencyMetricsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetSlaMetricsRequest = {
    /** Year (defaults to current year) */
    year?: number;
    /** Month 1-12 (defaults to current month) */
    month?: number;
  };

  export const getSlaMetricsRequestSchema: Schema<GetSlaMetricsRequest> = s.lazySchema(() =>
    s.object<GetSlaMetricsRequest>({
      year: s.optional(s.int()),
      month: s.optional(s.int().check(s.gte(1), s.lte(12))),
    }),
  );

  export class GetSlaMetricsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetSlaMetricsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetSymbolCoverageRequest = {
    /** Exchange name */
    exchange: Exchange;
    /** Symbol name (e.g., BTC, ETH) */
    symbol: string;
    /** Start of gap detection window (Unix milliseconds). Default: now - 30 days. */
    from?: number;
    /** End of gap detection window (Unix milliseconds). Default: now. */
    to?: number;
  };

  export class GetSymbolCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSymbolCoverageError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListIncidentsRequest = {
    /** Filter by incident status */
    status?: StatusOpen;
    /** Filter by exchange */
    exchange?: string;
    /** Only show incidents starting after this timestamp (Unix ms) */
    since?: number;
    /** Maximum results per page (default: 20, max: 100) @default 20 */
    limit?: number;
    /** Pagination offset @default 0 */
    offset?: number;
  };

  export const listIncidentsRequestSchema: Schema<ListIncidentsRequest> = s.lazySchema(() =>
    s.object<ListIncidentsRequest>({
      status: s.optional(s.lazy(() => statusOpenSchema)),
      exchange: s.optional(s.string()),
      since: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(100)), 20),
      offset: s.defaulted(s.int(), 0),
    }),
  );

  export class ListIncidentsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListIncidentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
