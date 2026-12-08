<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesOrders — operations

Accessor: `client.hip4OutcomesOrders` · Source: `src/resources/hip4-outcomes-orders.ts` · 5 operations · Request and error types: namespace `Hip4OutcomesOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4OrderFlow

- **Signature**: `getHip4OrderFlow(request: Hip4OutcomesOrders.GetHip4OrderFlowRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrdersFlowResponse, Hip4OutcomesOrders.GetHip4OrderFlowError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orders/{symbol}/flow`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrdersFlowResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4OrderFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4OrderFlowRequest` (8):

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
| `V1HyperliquidHip4OrdersFlowResponse` | `v1HyperliquidHip4OrdersFlowResponseSchema` | `src/models/v1-hyperliquid-hip4-orders-flow-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip4OrderHistory

- **Signature**: `getHip4OrderHistory(request: Hip4OutcomesOrders.GetHip4OrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrdersHistoryResponse, Hip4OutcomesOrders.GetHip4OrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4OrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4OrderHistoryRequest` (10):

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
| `V1HyperliquidHip4OrdersHistoryResponse` | `v1HyperliquidHip4OrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-hip4-orders-history-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip4Tpsl

- **Signature**: `getHip4Tpsl(request: Hip4OutcomesOrders.GetHip4TpslRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrdersTpslResponse, Hip4OutcomesOrders.GetHip4TpslError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orders/{symbol}/tpsl`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrdersTpslResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4TpslError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4TpslRequest` (8):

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
| `V1HyperliquidHip4OrdersTpslResponse` | `v1HyperliquidHip4OrdersTpslResponseSchema` | `src/models/v1-hyperliquid-hip4-orders-tpsl-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip4Twap

- **Signature**: `getHip4Twap(request: Hip4OutcomesOrders.GetHip4TwapRequest, options?: RequestOptions): ApiPromise<ApiResponseTwapArray, Hip4OutcomesOrders.GetHip4TwapError>`
- **Wire**: `GET /v1/hyperliquid/hip4/twap/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4TwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4TwapRequest` (6):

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

### getHip4UserTwap

- **Signature**: `getHip4UserTwap(request: Hip4OutcomesOrders.GetHip4UserTwapRequest, options?: RequestOptions): ApiPromise<ApiResponseTwapArray, Hip4OutcomesOrders.GetHip4UserTwapError>`
- **Wire**: `GET /v1/hyperliquid/hip4/twap/user/{user}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrders.GetHip4UserTwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrders.GetHip4UserTwapRequest` (6):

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

