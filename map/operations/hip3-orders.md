<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3Orders — operations

Accessor: `client.hip3Orders` · Source: `src/resources/hip3-orders.ts` · 2 operations · Request and error types: namespace `Hip3Orders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3TriggerLevels

- **Signature**: `getHip3TriggerLevels(request: Hip3Orders.GetHip3TriggerLevelsRequest, options?: RequestOptions): ApiPromise<ApiResponseTriggerLevels, Hip3Orders.GetHip3TriggerLevelsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/trigger-levels`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTriggerLevels`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3Orders.GetHip3TriggerLevelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3Orders.GetHip3TriggerLevelsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `rangePct` | `query` | `range_pct` | `number` | no | `10` |
| `buckets` | `query` | — | `number` | no | `50` |
| `side` | `query` | — | `Side0XarchiveHip3LiquidationsApi` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XarchiveHip3LiquidationsApi` | `side0XarchiveHip3LiquidationsApiSchema` | `src/models/side0-xarchive-hip3-liquidations-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTriggerLevels` | `apiResponseTriggerLevelsSchema` | `src/models/api-response-trigger-levels.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3TriggerLevelsHistory

- **Signature**: `getHip3TriggerLevelsHistory(request: Hip3Orders.GetHip3TriggerLevelsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseTriggerLevelsHistory, Hip3Orders.GetHip3TriggerLevelsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/orders/{symbol}/trigger-levels/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTriggerLevelsHistory`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3Orders.GetHip3TriggerLevelsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3Orders.GetHip3TriggerLevelsHistoryRequest` (10):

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
| `ApiResponseTriggerLevelsHistory` | `apiResponseTriggerLevelsHistorySchema` | `src/models/api-response-trigger-levels-history.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

