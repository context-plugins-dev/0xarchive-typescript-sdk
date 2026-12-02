<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesOutcomes — operations

Accessor: `client.hip4OutcomesOutcomes` · Source: `src/resources/hip4-outcomes-outcomes.ts` · 3 operations · Request and error types: namespace `Hip4OutcomesOutcomes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4Outcome

- **Signature**: `getHip4Outcome(request: Hip4OutcomesOutcomes.GetHip4OutcomeRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeError>`
- **Wire**: `GET /v1/hyperliquid/hip4/outcomes/{outcome_id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OutcomeAggregate`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOutcomes.GetHip4OutcomeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOutcomes.GetHip4OutcomeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outcomeId` | `path` | `outcome_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip4OutcomeAggregate` | `apiResponseHip4OutcomeAggregateSchema` | `src/models/api-response-hip4-outcome-aggregate.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getHip4OutcomeBySlug

- **Signature**: `getHip4OutcomeBySlug(request: Hip4OutcomesOutcomes.GetHip4OutcomeBySlugRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError>`
- **Wire**: `GET /v1/hyperliquid/hip4/outcomes/by-slug/{slug}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OutcomeAggregate`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOutcomes.GetHip4OutcomeBySlugRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `slug` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip4OutcomeAggregate` | `apiResponseHip4OutcomeAggregateSchema` | `src/models/api-response-hip4-outcome-aggregate.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listHip4Outcomes

- **Signature**: `listHip4Outcomes(request?: Hip4OutcomesOutcomes.ListHip4OutcomesRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4OutcomeAggregateArray, Hip4OutcomesOutcomes.ListHip4OutcomesError>`
- **Wire**: `GET /v1/hyperliquid/hip4/outcomes`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4OutcomeAggregateArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesOutcomes.ListHip4OutcomesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesOutcomes.ListHip4OutcomesRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `isSettled` | `query` | `is_settled` | `boolean` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiResponseHip4OutcomeAggregateArray` | `apiResponseHip4OutcomeAggregateArraySchema` | `src/models/api-response-hip4-outcome-aggregate-array.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

