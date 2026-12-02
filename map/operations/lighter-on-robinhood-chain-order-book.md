<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainOrderBook — operations

Accessor: `client.lighterOnRobinhoodChainOrderBook` · Source: `src/resources/lighter-on-robinhood-chain-order-book.ts` · 2 operations · Request and error types: namespace `LighterOnRobinhoodChainOrderBook`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRhLighterOrderbook

- **Signature**: `getRhLighterOrderbook(request: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError>`
- **Wire**: `GET /v1/rh-lighter/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookRequest` (4):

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
| `ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi` | `apiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApiSchema` | `src/models/api-response-order-book0-xarchive-lighter-on-robinhood-chain-order-book-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterOrderbookHistory

- **Signature**: `getRhLighterOrderbookHistory(request: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError>`
- **Wire**: `GET /v1/rh-lighter/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `cursorSeq` | `query` | `cursor_seq` | `number` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `depth` | `query` | — | `number` | no | — |
| `granularity` | `query` | — | `Granularity0XArchiveLighterL3OrderBookApi` | no | `Granularity0XArchiveLighterL3OrderBookApi.Checkpoint` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Granularity0XArchiveLighterL3OrderBookApi` | `granularity0XArchiveLighterL3OrderBookApiSchema` | `src/models/granularity0-xarchive-lighter-l3-order-book-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi` | `apiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApiSchema` | `src/models/api-response-order-book-array0-xarchive-lighter-on-robinhood-chain-order-book-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

