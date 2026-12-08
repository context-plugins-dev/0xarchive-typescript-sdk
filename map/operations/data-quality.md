<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataQuality — operations

Accessor: `client.dataQuality` · Source: `src/resources/data-quality.ts` · 9 operations · Request and error types: namespace `DataQuality`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDataQualityCoverage

- **Signature**: `getDataQualityCoverage(request?: DataQuality.GetDataQualityCoverageRequest, options?: RequestOptions): ApiPromise<V1DataQualityCoverageResponse, DataQuality.GetDataQualityCoverageError>`
- **Wire**: `GET /v1/data-quality/coverage`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityCoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetDataQualityCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetDataQualityCoverageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityCoverageResponse` | `v1DataQualityCoverageResponseSchema` | `src/models/unions/v1-data-quality-coverage-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getDataQualityStatus

- **Signature**: `getDataQualityStatus(request?: DataQuality.GetDataQualityStatusRequest, options?: RequestOptions): ApiPromise<V1DataQualityStatusResponse, DataQuality.GetDataQualityStatusError>`
- **Wire**: `GET /v1/data-quality/status`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityStatusResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetDataQualityStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetDataQualityStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityStatusResponse` | `v1DataQualityStatusResponseSchema` | `src/models/unions/v1-data-quality-status-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getExchangeCoverage

- **Signature**: `getExchangeCoverage(request: DataQuality.GetExchangeCoverageRequest, options?: RequestOptions): ApiPromise<V1DataQualityCoverageResponseGetExchangeCoverage, DataQuality.GetExchangeCoverageError>`
- **Wire**: `GET /v1/data-quality/coverage/{exchange}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityCoverageResponseGetExchangeCoverage`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetExchangeCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetExchangeCoverageRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `exchange` | `path` | — | `Exchange` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Exchange` | `exchangeSchema` | `src/models/exchange.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityCoverageResponseGetExchangeCoverage` | `v1DataQualityCoverageResponseGetExchangeCoverageSchema` | `src/models/unions/v1-data-quality-coverage-response-get-exchange-coverage.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getIncident

- **Signature**: `getIncident(request: DataQuality.GetIncidentRequest, options?: RequestOptions): ApiPromise<V1DataQualityIncidentsResponseGetIncident, DataQuality.GetIncidentError>`
- **Wire**: `GET /v1/data-quality/incidents/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityIncidentsResponseGetIncident`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetIncidentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetIncidentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityIncidentsResponseGetIncident` | `v1DataQualityIncidentsResponseGetIncidentSchema` | `src/models/unions/v1-data-quality-incidents-response-get-incident.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLatencyMetrics

- **Signature**: `getLatencyMetrics(request?: DataQuality.GetLatencyMetricsRequest, options?: RequestOptions): ApiPromise<V1DataQualityLatencyResponse, DataQuality.GetLatencyMetricsError>`
- **Wire**: `GET /v1/data-quality/latency`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityLatencyResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetLatencyMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetLatencyMetricsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityLatencyResponse` | `v1DataQualityLatencyResponseSchema` | `src/models/unions/v1-data-quality-latency-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getPositionsFreshness

- **Signature**: `getPositionsFreshness(request?: DataQuality.GetPositionsFreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionsFreshnessArray, DataQuality.GetPositionsFreshnessError>`
- **Wire**: `GET /v1/data-quality/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionsFreshnessArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetPositionsFreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"errorResponse3"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetPositionsFreshnessRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositionsFreshnessArray` | `apiResponsePositionsFreshnessArraySchema` | `src/models/api-response-positions-freshness-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSlaMetrics

- **Signature**: `getSlaMetrics(request?: DataQuality.GetSlaMetricsRequest, options?: RequestOptions): ApiPromise<V1DataQualitySlaResponse, DataQuality.GetSlaMetricsError>`
- **Wire**: `GET /v1/data-quality/sla`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualitySlaResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetSlaMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetSlaMetricsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `year` | `query` | — | `number` | no |
| `month` | `query` | — | `number` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualitySlaResponse` | `v1DataQualitySlaResponseSchema` | `src/models/unions/v1-data-quality-sla-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSymbolCoverage

- **Signature**: `getSymbolCoverage(request: DataQuality.GetSymbolCoverageRequest, options?: RequestOptions): ApiPromise<V1DataQualityCoverageResponseGetSymbolCoverage, DataQuality.GetSymbolCoverageError>`
- **Wire**: `GET /v1/data-quality/coverage/{exchange}/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityCoverageResponseGetSymbolCoverage`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetSymbolCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetSymbolCoverageRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `exchange` | `path` | — | `Exchange` | yes |
| `symbol` | `path` | — | `string` | yes |
| `from` | `query` | — | `number` | no |
| `to` | `query` | — | `number` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Exchange` | `exchangeSchema` | `src/models/exchange.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityCoverageResponseGetSymbolCoverage` | `v1DataQualityCoverageResponseGetSymbolCoverageSchema` | `src/models/unions/v1-data-quality-coverage-response-get-symbol-coverage.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listIncidents

- **Signature**: `listIncidents(request?: DataQuality.ListIncidentsRequest, options?: RequestOptions): ApiPromise<V1DataQualityIncidentsResponse, DataQuality.ListIncidentsError>`
- **Wire**: `GET /v1/data-quality/incidents`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1DataQualityIncidentsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.ListIncidentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.ListIncidentsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `status` | `query` | — | `StatusOpen` | no | — |
| `exchange` | `query` | — | `string` | no | — |
| `since` | `query` | — | `number` | no | — |
| `limit` | `query` | — | `number` | no | `20` |
| `offset` | `query` | — | `number` | no | `0` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusOpen` | `statusOpenSchema` | `src/models/status-open.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1DataQualityIncidentsResponse` | `v1DataQualityIncidentsResponseSchema` | `src/models/unions/v1-data-quality-incidents-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

