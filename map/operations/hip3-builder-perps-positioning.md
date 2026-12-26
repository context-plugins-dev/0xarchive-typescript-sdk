<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsPositioning — operations

Accessor: `client.hip3BuilderPerpsPositioning` · Source: `src/resources/hip3-builder-perps-positioning.ts` · 1 operation · Request and error types: namespace `Hip3BuilderPerpsPositioning`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3Positioning

- **Signature**: `getHip3Positioning(request: Hip3BuilderPerpsPositioning.GetHip3PositioningRequest, options?: RequestOptions): ApiPromise<ApiResponsePositioningArray, Hip3BuilderPerpsPositioning.GetHip3PositioningError>`
- **Wire**: `GET /v1/hyperliquid/hip3/positioning`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositioningArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositioning.GetHip3PositioningError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositioning.GetHip3PositioningRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `window` | `query` | — | `WindowGetHip3Positioning` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `WindowGetHip3Positioning` | `windowGetHip3PositioningSchema` | `src/models/window-get-hip3-positioning.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositioningArray` | `apiResponsePositioningArraySchema` | `src/models/api-response-positioning-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

