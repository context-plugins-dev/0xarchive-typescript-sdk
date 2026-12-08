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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsTrades.GetHip3RecentTradesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `side` | `query` | — | `SideBuy` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SideBuy` | `sideBuySchema` | `src/models/side-buy.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3Trades

- **Signature**: `getHip3Trades(request: Hip3BuilderPerpsTrades.GetHip3TradesRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3TradesError>`
- **Wire**: `GET /v1/hyperliquid/hip3/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsTrades.GetHip3TradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsTrades.GetHip3TradesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `side` | `query` | — | `SideBuy` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `SideBuy` | `sideBuySchema` | `src/models/side-buy.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTradeArray` | `apiResponseTradeArraySchema` | `src/models/api-response-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

