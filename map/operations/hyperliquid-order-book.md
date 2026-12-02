<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidOrderBook — operations

Accessor: `client.hyperliquidOrderBook` · Source: `src/resources/hyperliquid-order-book.ts` · 2 operations · Request and error types: namespace `HyperliquidOrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidOrderbook

- **Signature**: `getHyperliquidOrderbook(request: HyperliquidOrderBook.GetHyperliquidOrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook, HyperliquidOrderBook.GetHyperliquidOrderbookError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrderBook.GetHyperliquidOrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrderBook.GetHyperliquidOrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidOrderbookHistory

- **Signature**: `getHyperliquidOrderbookHistory(request: HyperliquidOrderBook.GetHyperliquidOrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrderBook.GetHyperliquidOrderbookHistoryRequest` (6):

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

