<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsTrades — operations

Accessor: `client.hip3BuilderPerpsTrades` · Source: `src/resources/hip3-builder-perps-trades.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3RecentTrades

- **Signature**: `getHip3RecentTrades(request: Hip3BuilderPerpsTrades.GetHip3RecentTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3RecentTradesError>`
- **Wire**: `GET /v1/hyperliquid/hip3/trades/{symbol}/recent`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsTrades.GetHip3RecentTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsTrades.GetHip3RecentTradesRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3Trades

- **Signature**: `getHip3Trades(request: Hip3BuilderPerpsTrades.GetHip3TradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3TradesError>`
- **Wire**: `GET /v1/hyperliquid/hip3/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsTrades.GetHip3TradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsTrades.GetHip3TradesRequest` (5):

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

