<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesConvenience — operations

Accessor: `client.hip4OutcomesConvenience` · Source: `src/resources/hip4-outcomes-convenience.ts` · 3 operations · Request and error types: namespace `Hip4OutcomesConvenience`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4Freshness

- **Signature**: `getHip4Freshness(request: Hip4OutcomesConvenience.GetHip4FreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinFreshness, Hip4OutcomesConvenience.GetHip4FreshnessError>`
- **Wire**: `GET /v1/hyperliquid/hip4/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinFreshness`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesConvenience.GetHip4FreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesConvenience.GetHip4FreshnessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinFreshness` | `apiResponseCoinFreshnessSchema` | `src/models/api-response-coin-freshness.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4PriceHistory

- **Signature**: `getHip4PriceHistory(request: Hip4OutcomesConvenience.GetHip4PriceHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePriceSnapshotArray, Hip4OutcomesConvenience.GetHip4PriceHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip4/prices/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePriceSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesConvenience.GetHip4PriceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesConvenience.GetHip4PriceHistoryRequest` (6):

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

### getHip4Summary

- **Signature**: `getHip4Summary(request: Hip4OutcomesConvenience.GetHip4SummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinSummary, Hip4OutcomesConvenience.GetHip4SummaryError>`
- **Wire**: `GET /v1/hyperliquid/hip4/summary/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinSummary`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesConvenience.GetHip4SummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesConvenience.GetHip4SummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinSummary` | `apiResponseCoinSummarySchema` | `src/models/api-response-coin-summary.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

