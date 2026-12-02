<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhooksPreviews — operations

Accessor: `client.webhooksPreviews` · Source: `src/resources/webhooks-previews.ts` · 2 operations · Request and error types: namespace `WebhooksPreviews`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### dryRunWebhookSubscription

- **Signature**: `dryRunWebhookSubscription(request: WebhooksPreviews.DryRunWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookDryRun, WebhooksPreviews.DryRunWebhookSubscriptionError>`
- **Wire**: `POST /v1/webhooks/subscriptions/dry-run`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookDryRun`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksPreviews.DryRunWebhookSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"errorResponse4"` [503] `ErrorResponse` · `"errorResponse5"` [504] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksPreviews.DryRunWebhookSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `body` | `body` | — | `WebhookDryRunRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `WebhookDryRunRequest` | `webhookDryRunRequestSchema` | `src/models/webhook-dry-run-request.ts` |
| `ApiResponseWebhookDryRun` | `apiResponseWebhookDryRunSchema` | `src/models/api-response-webhook-dry-run.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### estimateWebhookSubscription

- **Signature**: `estimateWebhookSubscription(request: WebhooksPreviews.EstimateWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookEstimate, WebhooksPreviews.EstimateWebhookSubscriptionError>`
- **Wire**: `POST /v1/webhooks/subscriptions/estimate`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookEstimate`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksPreviews.EstimateWebhookSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"errorResponse4"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksPreviews.EstimateWebhookSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `body` | `body` | — | `WebhookEstimateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `WebhookEstimateRequest` | `webhookEstimateRequestSchema` | `src/models/webhook-estimate-request.ts` |
| `ApiResponseWebhookEstimate` | `apiResponseWebhookEstimateSchema` | `src/models/api-response-webhook-estimate.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

