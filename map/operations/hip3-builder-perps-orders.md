<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsOrders — operations

Accessor: `client.hip3BuilderPerpsOrders` · Source: `src/resources/hip3-builder-perps-orders.ts` · 5 operations · Request and error types: namespace `Hip3BuilderPerpsOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3OrderFlow

- **Signature**: `getHip3OrderFlow(request: Hip3BuilderPerpsOrders.GetHip3OrderFlowRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrdersFlowResponse, Hip3BuilderPerpsOrders.GetHip3OrderFlowError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/flow`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrdersFlowResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3OrderFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3OrderFlowRequest` (8):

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
| `V1HyperliquidHip3OrdersFlowResponse` | `v1HyperliquidHip3OrdersFlowResponseSchema` | `src/models/v1-hyperliquid-hip3-orders-flow-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3OrderHistory

- **Signature**: `getHip3OrderHistory(request: Hip3BuilderPerpsOrders.GetHip3OrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrdersHistoryResponse, Hip3BuilderPerpsOrders.GetHip3OrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3OrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3OrderHistoryRequest` (10):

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
| `V1HyperliquidHip3OrdersHistoryResponse` | `v1HyperliquidHip3OrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-hip3-orders-history-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3Tpsl

- **Signature**: `getHip3Tpsl(request: Hip3BuilderPerpsOrders.GetHip3TpslRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrdersTpslResponse, Hip3BuilderPerpsOrders.GetHip3TpslError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/tpsl`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrdersTpslResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3TpslError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3TpslRequest` (8):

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
| `V1HyperliquidHip3OrdersTpslResponse` | `v1HyperliquidHip3OrdersTpslResponseSchema` | `src/models/v1-hyperliquid-hip3-orders-tpsl-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3Twap

- **Signature**: `getHip3Twap(request: Hip3BuilderPerpsOrders.GetHip3TwapRequest, options?: RequestOptions): ApiPromise<ApiResponseTwapArray, Hip3BuilderPerpsOrders.GetHip3TwapError>`
- **Wire**: `GET /v1/hyperliquid/hip3/twap/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3TwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3TwapRequest` (6):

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

### getHip3UserTwap

- **Signature**: `getHip3UserTwap(request: Hip3BuilderPerpsOrders.GetHip3UserTwapRequest, options?: RequestOptions): ApiPromise<ApiResponseTwapArray, Hip3BuilderPerpsOrders.GetHip3UserTwapError>`
- **Wire**: `GET /v1/hyperliquid/hip3/twap/user/{user}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrders.GetHip3UserTwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrders.GetHip3UserTwapRequest` (6):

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

