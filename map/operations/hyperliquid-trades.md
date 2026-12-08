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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidTrades.GetHyperliquidTradesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `side` | `query` | — | `SideGetHyperliquidTrades` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `SideGetHyperliquidTrades` | `sideGetHyperliquidTradesSchema` | `src/models/side-get-hyperliquid-trades.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

