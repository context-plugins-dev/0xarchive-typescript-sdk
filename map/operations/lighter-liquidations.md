<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterLiquidations — operations

Accessor: `client.lighterLiquidations` · Source: `src/resources/lighter-liquidations.ts` · 2 operations · Request and error types: namespace `LighterLiquidations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterLiquidationVolume

- **Signature**: `getLighterLiquidationVolume(request: LighterLiquidations.GetLighterLiquidationVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationVolumeArray, LighterLiquidations.GetLighterLiquidationVolumeError>`
- **Wire**: `GET /v1/lighter/liquidations/{symbol}/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterLiquidations.GetLighterLiquidationVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterLiquidations.GetLighterLiquidationVolumeRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `interval` | `query` | `Interval` | no | `Interval._1H` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `ApiResponseLiquidationVolumeArray` | `apiResponseLiquidationVolumeArraySchema` | `src/models/api-response-liquidation-volume-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterLiquidations

- **Signature**: `getLighterLiquidations(request: LighterLiquidations.GetLighterLiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterLiquidationArray, LighterLiquidations.GetLighterLiquidationsError>`
- **Wire**: `GET /v1/lighter/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterLiquidationArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterLiquidations.GetLighterLiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterLiquidations.GetLighterLiquidationsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLighterLiquidationArray` | `apiResponseLighterLiquidationArraySchema` | `src/models/api-response-lighter-liquidation-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

