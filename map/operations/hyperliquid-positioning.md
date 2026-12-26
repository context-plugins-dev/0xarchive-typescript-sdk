<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidPositioning — operations

Accessor: `client.hyperliquidPositioning` · Source: `src/resources/hyperliquid-positioning.ts` · 1 operation · Request and error types: namespace `HyperliquidPositioning`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPositioning

- **Signature**: `getPositioning(request: HyperliquidPositioning.GetPositioningRequest, options?: RequestOptions): ApiPromise<ApiResponsePositioningArray, HyperliquidPositioning.GetPositioningError>`
- **Wire**: `GET /v1/hyperliquid/positioning`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositioningArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositioning.GetPositioningError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositioning.GetPositioningRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `window` | `query` | — | `WindowGetPositioning` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WindowGetPositioning` | `windowGetPositioningSchema` | `src/models/window-get-positioning.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositioningArray` | `apiResponsePositioningArraySchema` | `src/models/api-response-positioning-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

