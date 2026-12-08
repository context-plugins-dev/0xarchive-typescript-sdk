<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidOrders — operations

Accessor: `client.hyperliquidOrders` · Source: `src/resources/hyperliquid-orders.ts` · 7 operations · Request and error types: namespace `HyperliquidOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidOrderFlow

- **Signature**: `getHyperliquidOrderFlow(request: HyperliquidOrders.GetHyperliquidOrderFlowRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrdersFlowResponse, HyperliquidOrders.GetHyperliquidOrderFlowError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/flow`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrdersFlowResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidOrderFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidOrderFlowRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `interval` | `query` | — | `Interval0XarchiveHip3BuilderPerpsOrdersApi` | no | `Interval0XarchiveHip3BuilderPerpsOrdersApi._1M` |
| `granularity` | `query` | — | `Granularity` | no | `Granularity._1M` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XarchiveHip3BuilderPerpsOrdersApi` | `interval0XarchiveHip3BuilderPerpsOrdersApiSchema` | `src/models/interval0-xarchive-hip3-builder-perps-orders-api.ts` |
| `Granularity` | `granularitySchema` | `src/models/granularity.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1HyperliquidOrdersFlowResponse` | `v1HyperliquidOrdersFlowResponseSchema` | `src/models/v1-hyperliquid-orders-flow-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidOrderHistory

- **Signature**: `getHyperliquidOrderHistory(request: HyperliquidOrders.GetHyperliquidOrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrdersHistoryResponse, HyperliquidOrders.GetHyperliquidOrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidOrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidOrderHistoryRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `status` | `query` | — | `string` | no | — |
| `orderType` | `query` | `order_type` | `string` | no | — |
| `triggered` | `query` | — | `boolean` | no | — |
| `user` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1HyperliquidOrdersHistoryResponse` | `v1HyperliquidOrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-orders-history-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidTpsl

- **Signature**: `getHyperliquidTpsl(request: HyperliquidOrders.GetHyperliquidTpslRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrdersTpslResponse, HyperliquidOrders.GetHyperliquidTpslError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/tpsl`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrdersTpslResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTpslError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTpslRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `user` | `query` | — | `string` | no | — |
| `triggered` | `query` | — | `boolean` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1HyperliquidOrdersTpslResponse` | `v1HyperliquidOrdersTpslResponseSchema` | `src/models/v1-hyperliquid-orders-tpsl-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidTriggerLevels

- **Signature**: `getHyperliquidTriggerLevels(request: HyperliquidOrders.GetHyperliquidTriggerLevelsRequest, options?: RequestOptions): ApiPromise<ApiResponseTriggerLevels, HyperliquidOrders.GetHyperliquidTriggerLevelsError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/trigger-levels`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTriggerLevels`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTriggerLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTriggerLevelsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `SideBid` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SideBid` | `sideBidSchema` | `src/models/side-bid.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTriggerLevels` | `apiResponseTriggerLevelsSchema` | `src/models/api-response-trigger-levels.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidTriggerLevelsHistory

- **Signature**: `getHyperliquidTriggerLevelsHistory(request: HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseTriggerLevelsHistory, HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/trigger-levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTriggerLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `24` |
| `summary` | `query` | — | `boolean` | no | `false` |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `SideBid` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `SideBid` | `sideBidSchema` | `src/models/side-bid.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTriggerLevelsHistory` | `apiResponseTriggerLevelsHistorySchema` | `src/models/api-response-trigger-levels-history.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidTwap

- **Signature**: `getHyperliquidTwap(request: HyperliquidOrders.GetHyperliquidTwapRequest, options?: RequestOptions): ApiPromise<ApiResponseTwapArray, HyperliquidOrders.GetHyperliquidTwapError>`
- **Wire**: `GET /v1/hyperliquid/twap/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTwapRequest` (6):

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
| `ApiResponseTwapArray` | `apiResponseTwapArraySchema` | `src/models/api-response-twap-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidUserTwap

- **Signature**: `getHyperliquidUserTwap(request: HyperliquidOrders.GetHyperliquidUserTwapRequest, options?: RequestOptions): ApiPromise<ApiResponseTwapArray, HyperliquidOrders.GetHyperliquidUserTwapError>`
- **Wire**: `GET /v1/hyperliquid/twap/user/{user}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidUserTwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidUserTwapRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `user` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTwapArray` | `apiResponseTwapArraySchema` | `src/models/api-response-twap-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

