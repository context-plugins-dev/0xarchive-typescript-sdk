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
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFunding.GetCurrentHyperliquidFundingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseFundingRate` | `apiResponseFundingRateSchema` | `src/models/api-response-funding-rate.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidFundingHistory

- **Signature**: `getHyperliquidFundingHistory(request: HyperliquidFunding.GetHyperliquidFundingHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRateArray, HyperliquidFunding.GetHyperliquidFundingHistoryError>`
- **Wire**: `GET /v1/hyperliquid/funding/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRateArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFunding.GetHyperliquidFundingHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFunding.GetHyperliquidFundingHistoryRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `interval` | `query` | `Interval` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `ApiResponseFundingRateArray` | `apiResponseFundingRateArraySchema` | `src/models/api-response-funding-rate-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

