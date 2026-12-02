<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidOrders — operations

Accessor: `client.hyperliquidOrders` · Source: `src/resources/hyperliquid-orders.ts` · 5 operations · Request and error types: namespace `HyperliquidOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidOrderFlow

- **Signature**: `getHyperliquidOrderFlow(request: HyperliquidOrders.GetHyperliquidOrderFlowRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrdersFlowResponse, HyperliquidOrders.GetHyperliquidOrderFlowError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/flow`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrdersFlowResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidOrderFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidOrderFlowRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |
| `granularity` | `query` | `Granularity` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Granularity` | `granularitySchema` | `src/models/granularity.ts` |
| `V1HyperliquidOrdersFlowResponse` | `v1HyperliquidOrdersFlowResponseSchema` | `src/models/v1-hyperliquid-orders-flow-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidOrderHistory

- **Signature**: `getHyperliquidOrderHistory(request: HyperliquidOrders.GetHyperliquidOrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrdersHistoryResponse, HyperliquidOrders.GetHyperliquidOrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidOrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidOrderHistoryRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `number` | no | — |
| `end` | `query` | — | `number` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `status` | `query` | — | `Status0XArchiveHip3BuilderPerpsOrdersApi` | no | — |
| `orderType` | `query` | `order_type` | `OrderType` | no | — |
| `triggered` | `query` | — | `boolean` | no | — |
| `user` | `query` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status0XArchiveHip3BuilderPerpsOrdersApi` | `status0XArchiveHip3BuilderPerpsOrdersApiSchema` | `src/models/status0-xarchive-hip3-builder-perps-orders-api.ts` |
| `OrderType` | `orderTypeSchema` | `src/models/order-type.ts` |
| `V1HyperliquidOrdersHistoryResponse` | `v1HyperliquidOrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-orders-history-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidTpsl

- **Signature**: `getHyperliquidTpsl(request: HyperliquidOrders.GetHyperliquidTpslRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrdersTpslResponse, HyperliquidOrders.GetHyperliquidTpslError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/tpsl`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrdersTpslResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTpslError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTpslRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |
| `user` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1HyperliquidOrdersTpslResponse` | `v1HyperliquidOrdersTpslResponseSchema` | `src/models/v1-hyperliquid-orders-tpsl-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidTriggerLevels

- **Signature**: `getHyperliquidTriggerLevels(request: HyperliquidOrders.GetHyperliquidTriggerLevelsRequest, options?: RequestOptions): ApiPromise<ApiResponseTriggerLevels, HyperliquidOrders.GetHyperliquidTriggerLevelsError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/trigger-levels`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTriggerLevels`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTriggerLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTriggerLevelsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XArchiveHip3LiquidationsApi` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XArchiveHip3LiquidationsApi` | `side0XArchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `ApiResponseTriggerLevels` | `apiResponseTriggerLevelsSchema` | `src/models/api-response-trigger-levels.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidTriggerLevelsHistory

- **Signature**: `getHyperliquidTriggerLevelsHistory(request: HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseTriggerLevelsHistory, HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/orders/{symbol}/trigger-levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTriggerLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `number` | no | — |
| `end` | `query` | — | `number` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `24` |
| `summary` | `query` | — | `boolean` | no | `false` |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XArchiveHip3LiquidationsApi` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XArchiveHip3LiquidationsApi` | `side0XArchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `ApiResponseTriggerLevelsHistory` | `apiResponseTriggerLevelsHistorySchema` | `src/models/api-response-trigger-levels-history.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

