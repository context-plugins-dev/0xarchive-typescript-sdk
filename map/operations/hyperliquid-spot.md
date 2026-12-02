<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidSpot — operations

Accessor: `client.hyperliquidSpot` · Source: `src/resources/hyperliquid-spot.ts` · 12 operations · Request and error types: namespace `HyperliquidSpot`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidSpotFreshness

- **Signature**: `getHyperliquidSpotFreshness(request: HyperliquidSpot.GetHyperliquidSpotFreshnessRequest, options?: RequestOptions): ApiPromise<ApiResponseSpotFreshness, HyperliquidSpot.GetHyperliquidSpotFreshnessError>`
- **Wire**: `GET /v1/hyperliquid/spot/freshness/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseSpotFreshness`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotFreshnessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotFreshnessRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseSpotFreshness` | `apiResponseSpotFreshnessSchema` | `src/models/api-response-spot-freshness.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotL4Diffs

- **Signature**: `getHyperliquidSpotL4Diffs(request: HyperliquidSpot.GetHyperliquidSpotL4DiffsRequest, options?: RequestOptions): ApiPromise<V1HyperliquidSpotOrderbookL4DiffsResponse, HyperliquidSpot.GetHyperliquidSpotL4DiffsError>`
- **Wire**: `GET /v1/hyperliquid/spot/orderbook/{symbol}/l4/diffs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidSpotOrderbookL4DiffsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotL4DiffsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotL4DiffsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1HyperliquidSpotOrderbookL4DiffsResponse` | `v1HyperliquidSpotOrderbookL4DiffsResponseSchema` | `src/models/v1-hyperliquid-spot-orderbook-l4-diffs-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotL4History

- **Signature**: `getHyperliquidSpotL4History(request: HyperliquidSpot.GetHyperliquidSpotL4HistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBookArray, HyperliquidSpot.GetHyperliquidSpotL4HistoryError>`
- **Wire**: `GET /v1/hyperliquid/spot/orderbook/{symbol}/l4/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotL4HistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotL4HistoryRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `10` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL4OrderBookArray` | `apiResponseL4OrderBookArraySchema` | `src/models/api-response-l4-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotL4Orderbook

- **Signature**: `getHyperliquidSpotL4Orderbook(request: HyperliquidSpot.GetHyperliquidSpotL4OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBook, HyperliquidSpot.GetHyperliquidSpotL4OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/spot/orderbook/{symbol}/l4`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotL4OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotL4OrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL4OrderBook` | `apiResponseL4OrderBookSchema` | `src/models/api-response-l4-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotOrderHistory

- **Signature**: `getHyperliquidSpotOrderHistory(request: HyperliquidSpot.GetHyperliquidSpotOrderHistoryRequest, options?: RequestOptions): ApiPromise<V1HyperliquidSpotOrdersHistoryResponse, HyperliquidSpot.GetHyperliquidSpotOrderHistoryError>`
- **Wire**: `GET /v1/hyperliquid/spot/orders/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidSpotOrdersHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotOrderHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotOrderHistoryRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1HyperliquidSpotOrdersHistoryResponse` | `v1HyperliquidSpotOrdersHistoryResponseSchema` | `src/models/v1-hyperliquid-spot-orders-history-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotOrderbook

- **Signature**: `getHyperliquidSpotOrderbook(request: HyperliquidSpot.GetHyperliquidSpotOrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook, HyperliquidSpot.GetHyperliquidSpotOrderbookError>`
- **Wire**: `GET /v1/hyperliquid/spot/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotOrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotOrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `TimestampModel` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimestampModel` | `timestampModelSchema` | `src/models/unions/timestamp-model.ts` |
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotPair

- **Signature**: `getHyperliquidSpotPair(request: HyperliquidSpot.GetHyperliquidSpotPairRequest, options?: RequestOptions): ApiPromise<ApiResponseSpotPair, HyperliquidSpot.GetHyperliquidSpotPairError>`
- **Wire**: `GET /v1/hyperliquid/spot/pairs/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseSpotPair`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotPairError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotPairRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseSpotPair` | `apiResponseSpotPairSchema` | `src/models/api-response-spot-pair.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotPairs

- **Signature**: `getHyperliquidSpotPairs(options?: RequestOptions): ApiPromise<ApiResponseSpotPairArray, HyperliquidSpot.GetHyperliquidSpotPairsError>`
- **Wire**: `GET /v1/hyperliquid/spot/pairs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseSpotPairArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotPairsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseSpotPairArray` | `apiResponseSpotPairArraySchema` | `src/models/api-response-spot-pair-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotTrades

- **Signature**: `getHyperliquidSpotTrades(request: HyperliquidSpot.GetHyperliquidSpotTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, HyperliquidSpot.GetHyperliquidSpotTradesError>`
- **Wire**: `GET /v1/hyperliquid/spot/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotTradesRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `Start` | no | — |
| `end` | `query` | `End` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Start` | `startSchema` | `src/models/unions/start.ts` |
| `End` | `endSchema` | `src/models/unions/end.ts` |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotTwap

- **Signature**: `getHyperliquidSpotTwap(request: HyperliquidSpot.GetHyperliquidSpotTwapRequest, options?: RequestOptions): ApiPromise<ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotTwapError>`
- **Wire**: `GET /v1/hyperliquid/spot/twap/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseSpotTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotTwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotTwapRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `Start` | no | — |
| `end` | `query` | `End` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Start` | `startSchema` | `src/models/unions/start.ts` |
| `End` | `endSchema` | `src/models/unions/end.ts` |
| `ApiResponseSpotTwapArray` | `apiResponseSpotTwapArraySchema` | `src/models/api-response-spot-twap-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidSpotUserTwap

- **Signature**: `getHyperliquidSpotUserTwap(request: HyperliquidSpot.GetHyperliquidSpotUserTwapRequest, options?: RequestOptions): ApiPromise<ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotUserTwapError>`
- **Wire**: `GET /v1/hyperliquid/spot/twap/user/{user}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseSpotTwapArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetHyperliquidSpotUserTwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetHyperliquidSpotUserTwapRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `user` | `path` | `string` | yes | — |
| `start` | `query` | `Start` | no | — |
| `end` | `query` | `End` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Start` | `startSchema` | `src/models/unions/start.ts` |
| `End` | `endSchema` | `src/models/unions/end.ts` |
| `ApiResponseSpotTwapArray` | `apiResponseSpotTwapArraySchema` | `src/models/api-response-spot-twap-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getSpotTradesRecent

- **Signature**: `getSpotTradesRecent(request: HyperliquidSpot.GetSpotTradesRecentRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, HyperliquidSpot.GetSpotTradesRecentError>`
- **Wire**: `GET /v1/hyperliquid/spot/trades/{symbol}/recent`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpot.GetSpotTradesRecentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpot.GetSpotTradesRecentRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

