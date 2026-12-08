<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOpenInterest — operations

Accessor: `client.lighterOpenInterest` · Source: `src/resources/lighter-open-interest.ts` · 2 operations · Request and error types: namespace `LighterOpenInterest`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentLighterOpenInterest

- **Signature**: `getCurrentLighterOpenInterest(request: LighterOpenInterest.GetCurrentLighterOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterest, LighterOpenInterest.GetCurrentLighterOpenInterestError>`
- **Wire**: `GET /v1/lighter/openinterest/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterest`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOpenInterest.GetCurrentLighterOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOpenInterest.GetCurrentLighterOpenInterestRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseOpenInterest` | `apiResponseOpenInterestSchema` | `src/models/api-response-open-interest.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLighterOpenInterest

- **Signature**: `getLighterOpenInterest(request: LighterOpenInterest.GetLighterOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray, LighterOpenInterest.GetLighterOpenInterestError>`
- **Wire**: `GET /v1/lighter/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOpenInterest.GetLighterOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOpenInterest.GetLighterOpenInterestRequest` (7):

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

