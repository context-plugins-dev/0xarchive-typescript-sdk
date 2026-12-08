<!-- Generated file — do not edit; regenerated with the SDK. -->

# System — operations

Accessor: `client.system` · Source: `src/resources/system.ts` · 7 operations · Request and error types: namespace `System`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPublicCoverageStatus

- **Signature**: `getPublicCoverageStatus(request?: System.GetPublicCoverageStatusRequest, options?: RequestOptions): ApiPromise<V1StatusCoverageResponse, System.GetPublicCoverageStatusError>`
- **Wire**: `GET /v1/status/coverage`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1StatusCoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.GetPublicCoverageStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetPublicCoverageStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1StatusCoverageResponse` | `v1StatusCoverageResponseSchema` | `src/models/unions/v1-status-coverage-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getPublicIncident

- **Signature**: `getPublicIncident(request: System.GetPublicIncidentRequest, options?: RequestOptions): ApiPromise<V1StatusIncidentsResponseGetPublicIncident, System.GetPublicIncidentError>`
- **Wire**: `GET /v1/status/incidents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1StatusIncidentsResponseGetPublicIncident`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.GetPublicIncidentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [404] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetPublicIncidentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1StatusIncidentsResponseGetPublicIncident` | `v1StatusIncidentsResponseGetPublicIncidentSchema` | `src/models/v1-status-incidents-response-get-public-incident.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getPublicStats

- **Signature**: `getPublicStats(request?: System.GetPublicStatsRequest, options?: RequestOptions): ApiPromise<StatsResponse, System.GetPublicStatsError>`
- **Wire**: `GET /v1/stats`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StatsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.GetPublicStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetPublicStatsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `StatsResponse` | `statsResponseSchema` | `src/models/stats-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### healthCheck

- **Signature**: `healthCheck(options?: RequestOptions): ApiPromise<HealthResponse, ApiError>`
- **Wire**: `GET /health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `HealthResponse`
- **Error**: `Xarchive0Error` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `HealthResponse` | `healthResponseSchema` | `src/models/health-response.ts` |

### listCapabilities

- **Signature**: `listCapabilities(request?: System.ListCapabilitiesRequest, options?: RequestOptions): ApiPromise<ApiResponseCapabilityArray, System.ListCapabilitiesError>`
- **Wire**: `GET /v1/capabilities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCapabilityArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.ListCapabilitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.ListCapabilitiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCapabilityArray` | `apiResponseCapabilityArraySchema` | `src/models/api-response-capability-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listPublicIncidents

- **Signature**: `listPublicIncidents(request?: System.ListPublicIncidentsRequest, options?: RequestOptions): ApiPromise<V1StatusIncidentsResponse, System.ListPublicIncidentsError>`
- **Wire**: `GET /v1/status/incidents`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1StatusIncidentsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.ListPublicIncidentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.ListPublicIncidentsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `status` | `query` | — | `StatusOpen` | no | — |
| `limit` | `query` | — | `number` | no | `5` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusOpen` | `statusOpenSchema` | `src/models/status-open.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1StatusIncidentsResponse` | `v1StatusIncidentsResponseSchema` | `src/models/v1-status-incidents-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listSymbols

- **Signature**: `listSymbols(request?: System.ListSymbolsRequest, options?: RequestOptions): ApiPromise<V1SymbolsResponse, System.ListSymbolsError>`
- **Wire**: `GET /v1/symbols`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1SymbolsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.ListSymbolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.ListSymbolsRequest` (2):

| Field | Channel | Wire | Type | Req | Style |
| --- | --- | --- | --- | --- | --- |
| `exchange` | `query` | — | `Exchange0XarchiveSystemApi[]` | no | `csv` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Exchange0XarchiveSystemApi` | `exchange0XarchiveSystemApiSchema` | `src/models/exchange0-xarchive-system-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1SymbolsResponse` | `v1SymbolsResponseSchema` | `src/models/unions/v1-symbols-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

