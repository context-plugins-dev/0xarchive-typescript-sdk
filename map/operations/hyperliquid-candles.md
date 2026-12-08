<!-- Generated file — do not edit; regenerated with the SDK. -->

# HyperliquidCandles — operations

Accessor: `client.hyperliquidCandles` · Source: `src/resources/hyperliquid-candles.ts` · 1 operation · Request and error types: namespace `HyperliquidCandles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHyperliquidCandles

- **Signature**: `getHyperliquidCandles(request: HyperliquidCandles.GetHyperliquidCandlesRequest, options?: RequestOptions): ApiPromise<ApiResponseCandleArray, HyperliquidCandles.GetHyperliquidCandlesError>`
- **Wire**: `GET /v1/hyperliquid/candles/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCandleArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `HyperliquidCandles.GetHyperliquidCandlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HyperliquidCandles.GetHyperliquidCandlesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `interval` | `query` | — | `Interval0XarchiveHip3BuilderPerpsCandlesApi` | no | `Interval0XarchiveHip3BuilderPerpsCandlesApi._1H` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `Interval0XarchiveHip3BuilderPerpsCandlesApi` | `interval0XarchiveHip3BuilderPerpsCandlesApiSchema` | `src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseCandleArray` | `apiResponseCandleArraySchema` | `src/models/api-response-candle-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

