<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidLiquidations — operations

Accessor: `client.hyperliquidLiquidations` · Source: `src/resources/hyperliquid-liquidations.ts` · 4 operations · Request and error types: namespace `HyperliquidLiquidations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidLiquidationLevels

- **Signature**: `getHyperliquidLiquidationLevels(request: HyperliquidLiquidations.GetHyperliquidLiquidationLevelsRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationLevels, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}/levels`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationLevels`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsRequest` (5):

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

### getHyperliquidLiquidationLevelsHistory

- **Signature**: `getHyperliquidLiquidationLevelsHistory(request: HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationLevelsHistory, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}/levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryRequest` (9):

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

### getHyperliquidLiquidations

- **Signature**: `getHyperliquidLiquidations(request: HyperliquidLiquidations.GetHyperliquidLiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi, HyperliquidLiquidations.GetHyperliquidLiquidationsError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi` | `apiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApiSchema` | `src/models/api-response-liquidation-array0-xarchive-hyperliquid-liquidations-api.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHyperliquidLiquidationsByUser

- **Signature**: `getHyperliquidLiquidationsByUser(request: HyperliquidLiquidations.GetHyperliquidLiquidationsByUserRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi, HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/user/{user}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationsByUserRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `user` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `symbol` | `query` | `string` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi` | `apiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApiSchema` | `src/models/api-response-liquidation-array0-xarchive-hyperliquid-liquidations-api.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

