<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3Liquidations — operations

Accessor: `client.hip3Liquidations` · Source: `src/resources/hip3-liquidations.ts` · 2 operations · Request and error types: namespace `Hip3Liquidations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3LiquidationLevels

- **Signature**: `getHip3LiquidationLevels(request: Hip3Liquidations.GetHip3LiquidationLevelsRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationLevels, Hip3Liquidations.GetHip3LiquidationLevelsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/liquidations/{symbol}/levels`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationLevels`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3Liquidations.GetHip3LiquidationLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3Liquidations.GetHip3LiquidationLevelsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XArchiveHip3LiquidationsApi` | no | — |
| `at` | `query` | — | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XArchiveHip3LiquidationsApi` | `side0XArchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `ApiResponseLiquidationLevels` | `apiResponseLiquidationLevelsSchema` | `src/models/api-response-liquidation-levels.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3LiquidationLevelsHistory

- **Signature**: `getHip3LiquidationLevelsHistory(request: Hip3Liquidations.GetHip3LiquidationLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationLevelsHistory, Hip3Liquidations.GetHip3LiquidationLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/liquidations/{symbol}/levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3Liquidations.GetHip3LiquidationLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3Liquidations.GetHip3LiquidationLevelsHistoryRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `number` | no | — |
| `end` | `query` | — | `number` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `24` |
| `summary` | `query` | — | `boolean` | no | `false` |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XArchiveHip3LiquidationsApi` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XArchiveHip3LiquidationsApi` | `side0XArchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `ApiResponseLiquidationLevelsHistory` | `apiResponseLiquidationLevelsHistorySchema` | `src/models/api-response-liquidation-levels-history.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

