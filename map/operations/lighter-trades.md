<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterTrades — operations

Accessor: `client.lighterTrades` · Source: `src/resources/lighter-trades.ts` · 2 operations · Request and error types: namespace `LighterTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterRecentTrades

- **Signature**: `getLighterRecentTrades(request: LighterTrades.GetLighterRecentTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterRecentTradesError>`
- **Wire**: `GET /v1/lighter/trades/{symbol}/recent`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterTradeArray0XArchiveLighterTradesApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterTrades.GetLighterRecentTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterTrades.GetLighterRecentTradesRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLighterTradeArray0XArchiveLighterTradesApi` | `apiResponseLighterTradeArray0XArchiveLighterTradesApiSchema` | `src/models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getLighterTrades

- **Signature**: `getLighterTrades(request: LighterTrades.GetLighterTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterTradesError>`
- **Wire**: `GET /v1/lighter/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterTradeArray0XArchiveLighterTradesApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterTrades.GetLighterTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterTrades.GetLighterTradesRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLighterTradeArray0XArchiveLighterTradesApi` | `apiResponseLighterTradeArray0XArchiveLighterTradesApiSchema` | `src/models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

