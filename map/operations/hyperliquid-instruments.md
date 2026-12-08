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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidInstruments.GetHyperliquidInstrumentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseInstrument` | `apiResponseInstrumentSchema` | `src/models/api-response-instrument.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listHyperliquidInstruments

- **Signature**: `listHyperliquidInstruments(request?: HyperliquidInstruments.ListHyperliquidInstrumentsRequest, options?: RequestOptions): ApiPromise<ApiResponseInstrumentArray, HyperliquidInstruments.ListHyperliquidInstrumentsError>`
- **Wire**: `GET /v1/hyperliquid/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseInstrumentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidInstruments.ListHyperliquidInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidInstruments.ListHyperliquidInstrumentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseInstrumentArray` | `apiResponseInstrumentArraySchema` | `src/models/api-response-instrument-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

