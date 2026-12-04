<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsConvenience — operations

Accessor: `client.hip3BuilderPerpsConvenience` · Source: `src/resources/hip3-builder-perps-convenience.ts` · 4 operations · Request and error types: namespace `Hip3BuilderPerpsConvenience`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3Cvd

- **Signature**: `getHip3Cvd(request: Hip3BuilderPerpsConvenience.GetHip3CvdRequest, options?: RequestOptions): ApiPromise<ApiResponseCvdBucketArray, Hip3BuilderPerpsConvenience.GetHip3CvdError>`
- **Wire**: `GET /v1/hyperliquid/hip3/cvd/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCvdBucketArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsConvenience.GetHip3CvdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsConvenience.GetHip3CvdRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `interval` | `query` | `IntervalGetHip3Cvd` | no | `IntervalGetHip3Cvd._1H` |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntervalGetHip3Cvd` | `intervalGetHip3CvdSchema` | `src/models/interval-get-hip3-cvd.ts` |
| `ApiResponseCvdBucketArray` | `apiResponseCvdBucketArraySchema` | `src/models/api-response-cvd-bucket-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3Freshness

- **Signature**: `getHip3Freshness(request: Hip3BuilderPerpsConvenience.GetHip3FreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinFreshness, Hip3BuilderPerpsConvenience.GetHip3FreshnessError>`
- **Wire**: `GET /v1/hyperliquid/hip3/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinFreshness`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsConvenience.GetHip3FreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsConvenience.GetHip3FreshnessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinFreshness` | `apiResponseCoinFreshnessSchema` | `src/models/api-response-coin-freshness.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3PriceHistory

- **Signature**: `getHip3PriceHistory(request: Hip3BuilderPerpsConvenience.GetHip3PriceHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePriceSnapshotArray, Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/prices/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePriceSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsConvenience.GetHip3PriceHistoryRequest` (6):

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

### getHip3Summary

- **Signature**: `getHip3Summary(request: Hip3BuilderPerpsConvenience.GetHip3SummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinSummary, Hip3BuilderPerpsConvenience.GetHip3SummaryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/summary/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinSummary`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsConvenience.GetHip3SummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsConvenience.GetHip3SummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinSummary` | `apiResponseCoinSummarySchema` | `src/models/api-response-coin-summary.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

