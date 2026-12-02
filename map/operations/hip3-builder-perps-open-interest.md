<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsOpenInterest — operations

Accessor: `client.hip3BuilderPerpsOpenInterest` · Source: `src/resources/hip3-builder-perps-open-interest.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsOpenInterest`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentHip3OpenInterest

- **Signature**: `getCurrentHip3OpenInterest(request: Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterest, Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/hip3/openinterest/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterest`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOpenInterest` | `apiResponseOpenInterestSchema` | `src/models/api-response-open-interest.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3OpenInterest

- **Signature**: `getHip3OpenInterest(request: Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray, Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/hip3/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestRequest` (6):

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

