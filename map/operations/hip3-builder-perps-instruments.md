<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsInstruments — operations

Accessor: `client.hip3BuilderPerpsInstruments` · Source: `src/resources/hip3-builder-perps-instruments.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsInstruments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3Instrument

- **Signature**: `getHip3Instrument(request: Hip3BuilderPerpsInstruments.GetHip3InstrumentRequest, options?: RequestOptions): ApiPromise<ApiResponseHip3Instrument, Hip3BuilderPerpsInstruments.GetHip3InstrumentError>`
- **Wire**: `GET /v1/hyperliquid/hip3/instruments/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip3Instrument`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsInstruments.GetHip3InstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsInstruments.GetHip3InstrumentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip3Instrument` | `apiResponseHip3InstrumentSchema` | `src/models/api-response-hip3-instrument.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listHip3Instruments

- **Signature**: `listHip3Instruments(options?: RequestOptions): ApiPromise<ApiResponseHip3InstrumentArray, Hip3BuilderPerpsInstruments.ListHip3InstrumentsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip3InstrumentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsInstruments.ListHip3InstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip3InstrumentArray` | `apiResponseHip3InstrumentArraySchema` | `src/models/api-response-hip3-instrument-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

