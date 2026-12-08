<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidOpenInterest — operations

Accessor: `client.hyperliquidOpenInterest` · Source: `src/resources/hyperliquid-open-interest.ts` · 2 operations · Request and error types: namespace `HyperliquidOpenInterest`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentHyperliquidOpenInterest

- **Signature**: `getCurrentHyperliquidOpenInterest(request: HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterest, HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/openinterest/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterest`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseOpenInterest` | `apiResponseOpenInterestSchema` | `src/models/api-response-open-interest.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidOpenInterest

- **Signature**: `getHyperliquidOpenInterest(request: HyperliquidOpenInterest.GetHyperliquidOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray, HyperliquidOpenInterest.GetHyperliquidOpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOpenInterest.GetHyperliquidOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOpenInterest.GetHyperliquidOpenInterestRequest` (7):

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
| `ApiResponseOpenInterestArray` | `apiResponseOpenInterestArraySchema` | `src/models/api-response-open-interest-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

