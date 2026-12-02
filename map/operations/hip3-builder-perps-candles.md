<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsCandles — operations

Accessor: `client.hip3BuilderPerpsCandles` · Source: `src/resources/hip3-builder-perps-candles.ts` · 1 operation · Request and error types: namespace `Hip3BuilderPerpsCandles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3Candles

- **Signature**: `getHip3Candles(request: Hip3BuilderPerpsCandles.GetHip3CandlesRequest, options?: RequestOptions): ApiPromise<ApiResponseCandleArray, Hip3BuilderPerpsCandles.GetHip3CandlesError>`
- **Wire**: `GET /v1/hyperliquid/hip3/candles/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCandleArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsCandles.GetHip3CandlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsCandles.GetHip3CandlesRequest` (6):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | `string` | yes | — |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `interval` | `query` | `Interval0XArchiveHip3BuilderPerpsCandlesApi` | no | `Interval0XArchiveHip3BuilderPerpsCandlesApi._1H` |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval0XArchiveHip3BuilderPerpsCandlesApi` | `interval0XArchiveHip3BuilderPerpsCandlesApiSchema` | `src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts` |
| `ApiResponseCandleArray` | `apiResponseCandleArraySchema` | `src/models/api-response-candle-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

