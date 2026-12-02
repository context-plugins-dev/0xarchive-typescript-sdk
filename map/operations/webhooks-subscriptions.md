<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhooksSubscriptions — operations

Accessor: `client.webhooksSubscriptions` · Source: `src/resources/webhooks-subscriptions.ts` · 6 operations · Request and error types: namespace `WebhooksSubscriptions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWebhookSubscription

- **Signature**: `createWebhookSubscription(request: WebhooksSubscriptions.CreateWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookSubscription, WebhooksSubscriptions.CreateWebhookSubscriptionError>`
- **Wire**: `POST /v1/webhooks/subscriptions`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookSubscription`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksSubscriptions.CreateWebhookSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksSubscriptions.CreateWebhookSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `body` | `body` | — | `WebhookSubscriptionCreateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `WebhookSubscriptionCreateRequest` | `webhookSubscriptionCreateRequestSchema` | `src/models/webhook-subscription-create-request.ts` |
| `ApiResponseWebhookSubscription` | `apiResponseWebhookSubscriptionSchema` | `src/models/api-response-webhook-subscription.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteWebhookSubscription

- **Signature**: `deleteWebhookSubscription(request: WebhooksSubscriptions.DeleteWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookAck, WebhooksSubscriptions.DeleteWebhookSubscriptionError>`
- **Wire**: `DELETE /v1/webhooks/subscriptions/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookAck`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksSubscriptions.DeleteWebhookSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksSubscriptions.DeleteWebhookSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookAck` | `apiResponseWebhookAckSchema` | `src/models/api-response-webhook-ack.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listWebhookSubscriptions

- **Signature**: `listWebhookSubscriptions(request?: WebhooksSubscriptions.ListWebhookSubscriptionsRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookSubscriptionArray, WebhooksSubscriptions.ListWebhookSubscriptionsError>`
- **Wire**: `GET /v1/webhooks/subscriptions`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWebhookSubscriptionArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksSubscriptions.ListWebhookSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksSubscriptions.ListWebhookSubscriptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookSubscriptionArray` | `apiResponseWebhookSubscriptionArraySchema` | `src/models/api-response-webhook-subscription-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### resumeAllWebhookSubscriptions

- **Signature**: `resumeAllWebhookSubscriptions(request?: WebhooksSubscriptions.ResumeAllWebhookSubscriptionsRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookSubscriptionResumeAll, WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError>`
- **Wire**: `POST /v1/webhooks/subscriptions/resume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookSubscriptionResumeAll`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [409] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksSubscriptions.ResumeAllWebhookSubscriptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookSubscriptionResumeAll` | `apiResponseWebhookSubscriptionResumeAllSchema` | `src/models/api-response-webhook-subscription-resume-all.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### resumeWebhookSubscription

- **Signature**: `resumeWebhookSubscription(request: WebhooksSubscriptions.ResumeWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookSubscriptionResume, WebhooksSubscriptions.ResumeWebhookSubscriptionError>`
- **Wire**: `POST /v1/webhooks/subscriptions/{id}/resume`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookSubscriptionResume`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksSubscriptions.ResumeWebhookSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksSubscriptions.ResumeWebhookSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookSubscriptionResume` | `apiResponseWebhookSubscriptionResumeSchema` | `src/models/api-response-webhook-subscription-resume.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateWebhookSubscription

- **Signature**: `updateWebhookSubscription(request: WebhooksSubscriptions.UpdateWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookSubscription, WebhooksSubscriptions.UpdateWebhookSubscriptionError>`
- **Wire**: `PATCH /v1/webhooks/subscriptions/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookSubscription`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksSubscriptions.UpdateWebhookSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksSubscriptions.UpdateWebhookSubscriptionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `body` | `body` | — | `WebhookSubscriptionUpdateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `WebhookSubscriptionUpdateRequest` | `webhookSubscriptionUpdateRequestSchema` | `src/models/webhook-subscription-update-request.ts` |
| `ApiResponseWebhookSubscription` | `apiResponseWebhookSubscriptionSchema` | `src/models/api-response-webhook-subscription.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

