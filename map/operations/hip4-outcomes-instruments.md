<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesInstruments — operations

Accessor: `client.hip4OutcomesInstruments` · Source: `src/resources/hip4-outcomes-instruments.ts` · 2 operations · Request and error types: namespace `Hip4OutcomesInstruments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4Instrument

- **Signature**: `getHip4Instrument(request: Hip4OutcomesInstruments.GetHip4InstrumentRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4Outcome, Hip4OutcomesInstruments.GetHip4InstrumentError>`
- **Wire**: `GET /v1/hyperliquid/hip4/instruments/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4Outcome`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesInstruments.GetHip4InstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesInstruments.GetHip4InstrumentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip4Outcome` | `apiResponseHip4OutcomeSchema` | `src/models/api-response-hip4-outcome.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listHip4Instruments

- **Signature**: `listHip4Instruments(options?: RequestOptions): ApiPromise<ApiResponseHip4OutcomeArray, Hip4OutcomesInstruments.ListHip4InstrumentsError>`
- **Wire**: `GET /v1/hyperliquid/hip4/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OutcomeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesInstruments.ListHip4InstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip4OutcomeArray` | `apiResponseHip4OutcomeArraySchema` | `src/models/api-response-hip4-outcome-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

