<!-- Generated file — do not edit; regenerated with the SDK. -->

# Legacy — operations

Accessor: `client.legacy` · Source: `src/resources/legacy.ts` · 10 operations · Request and error types: namespace `Legacy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCurrentFunding

- **Signature**: `getCurrentFunding(request: Legacy.GetCurrentFundingRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRate, Legacy.GetCurrentFundingError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/funding/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRate`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetCurrentFundingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetCurrentFundingRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseFundingRate` | `apiResponseFundingRateSchema` | `src/models/api-response-funding-rate.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getCurrentOpenInterest

- **Signature**: `getCurrentOpenInterest(request: Legacy.GetCurrentOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterest, Legacy.GetCurrentOpenInterestError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/openinterest/{symbol}/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterest`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetCurrentOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetCurrentOpenInterestRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOpenInterest` | `apiResponseOpenInterestSchema` | `src/models/api-response-open-interest.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getFundingHistory

- **Signature**: `getFundingHistory(request: Legacy.GetFundingHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingRateArray, Legacy.GetFundingHistoryError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/funding/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingRateArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetFundingHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetFundingHistoryRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseFundingRateArray` | `apiResponseFundingRateArraySchema` | `src/models/api-response-funding-rate-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getInstrument

- **Signature**: `getInstrument(request: Legacy.GetInstrumentRequest, options?: RequestOptions): ApiPromise<ApiResponseInstrument, Legacy.GetInstrumentError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/instruments/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseInstrument`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetInstrumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetInstrumentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseInstrument` | `apiResponseInstrumentSchema` | `src/models/api-response-instrument.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getOpenInterest

- **Signature**: `getOpenInterest(request: Legacy.GetOpenInterestRequest, options?: RequestOptions): ApiPromise<ApiResponseOpenInterestArray, Legacy.GetOpenInterestError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/openinterest/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOpenInterestArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetOpenInterestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetOpenInterestRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `number` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOpenInterestArray` | `apiResponseOpenInterestArraySchema` | `src/models/api-response-open-interest-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getOrderbook

- **Signature**: `getOrderbook(request: Legacy.GetOrderbookRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBook, Legacy.GetOrderbookError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/orderbook/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBook`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetOrderbookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetOrderbookRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes |
| `timestamp` | `query` | `number` | no |
| `depth` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseOrderBook` | `apiResponseOrderBookSchema` | `src/models/api-response-order-book.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getOrderbookHistory

- **Signature**: `getOrderbookHistory(request: Legacy.GetOrderbookHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseOrderBookArray, Legacy.GetOrderbookHistoryError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/orderbook/{symbol}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseOrderBookArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetOrderbookHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetOrderbookHistoryRequest` (6):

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

### getTrades

- **Signature**: `getTrades(request: Legacy.GetTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Legacy.GetTradesError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetTradesRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getTradesCursor

- **Signature**: `getTradesCursor(request: Legacy.GetTradesCursorRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Legacy.GetTradesCursorError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/trades/{symbol}/cursor`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.GetTradesCursorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Legacy.GetTradesCursorRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listInstruments

- **Signature**: `listInstruments(options?: RequestOptions): ApiPromise<ApiResponseInstrumentArray, Legacy.ListInstrumentsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /v1/instruments`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseInstrumentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Legacy.ListInstrumentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseInstrumentArray` | `apiResponseInstrumentArraySchema` | `src/models/api-response-instrument-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

