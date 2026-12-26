<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidFactors — operations

Accessor: `client.hyperliquidFactors` · Source: `src/resources/hyperliquid-factors.ts` · 3 operations · Request and error types: namespace `HyperliquidFactors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMomentum

- **Signature**: `getMomentum(request: HyperliquidFactors.GetMomentumRequest, options?: RequestOptions): ApiPromise<ApiResponseMomentumScoreArray, HyperliquidFactors.GetMomentumError>`
- **Wire**: `GET /v1/hyperliquid/factors/momentum`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMomentumScoreArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFactors.GetMomentumError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFactors.GetMomentumRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `lookback` | `query` | — | `LookbackVariantGkpseh` | yes |
| `at` | `query` | — | `TimeInput` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LookbackVariantGkpseh` | `lookbackVariantGkpsehSchema` | `src/models/lookback-variant-gkpseh.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMomentumScoreArray` | `apiResponseMomentumScoreArraySchema` | `src/models/api-response-momentum-score-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getMomentumCurrent

- **Signature**: `getMomentumCurrent(request: HyperliquidFactors.GetMomentumCurrentRequest, options?: RequestOptions): ApiPromise<ApiResponseMomentumScoreArray, HyperliquidFactors.GetMomentumCurrentError>`
- **Wire**: `GET /v1/hyperliquid/factors/momentum/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMomentumScoreArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFactors.GetMomentumCurrentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFactors.GetMomentumCurrentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `lookback` | `query` | — | `LookbackVariantGkpseh` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `LookbackVariantGkpseh` | `lookbackVariantGkpsehSchema` | `src/models/lookback-variant-gkpseh.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMomentumScoreArray` | `apiResponseMomentumScoreArraySchema` | `src/models/api-response-momentum-score-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getMomentumReturns

- **Signature**: `getMomentumReturns(request: HyperliquidFactors.GetMomentumReturnsRequest, options?: RequestOptions): ApiPromise<ApiResponseMomentumReturnArray, HyperliquidFactors.GetMomentumReturnsError>`
- **Wire**: `GET /v1/hyperliquid/factors/momentum/returns`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMomentumReturnArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFactors.GetMomentumReturnsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFactors.GetMomentumReturnsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `lookback` | `query` | — | `LookbackVariantGkpseh` | yes | — |
| `universe` | `query` | — | `UniverseGetMomentumReturns` | no | `UniverseGetMomentumReturns.Top25` |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval0XArchiveHyperliquidFactorsApi` | no | `Interval0XArchiveHyperliquidFactorsApi._1D` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `holdings` | `query` | — | `boolean` | no | `false` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `LookbackVariantGkpseh` | `lookbackVariantGkpsehSchema` | `src/models/lookback-variant-gkpseh.ts` |
| `UniverseGetMomentumReturns` | `universeGetMomentumReturnsSchema` | `src/models/universe-get-momentum-returns.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XArchiveHyperliquidFactorsApi` | `interval0XArchiveHyperliquidFactorsApiSchema` | `src/models/interval0-xarchive-hyperliquid-factors-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMomentumReturnArray` | `apiResponseMomentumReturnArraySchema` | `src/models/api-response-momentum-return-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

