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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidCvdRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `IntervalGetHyperliquidCvd` | no | `IntervalGetHyperliquidCvd._1H` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `IntervalGetHyperliquidCvd` | `intervalGetHyperliquidCvdSchema` | `src/models/interval-get-hyperliquid-cvd.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCvdBucketArray` | `apiResponseCvdBucketArraySchema` | `src/models/api-response-cvd-bucket-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidFreshness

- **Signature**: `getHyperliquidFreshness(request: HyperliquidConvenience.GetHyperliquidFreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinFreshness, HyperliquidConvenience.GetHyperliquidFreshnessError>`
- **Wire**: `GET /v1/hyperliquid/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinFreshness`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidFreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidFreshnessRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCoinFreshness` | `apiResponseCoinFreshnessSchema` | `src/models/api-response-coin-freshness.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidLiquidationVolume

- **Signature**: `getHyperliquidLiquidationVolume(request: HyperliquidConvenience.GetHyperliquidLiquidationVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationVolumeArray, HyperliquidConvenience.GetHyperliquidLiquidationVolumeError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidLiquidationVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidLiquidationVolumeRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLiquidationVolumeArray` | `apiResponseLiquidationVolumeArraySchema` | `src/models/api-response-liquidation-volume-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidPriceHistory

- **Signature**: `getHyperliquidPriceHistory(request: HyperliquidConvenience.GetHyperliquidPriceHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePriceSnapshotArray, HyperliquidConvenience.GetHyperliquidPriceHistoryError>`
- **Wire**: `GET /v1/hyperliquid/prices/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePriceSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidPriceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidPriceHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePriceSnapshotArray` | `apiResponsePriceSnapshotArraySchema` | `src/models/api-response-price-snapshot-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidSummary

- **Signature**: `getHyperliquidSummary(request: HyperliquidConvenience.GetHyperliquidSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinSummary, HyperliquidConvenience.GetHyperliquidSummaryError>`
- **Wire**: `GET /v1/hyperliquid/summary/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinSummary`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidConvenience.GetHyperliquidSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidConvenience.GetHyperliquidSummaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCoinSummary` | `apiResponseCoinSummarySchema` | `src/models/api-response-coin-summary.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

