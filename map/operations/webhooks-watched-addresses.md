<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhooksWatchedAddresses — operations

Accessor: `client.webhooksWatchedAddresses` · Source: `src/resources/webhooks-watched-addresses.ts` · 3 operations · Request and error types: namespace `WebhooksWatchedAddresses`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addWebhookWatchedAddress

- **Signature**: `addWebhookWatchedAddress(request: WebhooksWatchedAddresses.AddWebhookWatchedAddressRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookWatchedAddress, WebhooksWatchedAddresses.AddWebhookWatchedAddressError>`
- **Wire**: `POST /v1/webhooks/addresses`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookWatchedAddress`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksWatchedAddresses.AddWebhookWatchedAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksWatchedAddresses.AddWebhookWatchedAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |
| `body` | `body` | — | `WebhookWatchedAddressCreateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `WebhookWatchedAddressCreateRequest` | `webhookWatchedAddressCreateRequestSchema` | `src/models/webhook-watched-address-create-request.ts` |
| `ApiResponseWebhookWatchedAddress` | `apiResponseWebhookWatchedAddressSchema` | `src/models/api-response-webhook-watched-address.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteWebhookWatchedAddress

- **Signature**: `deleteWebhookWatchedAddress(request: WebhooksWatchedAddresses.DeleteWebhookWatchedAddressRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookAck, WebhooksWatchedAddresses.DeleteWebhookWatchedAddressError>`
- **Wire**: `DELETE /v1/webhooks/addresses/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookAck`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksWatchedAddresses.DeleteWebhookWatchedAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksWatchedAddresses.DeleteWebhookWatchedAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookAck` | `apiResponseWebhookAckSchema` | `src/models/api-response-webhook-ack.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listWebhookWatchedAddresses

- **Signature**: `listWebhookWatchedAddresses(request?: WebhooksWatchedAddresses.ListWebhookWatchedAddressesRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookWatchedAddressArray, WebhooksWatchedAddresses.ListWebhookWatchedAddressesError>`
- **Wire**: `GET /v1/webhooks/addresses`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWebhookWatchedAddressArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksWatchedAddresses.ListWebhookWatchedAddressesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksWatchedAddresses.ListWebhookWatchedAddressesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookWatchedAddressArray` | `apiResponseWebhookWatchedAddressArraySchema` | `src/models/api-response-webhook-watched-address-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

