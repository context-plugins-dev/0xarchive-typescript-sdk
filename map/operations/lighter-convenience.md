<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterConvenience — operations

Accessor: `client.lighterConvenience` · Source: `src/resources/lighter-convenience.ts` · 3 operations · Request and error types: namespace `LighterConvenience`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterFreshness

- **Signature**: `getLighterFreshness(request: LighterConvenience.GetLighterFreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinFreshness, LighterConvenience.GetLighterFreshnessError>`
- **Wire**: `GET /v1/lighter/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinFreshness`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterConvenience.GetLighterFreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterConvenience.GetLighterFreshnessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinFreshness` | `apiResponseCoinFreshnessSchema` | `src/models/api-response-coin-freshness.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterPriceHistory

- **Signature**: `getLighterPriceHistory(request: LighterConvenience.GetLighterPriceHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePriceSnapshotArray, LighterConvenience.GetLighterPriceHistoryError>`
- **Wire**: `GET /v1/lighter/prices/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePriceSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterConvenience.GetLighterPriceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterConvenience.GetLighterPriceHistoryRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `interval` | `query` | `Interval` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `cursor` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `ApiResponsePriceSnapshotArray` | `apiResponsePriceSnapshotArraySchema` | `src/models/api-response-price-snapshot-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterSummary

- **Signature**: `getLighterSummary(request: LighterConvenience.GetLighterSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinSummary, LighterConvenience.GetLighterSummaryError>`
- **Wire**: `GET /v1/lighter/summary/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinSummary`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterConvenience.GetLighterSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterConvenience.GetLighterSummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinSummary` | `apiResponseCoinSummarySchema` | `src/models/api-response-coin-summary.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

