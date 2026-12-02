<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesOrderBook — operations

Accessor: `client.hip4OutcomesOrderBook` · Source: `src/resources/hip4-outcomes-order-book.ts` · 5 operations · Request and error types: namespace `Hip4OutcomesOrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4L4Diffs

- **Signature**: `getHip4L4Diffs(request: Hip4OutcomesOrderBook.GetHip4L4DiffsRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip4OrderbookL4DiffsResponse, Hip4OutcomesOrderBook.GetHip4L4DiffsError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orderbook/{symbol}/l4/diffs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip4OrderbookL4DiffsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrderBook.GetHip4L4DiffsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrderBook.GetHip4L4DiffsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1HyperliquidHip4OrderbookL4DiffsResponse` | `v1HyperliquidHip4OrderbookL4DiffsResponseSchema` | `src/models/v1-hyperliquid-hip4-orderbook-l4-diffs-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4L4History

- **Signature**: `getHip4L4History(request: Hip4OutcomesOrderBook.GetHip4L4HistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBookArray, Hip4OutcomesOrderBook.GetHip4L4HistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orderbook/{symbol}/l4/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrderBook.GetHip4L4HistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrderBook.GetHip4L4HistoryRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL4OrderBookArray` | `apiResponseL4OrderBookArraySchema` | `src/models/api-response-l4-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4L4Orderbook

- **Signature**: `getHip4L4Orderbook(request: Hip4OutcomesOrderBook.GetHip4L4OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBook, Hip4OutcomesOrderBook.GetHip4L4OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orderbook/{symbol}/l4`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrderBook.GetHip4L4OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrderBook.GetHip4L4OrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL4OrderBook` | `apiResponseL4OrderBookSchema` | `src/models/api-response-l4-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4Orderbook

- **Signature**: `getHip4Orderbook(request: Hip4OutcomesOrderBook.GetHip4OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook, Hip4OutcomesOrderBook.GetHip4OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrderBook.GetHip4OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrderBook.GetHip4OrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4OrderbookHistory

- **Signature**: `getHip4OrderbookHistory(request: Hip4OutcomesOrderBook.GetHip4OrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip4/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOrderBook.GetHip4OrderbookHistoryRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `depth` | `query` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBookArray` | `apiResponseOrderBookArraySchema` | `src/models/api-response-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

