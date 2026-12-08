<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterOnRobinhoodChainPositions — operations

Accessor: `client.lighterOnRobinhoodChainPositions` · Source: `src/resources/lighter-on-robinhood-chain-positions.ts` · 8 operations · Request and error types: namespace `LighterOnRobinhoodChainPositions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRhLighterAccountPositionChanges

- **Signature**: `getRhLighterAccountPositionChanges(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionChangeArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError>`
- **Wire**: `GET /v1/rh-lighter/accounts/{account_index}/positions/changes`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionChangeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountIndex` | `path` | `account_index` | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositionChangeArray` | `apiResponsePositionChangeArraySchema` | `src/models/api-response-position-change-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterAccountPositions

- **Signature**: `getRhLighterAccountPositions(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletPositions, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError>`
- **Wire**: `GET /v1/rh-lighter/accounts/{account_index}/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletPositions`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountIndex` | `path` | `account_index` | `string` | yes | — |
| `timestamp` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWalletPositions` | `apiResponseWalletPositionsSchema` | `src/models/api-response-wallet-positions.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterAccountPositionsHistory

- **Signature**: `getRhLighterAccountPositionsHistory(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError>`
- **Wire**: `GET /v1/rh-lighter/accounts/{account_index}/positions/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountIndex` | `path` | `account_index` | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositionArray` | `apiResponsePositionArraySchema` | `src/models/api-response-position-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterAccountSummary

- **Signature**: `getRhLighterAccountSummary(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError>`
- **Wire**: `GET /v1/rh-lighter/accounts/{account_index}/account`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"errorResponse4"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountIndex` | `path` | `account_index` | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseAccountSummaryArray` | `apiResponseAccountSummaryArraySchema` | `src/models/api-response-account-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterAccountSummaryHistory

- **Signature**: `getRhLighterAccountSummaryHistory(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError>`
- **Wire**: `GET /v1/rh-lighter/accounts/{account_index}/account/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `accountIndex` | `path` | `account_index` | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseAccountSummaryArray` | `apiResponseAccountSummaryArraySchema` | `src/models/api-response-account-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterAllPositions

- **Signature**: `getRhLighterAllPositions(request?: LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError>`
- **Wire**: `GET /v1/rh-lighter/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `hour` | `query` | — | `number` | no | — |
| `includeSystem` | `query` | `include_system` | `boolean` | no | `false` |
| `limit` | `query` | — | `number` | no | `1000` |
| `cursor` | `query` | — | `string` | no | — |
| `format` | `query` | — | `Format` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMarketPositionArray` | `apiResponseMarketPositionArraySchema` | `src/models/api-response-market-position-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterMarketPositions

- **Signature**: `getRhLighterMarketPositions(request: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError>`
- **Wire**: `GET /v1/rh-lighter/positions/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `hour` | `query` | — | `number` | no | — |
| `side` | `query` | — | `Side0XarchiveHip3BuilderPerpsPositionsApi` | no | — |
| `minValue` | `query` | `min_value` | `number` | no | — |
| `includeSystem` | `query` | `include_system` | `boolean` | no | `false` |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XarchiveHip3BuilderPerpsPositionsApi` | `side0XarchiveHip3BuilderPerpsPositionsApiSchema` | `src/models/side0-xarchive-hip3-builder-perps-positions-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMarketPositionArray` | `apiResponseMarketPositionArraySchema` | `src/models/api-response-market-position-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getRhLighterMarketPositionsSummary

- **Signature**: `getRhLighterMarketPositionsSummary(request: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionsSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError>`
- **Wire**: `GET /v1/rh-lighter/positions/{symbol}/summary`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionsSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `includeSystem` | `query` | `include_system` | `boolean` | no | `false` |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMarketPositionsSummaryArray` | `apiResponseMarketPositionsSummaryArraySchema` | `src/models/api-response-market-positions-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

