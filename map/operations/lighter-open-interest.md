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
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOpenInterest.GetCurrentLighterOpenInterestRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOpenInterest` | `apiResponseOpenInterestSchema` | `src/models/api-response-open-interest.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterOpenInterest

- **Signature**: `getLighterOpenInterest(request: LighterOpenInterest.GetLighterOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray, LighterOpenInterest.GetLighterOpenInterestError>`
- **Wire**: `GET /v1/lighter/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOpenInterest.GetLighterOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOpenInterest.GetLighterOpenInterestRequest` (6):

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

