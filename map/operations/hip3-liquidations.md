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
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3Liquidations.GetHip3LiquidationLevelsRequest` (6):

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

### getHip3LiquidationLevelsHistory

- **Signature**: `getHip3LiquidationLevelsHistory(request: Hip3Liquidations.GetHip3LiquidationLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseLiquidationLevelsHistory, Hip3Liquidations.GetHip3LiquidationLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/liquidations/{symbol}/levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLiquidationLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3Liquidations.GetHip3LiquidationLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3Liquidations.GetHip3LiquidationLevelsHistoryRequest` (10):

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

