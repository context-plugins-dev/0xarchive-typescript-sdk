<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsPositions — operations

Accessor: `client.hip3BuilderPerpsPositions` · Source: `src/resources/hip3-builder-perps-positions.ts` · 9 operations · Request and error types: namespace `Hip3BuilderPerpsPositions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3AllPositions

- **Signature**: `getHip3AllPositions(request?: Hip3BuilderPerpsPositions.GetHip3AllPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3AllPositionsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3AllPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3AllPositionsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `hour` | `query` | — | `number` | no | — |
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

### getHip3MarketPositions

- **Signature**: `getHip3MarketPositions(request: Hip3BuilderPerpsPositions.GetHip3MarketPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/positions/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3MarketPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3MarketPositionsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `hour` | `query` | — | `number` | no | — |
| `side` | `query` | — | `Side0XarchiveHip3BuilderPerpsPositionsApi` | no | — |
| `minValue` | `query` | `min_value` | `number` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Side0XarchiveHip3BuilderPerpsPositionsApi` | `side0XarchiveHip3BuilderPerpsPositionsApiSchema` | `src/models/side0-xarchive-hip3-builder-perps-positions-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMarketPositionArray` | `apiResponseMarketPositionArraySchema` | `src/models/api-response-market-position-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3MarketPositionsSummary

- **Signature**: `getHip3MarketPositionsSummary(request: Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionsSummaryArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/positions/{symbol}/summary`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionsSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseMarketPositionsSummaryArray` | `apiResponseMarketPositionsSummaryArraySchema` | `src/models/api-response-market-positions-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3WalletAccount

- **Signature**: `getHip3WalletAccount(request: Hip3BuilderPerpsPositions.GetHip3WalletAccountRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/account`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3WalletAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"errorResponse4"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3WalletAccountRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `dex` | `query` | — | `string` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseAccountSummaryArray` | `apiResponseAccountSummaryArraySchema` | `src/models/api-response-account-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3WalletAccountHistory

- **Signature**: `getHip3WalletAccountHistory(request: Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/account/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `dex` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseAccountSummaryArray` | `apiResponseAccountSummaryArraySchema` | `src/models/api-response-account-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3WalletFunding

- **Signature**: `getHip3WalletFunding(request: Hip3BuilderPerpsPositions.GetHip3WalletFundingRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingPaymentArray, Hip3BuilderPerpsPositions.GetHip3WalletFundingError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/funding`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingPaymentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3WalletFundingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3WalletFundingRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `dex` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseFundingPaymentArray` | `apiResponseFundingPaymentArraySchema` | `src/models/api-response-funding-payment-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3WalletPositionChanges

- **Signature**: `getHip3WalletPositionChanges(request: Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionChangeArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/positions/changes`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionChangeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `dex` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositionChangeArray` | `apiResponsePositionChangeArraySchema` | `src/models/api-response-position-change-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3WalletPositions

- **Signature**: `getHip3WalletPositions(request: Hip3BuilderPerpsPositions.GetHip3WalletPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletPositions, Hip3BuilderPerpsPositions.GetHip3WalletPositionsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletPositions`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3WalletPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3WalletPositionsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `timestamp` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `dex` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWalletPositions` | `apiResponseWalletPositionsSchema` | `src/models/api-response-wallet-positions.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3WalletPositionsHistory

- **Signature**: `getHip3WalletPositionsHistory(request: Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/positions/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `symbol` | `query` | — | `string` | no | — |
| `dex` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `cursor` | `query` | — | `string` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponsePositionArray` | `apiResponsePositionArraySchema` | `src/models/api-response-position-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

