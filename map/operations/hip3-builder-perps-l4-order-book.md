<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsL4OrderBook — operations

Accessor: `client.hip3BuilderPerpsL4OrderBook` · Source: `src/resources/hip3-builder-perps-l4-order-book.ts` · 3 operations · Request and error types: namespace `Hip3BuilderPerpsL4OrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3L4Diffs

- **Signature**: `getHip3L4Diffs(request: Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsRequest, options?: RequestOptions): ApiPromise<V1HyperliquidHip3OrderbookL4DiffsResponse, Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orderbook/{symbol}/l4/diffs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidHip3OrderbookL4DiffsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1HyperliquidHip3OrderbookL4DiffsResponse` | `v1HyperliquidHip3OrderbookL4DiffsResponseSchema` | `src/models/v1-hyperliquid-hip3-orderbook-l4-diffs-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3L4History

- **Signature**: `getHip3L4History(request: Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBookArray, Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orderbook/{symbol}/l4/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryRequest` (5):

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

### getHip3L4Orderbook

- **Signature**: `getHip3L4Orderbook(request: Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBook, Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orderbook/{symbol}/l4`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL4OrderBook` | `apiResponseL4OrderBookSchema` | `src/models/api-response-l4-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

