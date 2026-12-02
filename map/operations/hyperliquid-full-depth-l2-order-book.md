<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidFullDepthL2OrderBook — operations

Accessor: `client.hyperliquidFullDepthL2OrderBook` · Source: `src/resources/hyperliquid-full-depth-l2-order-book.ts` · 3 operations · Request and error types: namespace `HyperliquidFullDepthL2OrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidFullDepthL2Diffs

- **Signature**: `getHyperliquidFullDepthL2Diffs(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsRequest, options?: RequestOptions): ApiPromise<ApiResponseL2OrderBookDiffArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l2/diffs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL2OrderBookDiffArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL2OrderBookDiffArray` | `apiResponseL2OrderBookDiffArraySchema` | `src/models/api-response-l2-order-book-diff-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidFullDepthL2History

- **Signature**: `getHyperliquidFullDepthL2History(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFullDepthL2OrderBookArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l2/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFullDepthL2OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseFullDepthL2OrderBookArray` | `apiResponseFullDepthL2OrderBookArraySchema` | `src/models/api-response-full-depth-l2-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidFullDepthL2Orderbook

- **Signature**: `getHyperliquidFullDepthL2Orderbook(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseFullDepthL2OrderBook, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l2`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFullDepthL2OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseFullDepthL2OrderBook` | `apiResponseFullDepthL2OrderBookSchema` | `src/models/api-response-full-depth-l2-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

