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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XarchiveHip3LiquidationsApi` | no | — |
| `at` | `query` | — | `TimeInput` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XarchiveHip3LiquidationsApi` | `side0XarchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLiquidationLevels` | `apiResponseLiquidationLevelsSchema` | `src/models/api-response-liquidation-levels.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidLiquidationLevelsHistory

- **Signature**: `getHyperliquidLiquidationLevelsHistory(request: HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationLevelsHistory, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}/levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `24` |
| `summary` | `query` | — | `boolean` | no | `false` |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XarchiveHip3LiquidationsApi` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Side0XarchiveHip3LiquidationsApi` | `side0XarchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLiquidationLevelsHistory` | `apiResponseLiquidationLevelsHistorySchema` | `src/models/api-response-liquidation-levels-history.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidLiquidations

- **Signature**: `getHyperliquidLiquidations(request: HyperliquidLiquidations.GetHyperliquidLiquidationsRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationArray, HyperliquidLiquidations.GetHyperliquidLiquidationsError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLiquidationArray` | `apiResponseLiquidationArraySchema` | `src/models/api-response-liquidation-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidLiquidationsByUser

- **Signature**: `getHyperliquidLiquidationsByUser(request: HyperliquidLiquidations.GetHyperliquidLiquidationsByUserRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationArray, HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError>`
- **Wire**: `GET /v1/hyperliquid/liquidations/user/{user}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidLiquidations.GetHyperliquidLiquidationsByUserRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `user` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `coin` | `query` | — | `string` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLiquidationArray` | `apiResponseLiquidationArraySchema` | `src/models/api-response-liquidation-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

