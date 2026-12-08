<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsLiquidations — operations

Accessor: `client.hip3BuilderPerpsLiquidations` · Source: `src/resources/hip3-builder-perps-liquidations.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsLiquidations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3LiquidationVolume

- **Signature**: `getHip3LiquidationVolume(request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationVolumeArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError>`
- **Wire**: `GET /v1/hyperliquid/hip3/liquidations/{symbol}/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeRequest` (7):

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
| `ApiResponseLiquidationVolumeArray` | `apiResponseLiquidationVolumeArraySchema` | `src/models/api-response-liquidation-volume-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3Liquidations

- **Signature**: `getHip3Liquidations(request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsLiquidations.GetHip3LiquidationsRequest` (6):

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
| `ApiResponseLiquidationArray` | `apiResponseLiquidationArraySchema` | `src/models/api-response-liquidation-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

