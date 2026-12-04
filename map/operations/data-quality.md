<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataQuality — operations

Accessor: `client.dataQuality` · Source: `src/resources/data-quality.ts` · 8 operations · Request and error types: namespace `DataQuality`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDataQualityCoverage

- **Signature**: `getDataQualityCoverage(options?: RequestOptions): ApiPromise<CoverageResponse, DataQuality.GetDataQualityCoverageError>`
- **Wire**: `GET /v1/data-quality/coverage`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetDataQualityCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CoverageResponse` | `coverageResponseSchema` | `src/models/coverage-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getDataQualityStatus

- **Signature**: `getDataQualityStatus(options?: RequestOptions): ApiPromise<StatusResponse, DataQuality.GetDataQualityStatusError>`
- **Wire**: `GET /v1/data-quality/status`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StatusResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetDataQualityStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusResponse` | `statusResponseSchema` | `src/models/status-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getExchangeCoverage

- **Signature**: `getExchangeCoverage(request: DataQuality.GetExchangeCoverageRequest, options?: RequestOptions): ApiPromise<ExchangeCoverageResponse, DataQuality.GetExchangeCoverageError>`
- **Wire**: `GET /v1/data-quality/coverage/{exchange}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ExchangeCoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetExchangeCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetExchangeCoverageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `exchange` | `path` | `Exchange` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Exchange` | `exchangeSchema` | `src/models/exchange.ts` |
| `ExchangeCoverageResponse` | `exchangeCoverageResponseSchema` | `src/models/exchange-coverage-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getIncident

- **Signature**: `getIncident(request: DataQuality.GetIncidentRequest, options?: RequestOptions): ApiPromise<Incident, DataQuality.GetIncidentError>`
- **Wire**: `GET /v1/data-quality/incidents/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Incident`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetIncidentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetIncidentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Incident` | `incidentSchema` | `src/models/incident.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLatencyMetrics

- **Signature**: `getLatencyMetrics(options?: RequestOptions): ApiPromise<LatencyResponse, DataQuality.GetLatencyMetricsError>`
- **Wire**: `GET /v1/data-quality/latency`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LatencyResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetLatencyMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `LatencyResponse` | `latencyResponseSchema` | `src/models/latency-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getSlaMetrics

- **Signature**: `getSlaMetrics(request?: DataQuality.GetSlaMetricsRequest, options?: RequestOptions): ApiPromise<SlaResponse, DataQuality.GetSlaMetricsError>`
- **Wire**: `GET /v1/data-quality/sla`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SlaResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetSlaMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetSlaMetricsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `year` | `query` | `number` | no |
| `month` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SlaResponse` | `slaResponseSchema` | `src/models/sla-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getSymbolCoverage

- **Signature**: `getSymbolCoverage(request: DataQuality.GetSymbolCoverageRequest, options?: RequestOptions): ApiPromise<SymbolCoverageResponse, DataQuality.GetSymbolCoverageError>`
- **Wire**: `GET /v1/data-quality/coverage/{exchange}/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SymbolCoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.GetSymbolCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.GetSymbolCoverageRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `exchange` | `path` | `Exchange` | yes |
| `symbol` | `path` | `string` | yes |
| `from` | `query` | `number` | no |
| `to` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Exchange` | `exchangeSchema` | `src/models/exchange.ts` |
| `SymbolCoverageResponse` | `symbolCoverageResponseSchema` | `src/models/symbol-coverage-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listIncidents

- **Signature**: `listIncidents(request?: DataQuality.ListIncidentsRequest, options?: RequestOptions): ApiPromise<IncidentsResponse, DataQuality.ListIncidentsError>`
- **Wire**: `GET /v1/data-quality/incidents`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `IncidentsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `DataQuality.ListIncidentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataQuality.ListIncidentsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `status` | `query` | `StatusOpen` | no | — |
| `exchange` | `query` | `string` | no | — |
| `since` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `20` |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusOpen` | `statusOpenSchema` | `src/models/status-open.ts` |
| `IncidentsResponse` | `incidentsResponseSchema` | `src/models/incidents-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

