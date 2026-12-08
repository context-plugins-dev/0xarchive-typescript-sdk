import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponsePositionsFreshnessArraySchema,
  type ApiResponsePositionsFreshnessArray,
} from "../models/api-response-positions-freshness-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import { exchangeSchema, type Exchange } from "../models/exchange.js";
import { statusOpenSchema, type StatusOpen } from "../models/status-open.js";
import {
  v1DataQualityCoverageResponseGetExchangeCoverageSchema,
  type V1DataQualityCoverageResponseGetExchangeCoverage,
} from "../models/unions/v1-data-quality-coverage-response-get-exchange-coverage.js";
import {
  v1DataQualityCoverageResponseGetSymbolCoverageSchema,
  type V1DataQualityCoverageResponseGetSymbolCoverage,
} from "../models/unions/v1-data-quality-coverage-response-get-symbol-coverage.js";
import {
  v1DataQualityCoverageResponseSchema,
  type V1DataQualityCoverageResponse,
} from "../models/unions/v1-data-quality-coverage-response.js";
import {
  v1DataQualityIncidentsResponseGetIncidentSchema,
  type V1DataQualityIncidentsResponseGetIncident,
} from "../models/unions/v1-data-quality-incidents-response-get-incident.js";
import {
  v1DataQualityIncidentsResponseSchema,
  type V1DataQualityIncidentsResponse,
} from "../models/unions/v1-data-quality-incidents-response.js";
import {
  v1DataQualityLatencyResponseSchema,
  type V1DataQualityLatencyResponse,
} from "../models/unions/v1-data-quality-latency-response.js";
import {
  v1DataQualitySlaResponseSchema,
  type V1DataQualitySlaResponse,
} from "../models/unions/v1-data-quality-sla-response.js";
import {
  v1DataQualityStatusResponseSchema,
  type V1DataQualityStatusResponse,
} from "../models/unions/v1-data-quality-status-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Data quality monitoring: system status, coverage, incidents, latency, and SLA metrics. Every data
 * quality route requires an API key.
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
   * server-side for 5 minutes). Without `0xArchive-Version` the body is the route's own object plus
   * `success` and `meta.request_id`; with `0xArchive-Version: 2026-10-01` it is the standard
   * envelope with that object under `data`.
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
    request: DataQuality.GetDataQualityCoverageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V1DataQualityCoverageResponse, DataQuality.GetDataQualityCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/coverage"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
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
        success: { kind: "json", schema: v1DataQualityCoverageResponseSchema },
        errorFactory: DataQuality.GetDataQualityCoverageError,
      },
      options,
    );
  }

  /**
   * Get system status
   *
   * @remarks
   * Get overall system health status including per-exchange and per-data-type status. Without
   * `0xArchive-Version` the body is the route's own object plus `success` and `meta.request_id`;
   * with `0xArchive-Version: 2026-10-01` it is the standard envelope with that object under `data`.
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
    request: DataQuality.GetDataQualityStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V1DataQualityStatusResponse, DataQuality.GetDataQualityStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/status"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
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
        success: { kind: "json", schema: v1DataQualityStatusResponseSchema },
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
   * (results are cached server-side for 5 minutes). Without `0xArchive-Version` the body is the
   * route's own object plus `success` and `meta.request_id`; with `0xArchive-Version: 2026-10-01`
   * it is the standard envelope with that object under `data`.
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
  ): ApiPromise<V1DataQualityCoverageResponseGetExchangeCoverage, DataQuality.GetExchangeCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/coverage/{exchange}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "exchange", value: request.exchange, schema: exchangeSchema }],
        query: [],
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
        success: { kind: "json", schema: v1DataQualityCoverageResponseGetExchangeCoverageSchema },
        errorFactory: DataQuality.GetExchangeCoverageError,
      },
      options,
    );
  }

  /**
   * Get incident
   *
   * @remarks
   * Get a specific incident by ID. Without `0xArchive-Version` the body is the route's own object
   * plus `success` and `meta.request_id`; with `0xArchive-Version: 2026-10-01` it is the standard
   * envelope with that object under `data`.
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
  ): ApiPromise<V1DataQualityIncidentsResponseGetIncident, DataQuality.GetIncidentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/incidents/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: v1DataQualityIncidentsResponseGetIncidentSchema },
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
   * data freshness. Without `0xArchive-Version` the body is the route's own object plus `success`
   * and `meta.request_id`; with `0xArchive-Version: 2026-10-01` it is the standard envelope with
   * that object under `data`.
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
    request: DataQuality.GetLatencyMetricsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V1DataQualityLatencyResponse, DataQuality.GetLatencyMetricsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/latency"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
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
        success: { kind: "json", schema: v1DataQualityLatencyResponseSchema },
        errorFactory: DataQuality.GetLatencyMetricsError,
      },
      options,
    );
  }

  /**
   * Get account positions freshness
   *
   * @remarks
   * Freshness of each account positions product: latest live and hourly snapshots, live age, and
   * how far the change log is built and final. Lighter on Robinhood Chain is listed once its
   * positions routes are public.
   *
   * @returns Positions freshness per product
   *
   * @throws {@link DataQuality.GetPositionsFreshnessError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPositionsFreshness(
    request: DataQuality.GetPositionsFreshnessRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponsePositionsFreshnessArray, DataQuality.GetPositionsFreshnessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/data-quality/positions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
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
        success: { kind: "json", schema: apiResponsePositionsFreshnessArraySchema },
        errorFactory: DataQuality.GetPositionsFreshnessError,
      },
      options,
    );
  }

  /**
   * Get SLA metrics
   *
   * @remarks
   * Get SLA compliance metrics for a specific month including uptime, completeness, and latency
   * targets vs actuals. Without `0xArchive-Version` the body is the route's own object plus
   * `success` and `meta.request_id`; with `0xArchive-Version: 2026-10-01` it is the standard
   * envelope with that object under `data`.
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
  ): ApiPromise<V1DataQualitySlaResponse, DataQuality.GetSlaMetricsError> {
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
        success: { kind: "json", schema: v1DataQualitySlaResponseSchema },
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
   * seconds on first request (gap detection results are cached server-side for 1 hour). Without
   * `0xArchive-Version` the body is the route's own object plus `success` and `meta.request_id`;
   * with `0xArchive-Version: 2026-10-01` it is the standard envelope with that object under `data`.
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
  ): ApiPromise<V1DataQualityCoverageResponseGetSymbolCoverage, DataQuality.GetSymbolCoverageError> {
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
        success: { kind: "json", schema: v1DataQualityCoverageResponseGetSymbolCoverageSchema },
        errorFactory: DataQuality.GetSymbolCoverageError,
      },
      options,
    );
  }

  /**
   * List incidents
   *
   * @remarks
   * List data quality incidents with filtering and pagination. Without `0xArchive-Version` the body
   * is the route's own object plus `success` and `meta.request_id`; with `0xArchive-Version:
   * 2026-10-01` it is the standard envelope with that object under `data`.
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
  ): ApiPromise<V1DataQualityIncidentsResponse, DataQuality.ListIncidentsError> {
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
        success: { kind: "json", schema: v1DataQualityIncidentsResponseSchema },
        errorFactory: DataQuality.ListIncidentsError,
      },
      options,
    );
  }
}

export namespace DataQuality {
  export type GetDataQualityCoverageRequest = {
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

  export class GetDataQualityCoverageError extends ApiError {
    declare readonly payload: Declared<"errorResponse", ErrorResponse> | Undeclared;

    static readonly errors: ErrorDecoders<GetDataQualityCoverageError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetDataQualityStatusRequest = {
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

  export class GetDataQualityStatusError extends ApiError {
    declare readonly payload: Declared<"errorResponse", ErrorResponse> | Undeclared;

    static readonly errors: ErrorDecoders<GetDataQualityStatusError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetExchangeCoverageRequest = {
    /** Exchange name */
    exchange: Exchange;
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

  export class GetExchangeCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExchangeCoverageError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetIncidentRequest = {
    /** Incident ID */
    id: string;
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

  export class GetIncidentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIncidentError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetLatencyMetricsRequest = {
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

  export class GetLatencyMetricsError extends ApiError {
    declare readonly payload: Declared<"errorResponse", ErrorResponse> | Undeclared;

    static readonly errors: ErrorDecoders<GetLatencyMetricsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetPositionsFreshnessRequest = {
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

  export class GetPositionsFreshnessError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPositionsFreshnessError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 503, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }

  export type GetSlaMetricsRequest = {
    /** Year (defaults to current year) */
    year?: number;
    /** Month 1-12 (defaults to current month) */
    month?: number;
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

  export const getSlaMetricsRequestSchema: Schema<GetSlaMetricsRequest> = s.lazySchema(() =>
    s.object<GetSlaMetricsRequest>({
      year: s.optional(s.int()),
      month: s.optional(s.int().check(s.gte(1), s.lte(12))),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetSlaMetricsError extends ApiError {
    declare readonly payload: Declared<"errorResponse", ErrorResponse> | Undeclared;

    static readonly errors: ErrorDecoders<GetSlaMetricsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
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

  export class GetSymbolCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSymbolCoverageError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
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

  export const listIncidentsRequestSchema: Schema<ListIncidentsRequest> = s.lazySchema(() =>
    s.object<ListIncidentsRequest>({
      status: s.optional(s.lazy(() => statusOpenSchema)),
      exchange: s.optional(s.string()),
      since: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(100)), 20),
      offset: s.defaulted(s.int(), 0),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class ListIncidentsError extends ApiError {
    declare readonly payload: Declared<"errorResponse", ErrorResponse> | Undeclared;

    static readonly errors: ErrorDecoders<ListIncidentsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
