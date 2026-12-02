<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidSpotOrderBook — operations

Accessor: `client.hyperliquidSpotOrderBook` · Source: `src/resources/hyperliquid-spot-order-book.ts` · 1 operation · Request and error types: namespace `HyperliquidSpotOrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidSpotOrderbookHistory

- **Signature**: `getHyperliquidSpotOrderbookHistory(request: HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError>`
- **Wire**: `GET /v1/hyperliquid/spot/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `depth` | `query` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBookArray` | `apiResponseOrderBookArraySchema` | `src/models/api-response-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

