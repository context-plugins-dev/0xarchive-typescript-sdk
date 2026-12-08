<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsFunding — operations

Accessor: `client.hip3BuilderPerpsFunding` · Source: `src/resources/hip3-builder-perps-funding.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsFunding`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentHip3Funding

- **Signature**: `getCurrentHip3Funding(request: Hip3BuilderPerpsFunding.GetCurrentHip3FundingRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRate, Hip3BuilderPerpsFunding.GetCurrentHip3FundingError>`
- **Wire**: `GET /v1/hyperliquid/hip3/funding/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRate`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsFunding.GetCurrentHip3FundingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsFunding.GetCurrentHip3FundingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFundingRate` | `apiResponseFundingRateSchema` | `src/models/api-response-funding-rate.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3FundingHistory

- **Signature**: `getHip3FundingHistory(request: Hip3BuilderPerpsFunding.GetHip3FundingHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRateArray, Hip3BuilderPerpsFunding.GetHip3FundingHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/funding/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRateArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsFunding.GetHip3FundingHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsFunding.GetHip3FundingHistoryRequest` (7):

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

