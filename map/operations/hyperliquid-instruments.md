<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidInstruments — operations

Accessor: `client.hyperliquidInstruments` · Source: `src/resources/hyperliquid-instruments.ts` · 2 operations · Request and error types: namespace `HyperliquidInstruments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidInstrument

- **Signature**: `getHyperliquidInstrument(request: HyperliquidInstruments.GetHyperliquidInstrumentRequest, options?: RequestOptions): ApiPromise<ApiResponseInstrument, HyperliquidInstruments.GetHyperliquidInstrumentError>`
- **Wire**: `GET /v1/hyperliquid/instruments/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseInstrument`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidInstruments.GetHyperliquidInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidInstruments.GetHyperliquidInstrumentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseInstrument` | `apiResponseInstrumentSchema` | `src/models/api-response-instrument.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listHyperliquidInstruments

- **Signature**: `listHyperliquidInstruments(options?: RequestOptions): ApiPromise<ApiResponseInstrumentArray, HyperliquidInstruments.ListHyperliquidInstrumentsError>`
- **Wire**: `GET /v1/hyperliquid/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseInstrumentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidInstruments.ListHyperliquidInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseInstrumentArray` | `apiResponseInstrumentArraySchema` | `src/models/api-response-instrument-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

