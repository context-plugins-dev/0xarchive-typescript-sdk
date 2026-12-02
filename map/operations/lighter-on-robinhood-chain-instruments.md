<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainInstruments — operations

Accessor: `client.lighterOnRobinhoodChainInstruments` · Source: `src/resources/lighter-on-robinhood-chain-instruments.ts` · 2 operations · Request and error types: namespace `LighterOnRobinhoodChainInstruments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRhLighterInstrument

- **Signature**: `getRhLighterInstrument(request: LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi, LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError>`
- **Wire**: `GET /v1/rh-lighter/instruments/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi` | `apiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema` | `src/models/api-response-lighter-instrument0-xarchive-lighter-on-robinhood-chain-instruments-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listRhLighterInstruments

- **Signature**: `listRhLighterInstruments(request?: LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi, LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError>`
- **Wire**: `GET /v1/rh-lighter/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi` | `apiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema` | `src/models/api-response-lighter-instrument-array0-xarchive-lighter-on-robinhood-chain-instruments-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

