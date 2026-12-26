<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidUsdcFlows — operations

Accessor: `client.hyperliquidUsdcFlows` · Source: `src/resources/hyperliquid-usdc-flows.ts` · 2 operations · Request and error types: namespace `HyperliquidUsdcFlows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getUsdcFlowVolume

- **Signature**: `getUsdcFlowVolume(request?: HyperliquidUsdcFlows.GetUsdcFlowVolumeRequest, options?: RequestOptions): ApiPromise<ApiResponseUsdcFlowVolumeArray, HyperliquidUsdcFlows.GetUsdcFlowVolumeError>`
- **Wire**: `GET /v1/hyperliquid/usdc-flows/volume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseUsdcFlowVolumeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidUsdcFlows.GetUsdcFlowVolumeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidUsdcFlows.GetUsdcFlowVolumeRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval` | no | `Interval._1H` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseUsdcFlowVolumeArray` | `apiResponseUsdcFlowVolumeArraySchema` | `src/models/api-response-usdc-flow-volume-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getUsdcFlows

- **Signature**: `getUsdcFlows(request?: HyperliquidUsdcFlows.GetUsdcFlowsRequest, options?: RequestOptions): ApiPromise<ApiResponseUsdcFlowEventArray, HyperliquidUsdcFlows.GetUsdcFlowsError>`
- **Wire**: `GET /v1/hyperliquid/usdc-flows`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseUsdcFlowEventArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidUsdcFlows.GetUsdcFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidUsdcFlows.GetUsdcFlowsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `minUsd` | `query` | `min_usd` | `number` | no | `0` |
| `kind` | `query` | — | `KindGetUsdcFlows` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `KindGetUsdcFlows` | `kindGetUsdcFlowsSchema` | `src/models/kind-get-usdc-flows.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseUsdcFlowEventArray` | `apiResponseUsdcFlowEventArraySchema` | `src/models/api-response-usdc-flow-event-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

