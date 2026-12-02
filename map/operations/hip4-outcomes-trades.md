<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesTrades — operations

Accessor: `client.hip4OutcomesTrades` · Source: `src/resources/hip4-outcomes-trades.ts` · 2 operations · Request and error types: namespace `Hip4OutcomesTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4RecentTrades

- **Signature**: `getHip4RecentTrades(request: Hip4OutcomesTrades.GetHip4RecentTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4RecentTradesError>`
- **Wire**: `GET /v1/hyperliquid/hip4/trades/{symbol}/recent`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesTrades.GetHip4RecentTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesTrades.GetHip4RecentTradesRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4Trades

- **Signature**: `getHip4Trades(request: Hip4OutcomesTrades.GetHip4TradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4TradesError>`
- **Wire**: `GET /v1/hyperliquid/hip4/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesTrades.GetHip4TradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesTrades.GetHip4TradesRequest` (5):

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

