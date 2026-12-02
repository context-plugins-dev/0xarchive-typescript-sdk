<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainFunding — operations

Accessor: `client.lighterOnRobinhoodChainFunding` · Source: `src/resources/lighter-on-robinhood-chain-funding.ts` · 2 operations · Request and error types: namespace `LighterOnRobinhoodChainFunding`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentRhLighterFunding

- **Signature**: `getCurrentRhLighterFunding(request: LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi, LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError>`
- **Wire**: `GET /v1/rh-lighter/funding/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi` | `apiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApiSchema` | `src/models/api-response-funding-rate0-xarchive-lighter-on-robinhood-chain-funding-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterFundingHistory

- **Signature**: `getRhLighterFundingHistory(request: LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi, LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError>`
- **Wire**: `GET /v1/rh-lighter/funding/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `interval` | `query` | — | `Interval0XArchiveHyperliquidBreadthApi` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XArchiveHyperliquidBreadthApi` | `interval0XArchiveHyperliquidBreadthApiSchema` | `src/models/interval0-xarchive-hyperliquid-breadth-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi` | `apiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApiSchema` | `src/models/api-response-funding-rate-array0-xarchive-lighter-on-robinhood-chain-funding-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

