<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidBreadth — operations

Accessor: `client.hyperliquidBreadth` · Source: `src/resources/hyperliquid-breadth.ts` · 2 operations · Request and error types: namespace `HyperliquidBreadth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getBreadthAboveVwap

- **Signature**: `getBreadthAboveVwap(request?: HyperliquidBreadth.GetBreadthAboveVwapRequest, options?: RequestOptions): ApiPromise<ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi, HyperliquidBreadth.GetBreadthAboveVwapError>`
- **Wire**: `GET /v1/hyperliquid/breadth/above-vwap`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidBreadth.GetBreadthAboveVwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidBreadth.GetBreadthAboveVwapRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `interval` | `query` | — | `Interval0XArchiveHyperliquidBreadthApi` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XArchiveHyperliquidBreadthApi` | `interval0XArchiveHyperliquidBreadthApiSchema` | `src/models/interval0-xarchive-hyperliquid-breadth-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi` | `apiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApiSchema` | `src/models/api-response-breadth-snapshot-array0-xarchive-hyperliquid-breadth-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getBreadthAboveVwapCurrent

- **Signature**: `getBreadthAboveVwapCurrent(request?: HyperliquidBreadth.GetBreadthAboveVwapCurrentRequest, options?: RequestOptions): ApiPromise<ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi, HyperliquidBreadth.GetBreadthAboveVwapCurrentError>`
- **Wire**: `GET /v1/hyperliquid/breadth/above-vwap/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidBreadth.GetBreadthAboveVwapCurrentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidBreadth.GetBreadthAboveVwapCurrentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi` | `apiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApiSchema` | `src/models/api-response-breadth-snapshot0-xarchive-hyperliquid-breadth-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

