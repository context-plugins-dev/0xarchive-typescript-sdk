<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOrderBook — operations

Accessor: `client.lighterOrderBook` · Source: `src/resources/lighter-order-book.ts` · 2 operations · Request and error types: namespace `LighterOrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterOrderbook

- **Signature**: `getLighterOrderbook(request: LighterOrderBook.GetLighterOrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook, LighterOrderBook.GetLighterOrderbookError>`
- **Wire**: `GET /v1/lighter/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOrderBook.GetLighterOrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOrderBook.GetLighterOrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterOrderbookHistory

- **Signature**: `getLighterOrderbookHistory(request: LighterOrderBook.GetLighterOrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, LighterOrderBook.GetLighterOrderbookHistoryError>`
- **Wire**: `GET /v1/lighter/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOrderBook.GetLighterOrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOrderBook.GetLighterOrderbookHistoryRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `depth` | `query` | `number` | no | — |
| `granularity` | `query` | `Granularity0XArchiveLighterL3OrderBookApi` | no | `Granularity0XArchiveLighterL3OrderBookApi.Checkpoint` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Granularity0XArchiveLighterL3OrderBookApi` | `granularity0XArchiveLighterL3OrderBookApiSchema` | `src/models/granularity0-xarchive-lighter-l3-order-book-api.ts` |
| `ApiResponseOrderBookArray` | `apiResponseOrderBookArraySchema` | `src/models/api-response-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

