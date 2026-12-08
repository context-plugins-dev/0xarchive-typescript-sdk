<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidBreadth — operations

Accessor: `client.hyperliquidBreadth` · Source: `src/resources/hyperliquid-breadth.ts` · 4 operations · Request and error types: namespace `HyperliquidBreadth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBreadthAboveMa

- **Signature**: `getBreadthAboveMa(request: HyperliquidBreadth.GetBreadthAboveMaRequest, options?: RequestOptions): ApiPromise<ApiResponseMaBreadthReadingArray, HyperliquidBreadth.GetBreadthAboveMaError>`
- **Wire**: `GET /v1/hyperliquid/breadth/above-ma`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMaBreadthReadingArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidBreadth.GetBreadthAboveMaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidBreadth.GetBreadthAboveMaRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `n` | `query` | — | `NVariantBhuskm` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval` | no | `Interval._1M` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `NVariantBhuskm` | `nVariantBhuskmSchema` | `src/models/nvariant-bhuskm.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMaBreadthReadingArray` | `apiResponseMaBreadthReadingArraySchema` | `src/models/api-response-ma-breadth-reading-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getBreadthAboveMaCurrent

- **Signature**: `getBreadthAboveMaCurrent(request: HyperliquidBreadth.GetBreadthAboveMaCurrentRequest, options?: RequestOptions): ApiPromise<ApiResponseMaBreadthReading, HyperliquidBreadth.GetBreadthAboveMaCurrentError>`
- **Wire**: `GET /v1/hyperliquid/breadth/above-ma/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMaBreadthReading`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidBreadth.GetBreadthAboveMaCurrentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidBreadth.GetBreadthAboveMaCurrentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `n` | `query` | — | `NVariantBhuskm` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `NVariantBhuskm` | `nVariantBhuskmSchema` | `src/models/nvariant-bhuskm.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMaBreadthReading` | `apiResponseMaBreadthReadingSchema` | `src/models/api-response-ma-breadth-reading.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getBreadthAboveVwap

- **Signature**: `getBreadthAboveVwap(request?: HyperliquidBreadth.GetBreadthAboveVwapRequest, options?: RequestOptions): ApiPromise<ApiResponseBreadthSnapshotArray, HyperliquidBreadth.GetBreadthAboveVwapError>`
- **Wire**: `GET /v1/hyperliquid/breadth/above-vwap`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseBreadthSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidBreadth.GetBreadthAboveVwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidBreadth.GetBreadthAboveVwapRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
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
| `ApiResponseBreadthSnapshotArray` | `apiResponseBreadthSnapshotArraySchema` | `src/models/api-response-breadth-snapshot-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getBreadthAboveVwapCurrent

- **Signature**: `getBreadthAboveVwapCurrent(request?: HyperliquidBreadth.GetBreadthAboveVwapCurrentRequest, options?: RequestOptions): ApiPromise<ApiResponseBreadthSnapshot, HyperliquidBreadth.GetBreadthAboveVwapCurrentError>`
- **Wire**: `GET /v1/hyperliquid/breadth/above-vwap/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseBreadthSnapshot`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidBreadth.GetBreadthAboveVwapCurrentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidBreadth.GetBreadthAboveVwapCurrentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseBreadthSnapshot` | `apiResponseBreadthSnapshotSchema` | `src/models/api-response-breadth-snapshot.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

