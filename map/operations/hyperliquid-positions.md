<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidPositions — operations

Accessor: `client.hyperliquidPositions` · Source: `src/resources/hyperliquid-positions.ts` · 9 operations · Request and error types: namespace `HyperliquidPositions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidAllPositions

- **Signature**: `getHyperliquidAllPositions(request?: HyperliquidPositions.GetHyperliquidAllPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidAllPositionsError>`
- **Wire**: `GET /v1/hyperliquid/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidAllPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidAllPositionsRequest` (5):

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

### getHyperliquidMarketPositions

- **Signature**: `getHyperliquidMarketPositions(request: HyperliquidPositions.GetHyperliquidMarketPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidMarketPositionsError>`
- **Wire**: `GET /v1/hyperliquid/positions/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidMarketPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [409] `ErrorResponse` · `"errorResponse6"` [429] `ErrorResponse` · `"errorResponse7"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidMarketPositionsRequest` (7):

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

### getHyperliquidMarketPositionsSummary

- **Signature**: `getHyperliquidMarketPositionsSummary(request: HyperliquidPositions.GetHyperliquidMarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise<ApiResponseMarketPositionsSummaryArray, HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError>`
- **Wire**: `GET /v1/hyperliquid/positions/{symbol}/summary`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseMarketPositionsSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidMarketPositionsSummaryRequest` (6):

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

### getHyperliquidWalletAccount

- **Signature**: `getHyperliquidWalletAccount(request: HyperliquidPositions.GetHyperliquidWalletAccountRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/account`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidWalletAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"errorResponse4"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidWalletAccountRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseAccountSummaryArray` | `apiResponseAccountSummaryArraySchema` | `src/models/api-response-account-summary-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidWalletAccountHistory

- **Signature**: `getHyperliquidWalletAccountHistory(request: HyperliquidPositions.GetHyperliquidWalletAccountHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountHistoryError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/account/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseAccountSummaryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidWalletAccountHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidWalletAccountHistoryRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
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

### getHyperliquidWalletFunding

- **Signature**: `getHyperliquidWalletFunding(request: HyperliquidPositions.GetHyperliquidWalletFundingRequest, options?: RequestOptions): ApiPromise<ApiResponseFundingPaymentArray, HyperliquidPositions.GetHyperliquidWalletFundingError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/funding`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseFundingPaymentArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidWalletFundingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidWalletFundingRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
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
| `ApiResponseFundingPaymentArray` | `apiResponseFundingPaymentArraySchema` | `src/models/api-response-funding-payment-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidWalletPositionChanges

- **Signature**: `getHyperliquidWalletPositionChanges(request: HyperliquidPositions.GetHyperliquidWalletPositionChangesRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionChangeArray, HyperliquidPositions.GetHyperliquidWalletPositionChangesError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/positions/changes`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionChangeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidWalletPositionChangesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidWalletPositionChangesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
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

### getHyperliquidWalletPositions

- **Signature**: `getHyperliquidWalletPositions(request: HyperliquidPositions.GetHyperliquidWalletPositionsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletPositions, HyperliquidPositions.GetHyperliquidWalletPositionsError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/positions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletPositions`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidWalletPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidWalletPositionsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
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

### getHyperliquidWalletPositionsHistory

- **Signature**: `getHyperliquidWalletPositionsHistory(request: HyperliquidPositions.GetHyperliquidWalletPositionsHistoryRequest, options?: RequestOptions): ApiPromise<ApiResponsePositionArray, HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/positions/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponsePositionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidPositions.GetHyperliquidWalletPositionsHistoryRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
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

