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
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | yes | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |
| `interval` | `query` | `Interval` | no | `Interval._1H` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `ApiResponseLiquidationVolumeArray` | `apiResponseLiquidationVolumeArraySchema` | `src/models/api-response-liquidation-volume-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3Liquidations

- **Signature**: `getHip3Liquidations(request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsLiquidations.GetHip3LiquidationsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | yes | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLiquidationArray` | `apiResponseLiquidationArraySchema` | `src/models/api-response-liquidation-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

