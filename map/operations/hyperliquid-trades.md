<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidTrades — operations

Accessor: `client.hyperliquidTrades` · Source: `src/resources/hyperliquid-trades.ts` · 1 operation · Request and error types: namespace `HyperliquidTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidTrades

- **Signature**: `getHyperliquidTrades(request: HyperliquidTrades.GetHyperliquidTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, HyperliquidTrades.GetHyperliquidTradesError>`
- **Wire**: `GET /v1/hyperliquid/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidTrades.GetHyperliquidTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidTrades.GetHyperliquidTradesRequest` (5):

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

