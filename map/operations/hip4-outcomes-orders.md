<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesOrders — operations

Accessor: `client.hip4OutcomesOrders` · Source: `src/resources/hip4-outcomes-orders.ts` · 3 operations · Request and error types: namespace `Hip4OutcomesOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4OrderFlow

- **Signature**: `getHip4OrderFlow(request: Hip4OutcomesOrders.GetHip4OrderFlowRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrdersFlowResponse, Hip4OutcomesOrders.GetHip4OrderFlowError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orders/{symbol}/flow`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrdersFlowResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4OrderFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4OrderFlowRequest` (6):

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
| `V1HyperliquidHip4OrdersFlowResponse` | `v1HyperliquidHip4OrdersFlowResponseSchema` | `src/models/v1-hyperliquid-hip4-orders-flow-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4OrderHistory

- **Signature**: `getHip4OrderHistory(request: Hip4OutcomesOrders.GetHip4OrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrdersHistoryResponse, Hip4OutcomesOrders.GetHip4OrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4OrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4OrderHistoryRequest` (9):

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
| `V1HyperliquidHip4OrdersHistoryResponse` | `v1HyperliquidHip4OrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-hip4-orders-history-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4Tpsl

- **Signature**: `getHip4Tpsl(request: Hip4OutcomesOrders.GetHip4TpslRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrdersTpslResponse, Hip4OutcomesOrders.GetHip4TpslError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orders/{symbol}/tpsl`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrdersTpslResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4TpslError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4TpslRequest` (6):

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
| `V1HyperliquidHip4OrdersTpslResponse` | `v1HyperliquidHip4OrdersTpslResponseSchema` | `src/models/v1-hyperliquid-hip4-orders-tpsl-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

