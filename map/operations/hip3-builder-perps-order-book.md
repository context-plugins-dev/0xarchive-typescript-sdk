<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsOrderBook — operations

Accessor: `client.hip3BuilderPerpsOrderBook` · Source: `src/resources/hip3-builder-perps-order-book.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsOrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3Orderbook

- **Signature**: `getHip3Orderbook(request: Hip3BuilderPerpsOrderBook.GetHip3OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook, Hip3BuilderPerpsOrderBook.GetHip3OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrderBook.GetHip3OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrderBook.GetHip3OrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3OrderbookHistory

- **Signature**: `getHip3OrderbookHistory(request: Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryRequest` (6):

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

