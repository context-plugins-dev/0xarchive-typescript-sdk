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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterL3OrderBook.GetLighterL3OrderbookRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `timestamp` | `query` | — | `TimeInput` | no |
| `account` | `query` | — | `number` | no |
| `depth` | `query` | — | `number` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseL3OrderBook` | `apiResponseL3OrderBookSchema` | `src/models/api-response-l3-order-book.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLighterL3OrderbookHistory

- **Signature**: `getLighterL3OrderbookHistory(request: LighterL3OrderBook.GetLighterL3OrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseL3OrderBookArray, LighterL3OrderBook.GetLighterL3OrderbookHistoryError>`
- **Wire**: `GET /v1/lighter/l3orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseL3OrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterL3OrderBook.GetLighterL3OrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterL3OrderBook.GetLighterL3OrderbookHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `account` | `query` | — | `number` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseL3OrderBookArray` | `apiResponseL3OrderBookArraySchema` | `src/models/api-response-l3-order-book-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

