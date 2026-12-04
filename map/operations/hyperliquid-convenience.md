<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidConvenience — operations

Accessor: `client.hyperliquidConvenience` · Source: `src/resources/hyperliquid-convenience.ts` · 5 operations · Request and error types: namespace `HyperliquidConvenience`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidCvd

- **Signature**: `getHyperliquidCvd(request: HyperliquidConvenience.GetHyperliquidCvdRequest, options?: RequestOptions): ApiPromise<ApiResponseCvdBucketArray, HyperliquidConvenience.GetHyperliquidCvdError>`
- **Wire**: `GET /v1/hyperliquid/cvd/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCvdBucketArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidCvdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidCvdRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `interval` | `query` | `IntervalGetHyperliquidCvd` | no | `IntervalGetHyperliquidCvd._1H` |

| Type | Schema value | Source |
| --- | --- | --- |
| `IntervalGetHyperliquidCvd` | `intervalGetHyperliquidCvdSchema` | `src/models/interval-get-hyperliquid-cvd.ts` |
| `ApiResponseCvdBucketArray` | `apiResponseCvdBucketArraySchema` | `src/models/api-response-cvd-bucket-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidFreshness

- **Signature**: `getHyperliquidFreshness(request: HyperliquidConvenience.GetHyperliquidFreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinFreshness, HyperliquidConvenience.GetHyperliquidFreshnessError>`
- **Wire**: `GET /v1/hyperliquid/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinFreshness`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidFreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidFreshnessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinFreshness` | `apiResponseCoinFreshnessSchema` | `src/models/api-response-coin-freshness.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidLiquidationVolume

- **Signature**: `getHyperliquidLiquidationVolume(request: HyperliquidConvenience.GetHyperliquidLiquidationVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationVolumeArray, HyperliquidConvenience.GetHyperliquidLiquidationVolumeError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidLiquidationVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidLiquidationVolumeRequest` (6):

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
| `ApiResponseLiquidationVolumeArray` | `apiResponseLiquidationVolumeArraySchema` | `src/models/api-response-liquidation-volume-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidPriceHistory

- **Signature**: `getHyperliquidPriceHistory(request: HyperliquidConvenience.GetHyperliquidPriceHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePriceSnapshotArray, HyperliquidConvenience.GetHyperliquidPriceHistoryError>`
- **Wire**: `GET /v1/hyperliquid/prices/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePriceSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidPriceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidPriceHistoryRequest` (6):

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

### getHyperliquidSummary

- **Signature**: `getHyperliquidSummary(request: HyperliquidConvenience.GetHyperliquidSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinSummary, HyperliquidConvenience.GetHyperliquidSummaryError>`
- **Wire**: `GET /v1/hyperliquid/summary/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinSummary`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidSummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseCoinSummary` | `apiResponseCoinSummarySchema` | `src/models/api-response-coin-summary.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

