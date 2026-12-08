<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidFunding — operations

Accessor: `client.hyperliquidFunding` · Source: `src/resources/hyperliquid-funding.ts` · 2 operations · Request and error types: namespace `HyperliquidFunding`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentHyperliquidFunding

- **Signature**: `getCurrentHyperliquidFunding(request: HyperliquidFunding.GetCurrentHyperliquidFundingRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRate, HyperliquidFunding.GetCurrentHyperliquidFundingError>`
- **Wire**: `GET /v1/hyperliquid/funding/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRate`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFunding.GetCurrentHyperliquidFundingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFunding.GetCurrentHyperliquidFundingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFundingRate` | `apiResponseFundingRateSchema` | `src/models/api-response-funding-rate.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidFundingHistory

- **Signature**: `getHyperliquidFundingHistory(request: HyperliquidFunding.GetHyperliquidFundingHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRateArray, HyperliquidFunding.GetHyperliquidFundingHistoryError>`
- **Wire**: `GET /v1/hyperliquid/funding/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRateArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFunding.GetHyperliquidFundingHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFunding.GetHyperliquidFundingHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `interval` | `query` | — | `Interval` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFundingRateArray` | `apiResponseFundingRateArraySchema` | `src/models/api-response-funding-rate-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

