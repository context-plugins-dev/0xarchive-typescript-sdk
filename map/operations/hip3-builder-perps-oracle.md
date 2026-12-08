<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip3BuilderPerpsOracle — operations

Accessor: `client.hip3BuilderPerpsOracle` · Source: `src/resources/hip3-builder-perps-oracle.ts` · 2 operations · Request and error types: namespace `Hip3BuilderPerpsOracle`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip3OracleDiscoveryBounds

- **Signature**: `getHip3OracleDiscoveryBounds(request: Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsRequest, options?: RequestOptions): ApiPromise<ApiResponseHip3OracleDiscoveryBounds, Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError>`
- **Wire**: `GET /v1/hyperliquid/hip3/oracle/discovery-bounds/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip3OracleDiscoveryBounds`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip3OracleDiscoveryBounds` | `apiResponseHip3OracleDiscoveryBoundsSchema` | `src/models/api-response-hip3-oracle-discovery-bounds.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getHip3OracleExternalPrice

- **Signature**: `getHip3OracleExternalPrice(request: Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceRequest, options?: RequestOptions): ApiPromise<ApiResponseHip3OracleExternalPrice, Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError>`
- **Wire**: `GET /v1/hyperliquid/hip3/oracle/external-price/{symbol}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip3OracleExternalPrice`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `symbol` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip3OracleExternalPrice` | `apiResponseHip3OracleExternalPriceSchema` | `src/models/api-response-hip3-oracle-external-price.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

