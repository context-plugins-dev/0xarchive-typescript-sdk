<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainLiquidations — operations

Accessor: `client.lighterOnRobinhoodChainLiquidations` · Source: `src/resources/lighter-on-robinhood-chain-liquidations.ts` · 2 operations · Request and error types: namespace `LighterOnRobinhoodChainLiquidations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRhLighterLiquidationVolume

- **Signature**: `getRhLighterLiquidationVolume(request: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterLiquidationVolumeArray, LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError>`
- **Wire**: `GET /v1/rh-lighter/liquidations/{symbol}/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterLiquidationVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `interval` | `query` | — | `Interval0XArchiveHyperliquidBreadthApi` | no | `Interval0XArchiveHyperliquidBreadthApi._1H` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XArchiveHyperliquidBreadthApi` | `interval0XArchiveHyperliquidBreadthApiSchema` | `src/models/interval0-xarchive-hyperliquid-breadth-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterLiquidationVolumeArray` | `apiResponseLighterLiquidationVolumeArraySchema` | `src/models/api-response-lighter-liquidation-volume-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterLiquidations

- **Signature**: `getRhLighterLiquidations(request: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi, LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError>`
- **Wire**: `GET /v1/rh-lighter/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsRequest` (6):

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
| `ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi` | `apiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema` | `src/models/api-response-lighter-liquidation-array0-xarchive-lighter-on-robinhood-chain-liquidations-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

