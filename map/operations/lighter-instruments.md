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
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterInstruments.GetLighterInstrumentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLighterInstrument` | `apiResponseLighterInstrumentSchema` | `src/models/api-response-lighter-instrument.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listLighterInstruments

- **Signature**: `listLighterInstruments(options?: RequestOptions): ApiPromise<ApiResponseLighterInstrumentArray, LighterInstruments.ListLighterInstrumentsError>`
- **Wire**: `GET /v1/lighter/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterInstrumentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterInstruments.ListLighterInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLighterInstrumentArray` | `apiResponseLighterInstrumentArraySchema` | `src/models/api-response-lighter-instrument-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

