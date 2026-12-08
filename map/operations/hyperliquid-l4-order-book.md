<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidL4OrderBook — operations

Accessor: `client.hyperliquidL4OrderBook` · Source: `src/resources/hyperliquid-l4-order-book.ts` · 3 operations · Request and error types: namespace `HyperliquidL4OrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidL4Diffs

- **Signature**: `getHyperliquidL4Diffs(request: HyperliquidL4OrderBook.GetHyperliquidL4DiffsRequest, options?: RequestOptions): ApiPromise<V1HyperliquidOrderbookL4DiffsResponse, HyperliquidL4OrderBook.GetHyperliquidL4DiffsError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l4/diffs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1HyperliquidOrderbookL4DiffsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidL4OrderBook.GetHyperliquidL4DiffsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidL4OrderBook.GetHyperliquidL4DiffsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `V1HyperliquidOrderbookL4DiffsResponse` | `v1HyperliquidOrderbookL4DiffsResponseSchema` | `src/models/v1-hyperliquid-orderbook-l4-diffs-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidL4History

- **Signature**: `getHyperliquidL4History(request: HyperliquidL4OrderBook.GetHyperliquidL4HistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBookArray, HyperliquidL4OrderBook.GetHyperliquidL4HistoryError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l4/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidL4OrderBook.GetHyperliquidL4HistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidL4OrderBook.GetHyperliquidL4HistoryRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `10` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseL4OrderBookArray` | `apiResponseL4OrderBookArraySchema` | `src/models/api-response-l4-order-book-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidL4Orderbook

- **Signature**: `getHyperliquidL4Orderbook(request: HyperliquidL4OrderBook.GetHyperliquidL4OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseL4OrderBook, HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l4`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL4OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidL4OrderBook.GetHyperliquidL4OrderbookRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `timestamp` | `query` | — | `TimeInput` | no |
| `depth` | `query` | — | `number` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseL4OrderBook` | `apiResponseL4OrderBookSchema` | `src/models/api-response-l4-order-book.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

