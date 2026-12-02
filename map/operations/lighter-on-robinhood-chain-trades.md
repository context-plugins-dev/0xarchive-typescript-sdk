<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainTrades — operations

Accessor: `client.lighterOnRobinhoodChainTrades` · Source: `src/resources/lighter-on-robinhood-chain-trades.ts` · 2 operations · Request and error types: namespace `LighterOnRobinhoodChainTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRhLighterRecentTrades

- **Signature**: `getRhLighterRecentTrades(request: LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError>`
- **Wire**: `GET /v1/rh-lighter/trades/{symbol}/recent`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `100` |
| `side` | `query` | — | `Side10XArchiveLighterOnRobinhoodChainTradesApi` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side10XArchiveLighterOnRobinhoodChainTradesApi` | `side10XArchiveLighterOnRobinhoodChainTradesApiSchema` | `src/models/side10-xarchive-lighter-on-robinhood-chain-trades-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterTradeArray` | `apiResponseLighterTradeArraySchema` | `src/models/api-response-lighter-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterTrades

- **Signature**: `getRhLighterTrades(request: LighterOnRobinhoodChainTrades.GetRhLighterTradesRequest, options?: RequestOptions): ApiPromise<ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterTradesError>`
- **Wire**: `GET /v1/rh-lighter/trades/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterTradeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainTrades.GetRhLighterTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainTrades.GetRhLighterTradesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `side` | `query` | — | `Side10XArchiveLighterOnRobinhoodChainTradesApi` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Side10XArchiveLighterOnRobinhoodChainTradesApi` | `side10XArchiveLighterOnRobinhoodChainTradesApiSchema` | `src/models/side10-xarchive-lighter-on-robinhood-chain-trades-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterTradeArray` | `apiResponseLighterTradeArraySchema` | `src/models/api-response-lighter-trade-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

