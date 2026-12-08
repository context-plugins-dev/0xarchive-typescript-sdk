<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterTrades — operations

Accessor: `client.lighterTrades` · Source: `src/resources/lighter-trades.ts` · 2 operations · Request and error types: namespace `LighterTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterRecentTrades

- **Signature**: `getLighterRecentTrades(request: LighterTrades.GetLighterRecentTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterTradeArray, LighterTrades.GetLighterRecentTradesError>`
- **Wire**: `GET /v1/lighter/trades/{symbol}/recent`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterTrades.GetLighterRecentTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterTrades.GetLighterRecentTradesRequest` (4):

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
| `ApiResponseLighterTradeArray` | `apiResponseLighterTradeArraySchema` | `src/models/api-response-lighter-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLighterTrades

- **Signature**: `getLighterTrades(request: LighterTrades.GetLighterTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterTradeArray, LighterTrades.GetLighterTradesError>`
- **Wire**: `GET /v1/lighter/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterTrades.GetLighterTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterTrades.GetLighterTradesRequest` (7):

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
| `ApiResponseLighterTradeArray` | `apiResponseLighterTradeArraySchema` | `src/models/api-response-lighter-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

