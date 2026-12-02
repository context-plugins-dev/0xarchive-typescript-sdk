<!-- Generated file — do not edit; regenerated with the SDK. -->

# LighterCandles — operations

Accessor: `client.lighterCandles` · Source: `src/resources/lighter-candles.ts` · 1 operation · Request and error types: namespace `LighterCandles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLighterCandles

- **Signature**: `getLighterCandles(request: LighterCandles.GetLighterCandlesRequest, options?: RequestOptions): ApiPromise<ApiResponseCandleArray, LighterCandles.GetLighterCandlesError>`
- **Wire**: `GET /v1/lighter/candles/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseCandleArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `LighterCandles.GetLighterCandlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LighterCandles.GetLighterCandlesRequest` (6):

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

