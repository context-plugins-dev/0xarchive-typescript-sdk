<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidWallets — operations

Accessor: `client.hyperliquidWallets` · Source: `src/resources/hyperliquid-wallets.ts` · 1 operation · Request and error types: namespace `HyperliquidWallets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### classifyHyperliquidWallets

- **Signature**: `classifyHyperliquidWallets(request?: HyperliquidWallets.ClassifyHyperliquidWalletsRequest, options?: RequestOptions): ApiPromise<ApiResponseWalletClassifyData, HyperliquidWallets.ClassifyHyperliquidWalletsError>`
- **Wire**: `GET /v1/hyperliquid/wallets/classify`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWalletClassifyData`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidWallets.ClassifyHyperliquidWalletsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidWallets.ClassifyHyperliquidWalletsRequest` (11):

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

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `Order` | `orderSchema` | `src/models/order.ts` |
| `ApiResponseWalletClassifyData` | `apiResponseWalletClassifyDataSchema` | `src/models/api-response-wallet-classify-data.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

