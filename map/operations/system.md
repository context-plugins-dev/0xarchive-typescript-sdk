<!-- Generated file — do not edit; regenerated with the SDK. -->

# System — operations

Accessor: `client.system` · Source: `src/resources/system.ts` · 4 operations · Request and error types: namespace `System`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPublicCoverageStatus

- **Signature**: `getPublicCoverageStatus(options?: RequestOptions): ApiPromise<CoverageResponse, System.GetPublicCoverageStatusError>`
- **Wire**: `GET /v1/status/coverage`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.GetPublicCoverageStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CoverageResponse` | `coverageResponseSchema` | `src/models/coverage-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getPublicStats

- **Signature**: `getPublicStats(options?: RequestOptions): ApiPromise<StatsResponse, System.GetPublicStatsError>`
- **Wire**: `GET /v1/stats`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `StatsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.GetPublicStatsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `StatsResponse` | `statsResponseSchema` | `src/models/stats-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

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

### listSymbols

- **Signature**: `listSymbols(options?: RequestOptions): ApiPromise<SymbolsResponse, System.ListSymbolsError>`
- **Wire**: `GET /v1/symbols`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SymbolsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `System.ListSymbolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `SymbolsResponse` | `symbolsResponseSchema` | `src/models/symbols-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

