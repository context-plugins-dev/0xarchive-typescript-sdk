<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainConvenience — operations

Accessor: `client.lighterOnRobinhoodChainConvenience` · Source: `src/resources/lighter-on-robinhood-chain-convenience.ts` · 3 operations · Request and error types: namespace `LighterOnRobinhoodChainConvenience`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRhLighterFreshness

- **Signature**: `getRhLighterFreshness(request: LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError>`
- **Wire**: `GET /v1/rh-lighter/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi` | `apiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApiSchema` | `src/models/api-response-coin-freshness0-xarchive-lighter-on-robinhood-chain-convenience-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterPriceHistory

- **Signature**: `getRhLighterPriceHistory(request: LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError>`
- **Wire**: `GET /v1/rh-lighter/prices/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval0XArchiveHyperliquidBreadthApi` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XArchiveHyperliquidBreadthApi` | `interval0XArchiveHyperliquidBreadthApiSchema` | `src/models/interval0-xarchive-hyperliquid-breadth-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi` | `apiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApiSchema` | `src/models/api-response-price-snapshot-array0-xarchive-lighter-on-robinhood-chain-convenience-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterSummary

- **Signature**: `getRhLighterSummary(request: LighterOnRobinhoodChainConvenience.GetRhLighterSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError>`
- **Wire**: `GET /v1/rh-lighter/summary/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainConvenience.GetRhLighterSummaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi` | `apiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApiSchema` | `src/models/api-response-coin-summary0-xarchive-lighter-on-robinhood-chain-convenience-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

