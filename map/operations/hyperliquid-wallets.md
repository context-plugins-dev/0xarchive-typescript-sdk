<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidWallets — operations

Accessor: `client.hyperliquidWallets` · Source: `src/resources/hyperliquid-wallets.ts` · 2 operations · Request and error types: namespace `HyperliquidWallets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### classifyHyperliquidWallets

- **Signature**: `classifyHyperliquidWallets(request?: HyperliquidWallets.ClassifyHyperliquidWalletsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletClassifyData, HyperliquidWallets.ClassifyHyperliquidWalletsError>`
- **Wire**: `GET /v1/hyperliquid/wallets/classify`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletClassifyData`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidWallets.ClassifyHyperliquidWalletsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidWallets.ClassifyHyperliquidWalletsRequest` (12):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `minOrders` | `query` | `min_orders` | `number` | no | `100` |
| `minVolumeUsd` | `query` | `min_volume_usd` | `number` | no | `0` |
| `sort` | `query` | — | `Sort` | no | `Sort.TotalOrders` |
| `order` | `query` | — | `Order` | no | `Order.Desc` |
| `limit` | `query` | — | `number` | no | `100` |
| `offset` | `query` | — | `number` | no | `0` |
| `usesTwap` | `query` | `uses_twap` | `boolean` | no | — |
| `usesPriorityGas` | `query` | `uses_priority_gas` | `boolean` | no | — |
| `minCancelRate` | `query` | `min_cancel_rate` | `number` | no | — |
| `maxCancelRate` | `query` | `max_cancel_rate` | `number` | no | — |
| `date` | `query` | — | `string` (date) | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `Order` | `orderSchema` | `src/models/order.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWalletClassifyData` | `apiResponseWalletClassifyDataSchema` | `src/models/api-response-wallet-classify-data.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHyperliquidWalletProfile

- **Signature**: `getHyperliquidWalletProfile(request: HyperliquidWallets.GetHyperliquidWalletProfileRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletProfile, HyperliquidWallets.GetHyperliquidWalletProfileError>`
- **Wire**: `GET /v1/hyperliquid/wallets/{address}/profile`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletProfile`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidWallets.GetHyperliquidWalletProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidWallets.GetHyperliquidWalletProfileRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `coin` | `query` | — | `string` | no | — |
| `hours` | `query` | — | `number` | no | `24` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWalletProfile` | `apiResponseWalletProfileSchema` | `src/models/api-response-wallet-profile.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

