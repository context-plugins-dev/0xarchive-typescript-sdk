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
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOpenInterest` | `apiResponseOpenInterestSchema` | `src/models/api-response-open-interest.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidOpenInterest

- **Signature**: `getHyperliquidOpenInterest(request: HyperliquidOpenInterest.GetHyperliquidOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray, HyperliquidOpenInterest.GetHyperliquidOpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOpenInterest.GetHyperliquidOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOpenInterest.GetHyperliquidOpenInterestRequest` (6):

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
| `ApiResponseOpenInterestArray` | `apiResponseOpenInterestArraySchema` | `src/models/api-response-open-interest-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

