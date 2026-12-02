<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainOpenInterest — operations

Accessor: `client.lighterOnRobinhoodChainOpenInterest` · Source: `src/resources/lighter-on-robinhood-chain-open-interest.ts` · 2 operations · Request and error types: namespace `LighterOnRobinhoodChainOpenInterest`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentRhLighterOpenInterest

- **Signature**: `getCurrentRhLighterOpenInterest(request: LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi, LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestError>`
- **Wire**: `GET /v1/rh-lighter/openinterest/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi` | `apiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApiSchema` | `src/models/api-response-open-interest0-xarchive-lighter-on-robinhood-chain-open-interest-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterOpenInterest

- **Signature**: `getRhLighterOpenInterest(request: LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi, LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestError>`
- **Wire**: `GET /v1/rh-lighter/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestRequest` (7):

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
| `ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi` | `apiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApiSchema` | `src/models/api-response-open-interest-array0-xarchive-lighter-on-robinhood-chain-open-interest-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

