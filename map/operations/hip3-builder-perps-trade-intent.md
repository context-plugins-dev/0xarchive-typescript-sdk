<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsTradeIntent — operations

Accessor: `client.hip3BuilderPerpsTradeIntent` · Source: `src/resources/hip3-builder-perps-trade-intent.ts` · 1 operation · Request and error types: namespace `Hip3BuilderPerpsTradeIntent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3TradeIntent

- **Signature**: `getHip3TradeIntent(request: Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentRequest, options?: RequestOptions): ApiPromise<ApiResponseTradeIntentBucketArray, Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentError>`
- **Wire**: `GET /v1/hyperliquid/hip3/trade-intent/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseTradeIntentBucketArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval0XArchiveHip3BuilderPerpsTradeIntentApi` | no | `Interval0XArchiveHip3BuilderPerpsTradeIntentApi._1H` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `500` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XArchiveHip3BuilderPerpsTradeIntentApi` | `interval0XArchiveHip3BuilderPerpsTradeIntentApiSchema` | `src/models/interval0-xarchive-hip3-builder-perps-trade-intent-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseTradeIntentBucketArray` | `apiResponseTradeIntentBucketArraySchema` | `src/models/api-response-trade-intent-bucket-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

