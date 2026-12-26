<!-- Generated file — do not edit; regenerated with the SDK. -->

# Feedback — operations

Accessor: `client.feedback` · Source: `src/resources/feedback.ts` · 1 operation · Request and error types: namespace `Feedback`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### submitFeedback

- **Signature**: `submitFeedback(request: Feedback.SubmitFeedbackRequest, options?: RequestOptions): ApiPromise<FeedbackSubmissionResponse, Feedback.SubmitFeedbackError>`
- **Wire**: `POST /v1/feedback`
- **Auth**: any of `apiKeyAuth`, `bearerAuth`, `browserSessionCookieAuth`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: `application/json` — the `body` field
- **Returns**: `FeedbackSubmissionResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Feedback.SubmitFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Feedback.SubmitFeedbackRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `FeedbackSubmissionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `FeedbackSubmissionRequest` | `feedbackSubmissionRequestSchema` | `src/models/feedback-submission-request.ts` |
| `FeedbackSubmissionResponse` | `feedbackSubmissionResponseSchema` | `src/models/feedback-submission-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

