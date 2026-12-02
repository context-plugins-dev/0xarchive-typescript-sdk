<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterL3OrderBook — operations

Accessor: `client.lighterL3OrderBook` · Source: `src/resources/lighter-l3-order-book.ts` · 2 operations · Request and error types: namespace `LighterL3OrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterL3Orderbook

- **Signature**: `getLighterL3Orderbook(request: LighterL3OrderBook.GetLighterL3OrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseL3OrderBook, LighterL3OrderBook.GetLighterL3OrderbookError>`
- **Wire**: `GET /v1/lighter/l3orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL3OrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterL3OrderBook.GetLighterL3OrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterL3OrderBook.GetLighterL3OrderbookRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `account` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseL3OrderBook` | `apiResponseL3OrderBookSchema` | `src/models/api-response-l3-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterL3OrderbookHistory

- **Signature**: `getLighterL3OrderbookHistory(request: LighterL3OrderBook.GetLighterL3OrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseL3OrderBookArray, LighterL3OrderBook.GetLighterL3OrderbookHistoryError>`
- **Wire**: `GET /v1/lighter/l3orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL3OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterL3OrderBook.GetLighterL3OrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterL3OrderBook.GetLighterL3OrderbookHistoryRequest` (7):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `granularity` | `query` | `Granularity0XArchiveLighterL3OrderBookApi` | no | `Granularity0XArchiveLighterL3OrderBookApi.Checkpoint` |
| `account` | `query` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Granularity0XArchiveLighterL3OrderBookApi` | `granularity0XArchiveLighterL3OrderBookApiSchema` | `src/models/granularity0-xarchive-lighter-l3-order-book-api.ts` |
| `ApiResponseL3OrderBookArray` | `apiResponseL3OrderBookArraySchema` | `src/models/api-response-l3-order-book-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

