<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsWallets — operations

Accessor: `client.hip3BuilderPerpsWallets` · Source: `src/resources/hip3-builder-perps-wallets.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsWallets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### classifyHip3Wallets

- **Signature**: `classifyHip3Wallets(request?: Hip3BuilderPerpsWallets.ClassifyHip3WalletsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletClassifyData, Hip3BuilderPerpsWallets.ClassifyHip3WalletsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/classify`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletClassifyData`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsWallets.ClassifyHip3WalletsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsWallets.ClassifyHip3WalletsRequest` (12):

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

### getHip3WalletProfile

- **Signature**: `getHip3WalletProfile(request: Hip3BuilderPerpsWallets.GetHip3WalletProfileRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletProfile, Hip3BuilderPerpsWallets.GetHip3WalletProfileError>`
- **Wire**: `GET /v1/hyperliquid/hip3/wallets/{address}/profile`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletProfile`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsWallets.GetHip3WalletProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsWallets.GetHip3WalletProfileRequest` (4):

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

