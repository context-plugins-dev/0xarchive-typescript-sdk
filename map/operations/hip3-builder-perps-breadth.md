<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsBreadth — operations

Accessor: `client.hip3BuilderPerpsBreadth` · Source: `src/resources/hip3-builder-perps-breadth.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsBreadth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3BreadthAboveVwap

- **Signature**: `getHip3BreadthAboveVwap(request?: Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapRequest, options?: RequestOptions): ApiPromise<ApiResponseBreadthSnapshotArray, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError>`
- **Wire**: `GET /v1/hyperliquid/hip3/breadth/above-vwap`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseBreadthSnapshotArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `start` | `query` | `number` | no | — |
| `end` | `query` | `number` | no | — |
| `cursor` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `100` |
| `interval` | `query` | `Interval` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Interval` | `intervalSchema` | `src/models/interval.ts` |
| `ApiResponseBreadthSnapshotArray` | `apiResponseBreadthSnapshotArraySchema` | `src/models/api-response-breadth-snapshot-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip3BreadthAboveVwapCurrent

- **Signature**: `getHip3BreadthAboveVwapCurrent(options?: RequestOptions): ApiPromise<ApiResponseBreadthSnapshot, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError>`
- **Wire**: `GET /v1/hyperliquid/hip3/breadth/above-vwap/current`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseBreadthSnapshot`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseBreadthSnapshot` | `apiResponseBreadthSnapshotSchema` | `src/models/api-response-breadth-snapshot.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

