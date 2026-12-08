<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterPositions — operations

Accessor: `client.lighterPositions` · Source: `src/resources/lighter-positions.ts` · 9 operations · Request and error types: namespace `LighterPositions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterAccountPositionChanges

- **Signature**: `getLighterAccountPositionChanges(request: LighterPositions.GetLighterAccountPositionChangesRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionChangeArray, LighterPositions.GetLighterAccountPositionChangesError>`
- **Wire**: `GET /v1/lighter/accounts/{account_index}/positions/changes`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionChangeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAccountPositionChangesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAccountPositionChangesRequest` (7):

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

### getLighterAccountPositions

- **Signature**: `getLighterAccountPositions(request: LighterPositions.GetLighterAccountPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletPositions, LighterPositions.GetLighterAccountPositionsError>`
- **Wire**: `GET /v1/lighter/accounts/{account_index}/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletPositions`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAccountPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAccountPositionsRequest` (6):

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

### getLighterAccountPositionsHistory

- **Signature**: `getLighterAccountPositionsHistory(request: LighterPositions.GetLighterAccountPositionsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionArray, LighterPositions.GetLighterAccountPositionsHistoryError>`
- **Wire**: `GET /v1/lighter/accounts/{account_index}/positions/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAccountPositionsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAccountPositionsHistoryRequest` (7):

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

### getLighterAccountSummary

- **Signature**: `getLighterAccountSummary(request: LighterPositions.GetLighterAccountSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryError>`
- **Wire**: `GET /v1/lighter/accounts/{account_index}/account`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAccountSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"errorResponse4"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAccountSummaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountIndex` | `path` | `account_index` | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseAccountSummaryArray` | `apiResponseAccountSummaryArraySchema` | `src/models/api-response-account-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLighterAccountSummaryHistory

- **Signature**: `getLighterAccountSummaryHistory(request: LighterPositions.GetLighterAccountSummaryHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryHistoryError>`
- **Wire**: `GET /v1/lighter/accounts/{account_index}/account/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAccountSummaryHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAccountSummaryHistoryRequest` (6):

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

### getLighterAccountsByL1

- **Signature**: `getLighterAccountsByL1(request: LighterPositions.GetLighterAccountsByL1Request, options?: RequestOptions): ApiPromise<ApiResponseLighterL1Accounts, LighterPositions.GetLighterAccountsByL1Error>`
- **Wire**: `GET /v1/lighter/accounts`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseLighterL1Accounts`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAccountsByL1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAccountsByL1Request` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `l1Address` | `query` | `l1_address` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseLighterL1Accounts` | `apiResponseLighterL1AccountsSchema` | `src/models/api-response-lighter-l1-accounts.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getLighterAllPositions

- **Signature**: `getLighterAllPositions(request?: LighterPositions.GetLighterAllPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, LighterPositions.GetLighterAllPositionsError>`
- **Wire**: `GET /v1/lighter/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterAllPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterAllPositionsRequest` (6):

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

### getLighterMarketPositions

- **Signature**: `getLighterMarketPositions(request: LighterPositions.GetLighterMarketPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, LighterPositions.GetLighterMarketPositionsError>`
- **Wire**: `GET /v1/lighter/positions/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterMarketPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterMarketPositionsRequest` (8):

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

### getLighterMarketPositionsSummary

- **Signature**: `getLighterMarketPositionsSummary(request: LighterPositions.GetLighterMarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionsSummaryArray, LighterPositions.GetLighterMarketPositionsSummaryError>`
- **Wire**: `GET /v1/lighter/positions/{symbol}/summary`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionsSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterPositions.GetLighterMarketPositionsSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterPositions.GetLighterMarketPositionsSummaryRequest` (7):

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

