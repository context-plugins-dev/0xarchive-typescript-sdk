<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsOrders — operations

Accessor: `client.hip3BuilderPerpsOrders` · Source: `src/resources/hip3-builder-perps-orders.ts` · 3 operations · Request and error types: namespace `Hip3BuilderPerpsOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3OrderFlow

- **Signature**: `getHip3OrderFlow(request: Hip3BuilderPerpsOrders.GetHip3OrderFlowRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrdersFlowResponse, Hip3BuilderPerpsOrders.GetHip3OrderFlowError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/flow`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrdersFlowResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3OrderFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3OrderFlowRequest` (6):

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
| `V1HyperliquidHip3OrdersFlowResponse` | `v1HyperliquidHip3OrdersFlowResponseSchema` | `src/models/v1-hyperliquid-hip3-orders-flow-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3OrderHistory

- **Signature**: `getHip3OrderHistory(request: Hip3BuilderPerpsOrders.GetHip3OrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrdersHistoryResponse, Hip3BuilderPerpsOrders.GetHip3OrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3OrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3OrderHistoryRequest` (9):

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
| `V1HyperliquidHip3OrdersHistoryResponse` | `v1HyperliquidHip3OrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-hip3-orders-history-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3Tpsl

- **Signature**: `getHip3Tpsl(request: Hip3BuilderPerpsOrders.GetHip3TpslRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrdersTpslResponse, Hip3BuilderPerpsOrders.GetHip3TpslError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/tpsl`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrdersTpslResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3TpslError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3TpslRequest` (6):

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
| `V1HyperliquidHip3OrdersTpslResponse` | `v1HyperliquidHip3OrdersTpslResponseSchema` | `src/models/v1-hyperliquid-hip3-orders-tpsl-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

