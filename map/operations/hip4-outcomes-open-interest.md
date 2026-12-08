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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip4OpenInterest` | `apiResponseHip4OpenInterestSchema` | `src/models/api-response-hip4-open-interest.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip4OpenInterest

- **Signature**: `getHip4OpenInterest(request: Hip4OutcomesOpenInterest.GetHip4OpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OpenInterestArray, Hip4OutcomesOpenInterest.GetHip4OpenInterestError>`
- **Wire**: `GET /v1/hyperliquid/hip4/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOpenInterest.GetHip4OpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOpenInterest.GetHip4OpenInterestRequest` (7):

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
| `ApiResponseHip4OpenInterestArray` | `apiResponseHip4OpenInterestArraySchema` | `src/models/api-response-hip4-open-interest-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

