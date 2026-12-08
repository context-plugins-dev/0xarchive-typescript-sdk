<!-- Generated file — do not edit; regenerated with the SDK. -->

# Hip4OutcomesQuestions — operations

Accessor: `client.hip4OutcomesQuestions` · Source: `src/resources/hip4-outcomes-questions.ts` · 2 operations · Request and error types: namespace `Hip4OutcomesQuestions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHip4Question

- **Signature**: `getHip4Question(request: Hip4OutcomesQuestions.GetHip4QuestionRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4Question, Hip4OutcomesQuestions.GetHip4QuestionError>`
- **Wire**: `GET /v1/hyperliquid/hip4/questions/{question_id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4Question`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesQuestions.GetHip4QuestionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesQuestions.GetHip4QuestionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `questionId` | `path` | `question_id` | `number` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip4Question` | `apiResponseHip4QuestionSchema` | `src/models/api-response-hip4-question.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listHip4Questions

- **Signature**: `listHip4Questions(request?: Hip4OutcomesQuestions.ListHip4QuestionsRequest, options?: RequestOptions): ApiPromise<ApiResponseHip4QuestionArray, Hip4OutcomesQuestions.ListHip4QuestionsError>`
- **Wire**: `GET /v1/hyperliquid/hip4/questions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseHip4QuestionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Hip4OutcomesQuestions.ListHip4QuestionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Hip4OutcomesQuestions.ListHip4QuestionsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseHip4QuestionArray` | `apiResponseHip4QuestionArraySchema` | `src/models/api-response-hip4-question-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

