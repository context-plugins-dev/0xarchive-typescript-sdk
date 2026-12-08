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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsRequest` (6):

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
| `ApiResponseL2OrderBookDiffArray` | `apiResponseL2OrderBookDiffArraySchema` | `src/models/api-response-l2-order-book-diff-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidFullDepthL2History

- **Signature**: `getHyperliquidFullDepthL2History(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFullDepthL2OrderBookArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l2/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFullDepthL2OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `depth` | `query` | — | `number` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFullDepthL2OrderBookArray` | `apiResponseFullDepthL2OrderBookArraySchema` | `src/models/api-response-full-depth-l2-order-book-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidFullDepthL2Orderbook

- **Signature**: `getHyperliquidFullDepthL2Orderbook(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseFullDepthL2OrderBook, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/l2`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFullDepthL2OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookRequest` (4):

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
| `ApiResponseFullDepthL2OrderBook` | `apiResponseFullDepthL2OrderBookSchema` | `src/models/api-response-full-depth-l2-order-book.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

