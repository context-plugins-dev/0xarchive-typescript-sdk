<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterInstruments — operations

Accessor: `client.lighterInstruments` · Source: `src/resources/lighter-instruments.ts` · 2 operations · Request and error types: namespace `LighterInstruments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterInstrument

- **Signature**: `getLighterInstrument(request: LighterInstruments.GetLighterInstrumentRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterInstrument, LighterInstruments.GetLighterInstrumentError>`
- **Wire**: `GET /v1/lighter/instruments/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterInstrument`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterInstruments.GetLighterInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterInstruments.GetLighterInstrumentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterInstrument` | `apiResponseLighterInstrumentSchema` | `src/models/api-response-lighter-instrument.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listLighterInstruments

- **Signature**: `listLighterInstruments(request?: LighterInstruments.ListLighterInstrumentsRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterInstrumentArray, LighterInstruments.ListLighterInstrumentsError>`
- **Wire**: `GET /v1/lighter/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterInstrumentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterInstruments.ListLighterInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterInstruments.ListLighterInstrumentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterInstrumentArray` | `apiResponseLighterInstrumentArraySchema` | `src/models/api-response-lighter-instrument-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

