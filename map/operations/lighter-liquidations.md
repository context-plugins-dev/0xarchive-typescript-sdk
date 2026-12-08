<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterLiquidations — operations

Accessor: `client.lighterLiquidations` · Source: `src/resources/lighter-liquidations.ts` · 2 operations · Request and error types: namespace `LighterLiquidations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterLiquidationVolume

- **Signature**: `getLighterLiquidationVolume(request: LighterLiquidations.GetLighterLiquidationVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterLiquidationVolumeArray, LighterLiquidations.GetLighterLiquidationVolumeError>`
- **Wire**: `GET /v1/lighter/liquidations/{symbol}/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterLiquidationVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterLiquidations.GetLighterLiquidationVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterLiquidations.GetLighterLiquidationVolumeRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `interval` | `query` | — | `Interval` | no | `Interval._1H` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterLiquidationVolumeArray` | `apiResponseLighterLiquidationVolumeArraySchema` | `src/models/api-response-lighter-liquidation-volume-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLighterLiquidations

- **Signature**: `getLighterLiquidations(request: LighterLiquidations.GetLighterLiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterLiquidationArray, LighterLiquidations.GetLighterLiquidationsError>`
- **Wire**: `GET /v1/lighter/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterLiquidationArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterLiquidations.GetLighterLiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterLiquidations.GetLighterLiquidationsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterLiquidationArray` | `apiResponseLighterLiquidationArraySchema` | `src/models/api-response-lighter-liquidation-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

