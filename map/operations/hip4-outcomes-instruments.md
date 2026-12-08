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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesInstruments.GetHip4InstrumentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip4Outcome` | `apiResponseHip4OutcomeSchema` | `src/models/api-response-hip4-outcome.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listHip4Instruments

- **Signature**: `listHip4Instruments(request?: Hip4OutcomesInstruments.ListHip4InstrumentsRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OutcomeArray, Hip4OutcomesInstruments.ListHip4InstrumentsError>`
- **Wire**: `GET /v1/hyperliquid/hip4/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OutcomeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesInstruments.ListHip4InstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesInstruments.ListHip4InstrumentsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip4OutcomeArray` | `apiResponseHip4OutcomeArraySchema` | `src/models/api-response-hip4-outcome-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

