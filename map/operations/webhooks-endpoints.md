<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhooksEndpoints — operations

Accessor: `client.webhooksEndpoints` · Source: `src/resources/webhooks-endpoints.ts` · 6 operations · Request and error types: namespace `WebhooksEndpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWebhookEndpoint

- **Signature**: `createWebhookEndpoint(request: WebhooksEndpoints.CreateWebhookEndpointRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookEndpointCreated, WebhooksEndpoints.CreateWebhookEndpointError>`
- **Wire**: `POST /v1/webhooks/endpoints`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookEndpointCreated`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksEndpoints.CreateWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksEndpoints.CreateWebhookEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `body` | `body` | — | `WebhookEndpointCreateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `WebhookEndpointCreateRequest` | `webhookEndpointCreateRequestSchema` | `src/models/webhook-endpoint-create-request.ts` |
| `ApiResponseWebhookEndpointCreated` | `apiResponseWebhookEndpointCreatedSchema` | `src/models/api-response-webhook-endpoint-created.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteWebhookEndpoint

- **Signature**: `deleteWebhookEndpoint(request: WebhooksEndpoints.DeleteWebhookEndpointRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookAck, WebhooksEndpoints.DeleteWebhookEndpointError>`
- **Wire**: `DELETE /v1/webhooks/endpoints/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookAck`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksEndpoints.DeleteWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksEndpoints.DeleteWebhookEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookAck` | `apiResponseWebhookAckSchema` | `src/models/api-response-webhook-ack.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### enableWebhookEndpoint

- **Signature**: `enableWebhookEndpoint(request: WebhooksEndpoints.EnableWebhookEndpointRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookAck, WebhooksEndpoints.EnableWebhookEndpointError>`
- **Wire**: `POST /v1/webhooks/endpoints/{id}/enable`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookAck`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksEndpoints.EnableWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksEndpoints.EnableWebhookEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookAck` | `apiResponseWebhookAckSchema` | `src/models/api-response-webhook-ack.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listWebhookEndpoints

- **Signature**: `listWebhookEndpoints(request?: WebhooksEndpoints.ListWebhookEndpointsRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookEndpointArray, WebhooksEndpoints.ListWebhookEndpointsError>`
- **Wire**: `GET /v1/webhooks/endpoints`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWebhookEndpointArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksEndpoints.ListWebhookEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksEndpoints.ListWebhookEndpointsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookEndpointArray` | `apiResponseWebhookEndpointArraySchema` | `src/models/api-response-webhook-endpoint-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### rotateWebhookEndpointSecret

- **Signature**: `rotateWebhookEndpointSecret(request: WebhooksEndpoints.RotateWebhookEndpointSecretRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookEndpointSecret, WebhooksEndpoints.RotateWebhookEndpointSecretError>`
- **Wire**: `POST /v1/webhooks/endpoints/{id}/rotate`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookEndpointSecret`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksEndpoints.RotateWebhookEndpointSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksEndpoints.RotateWebhookEndpointSecretRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookEndpointSecret` | `apiResponseWebhookEndpointSecretSchema` | `src/models/api-response-webhook-endpoint-secret.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### testWebhookEndpoint

- **Signature**: `testWebhookEndpoint(request: WebhooksEndpoints.TestWebhookEndpointRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookDeliveryQueued, WebhooksEndpoints.TestWebhookEndpointError>`
- **Wire**: `POST /v1/webhooks/endpoints/{id}/test`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookDeliveryQueued`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksEndpoints.TestWebhookEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksEndpoints.TestWebhookEndpointRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookDeliveryQueued` | `apiResponseWebhookDeliveryQueuedSchema` | `src/models/api-response-webhook-delivery-queued.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

