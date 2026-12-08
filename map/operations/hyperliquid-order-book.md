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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrderBook.GetHyperliquidOrderbookRequest` (4):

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
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidOrderbookHistory

- **Signature**: `getHyperliquidOrderbookHistory(request: HyperliquidOrderBook.GetHyperliquidOrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError>`
- **Wire**: `GET /v1/hyperliquid/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidOrderBook.GetHyperliquidOrderbookHistoryRequest` (7):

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
| `ApiResponseOrderBookArray` | `apiResponseOrderBookArraySchema` | `src/models/api-response-order-book-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

