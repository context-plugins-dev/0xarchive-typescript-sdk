<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesOpenInterest — operations

Accessor: `client.hip4OutcomesOpenInterest` · Source: `src/resources/hip4-outcomes-open-interest.ts` · 2 operations · Request and error types: namespace `Hip4OutcomesOpenInterest`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentHip4OpenInterest

- **Signature**: `getCurrentHip4OpenInterest(request: Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OpenInterest, Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/hip4/openinterest/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OpenInterest`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip4OpenInterest` | `apiResponseHip4OpenInterestSchema` | `src/models/api-response-hip4-open-interest.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4OpenInterest

- **Signature**: `getHip4OpenInterest(request: Hip4OutcomesOpenInterest.GetHip4OpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OpenInterestArray, Hip4OutcomesOpenInterest.GetHip4OpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/hip4/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOpenInterest.GetHip4OpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOpenInterest.GetHip4OpenInterestRequest` (6):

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
| `ApiResponseHip4OpenInterestArray` | `apiResponseHip4OpenInterestArraySchema` | `src/models/api-response-hip4-open-interest-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

