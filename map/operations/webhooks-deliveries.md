<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhooksDeliveries — operations

Accessor: `client.webhooksDeliveries` · Source: `src/resources/webhooks-deliveries.ts` · 2 operations · Request and error types: namespace `WebhooksDeliveries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listWebhookDeliveries

- **Signature**: `listWebhookDeliveries(request: WebhooksDeliveries.ListWebhookDeliveriesRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookDeliveryArray, WebhooksDeliveries.ListWebhookDeliveriesError>`
- **Wire**: `GET /v1/webhooks/endpoints/{id}/deliveries`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWebhookDeliveryArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksDeliveries.ListWebhookDeliveriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksDeliveries.ListWebhookDeliveriesRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookDeliveryArray` | `apiResponseWebhookDeliveryArraySchema` | `src/models/api-response-webhook-delivery-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### redeliverWebhookDelivery

- **Signature**: `redeliverWebhookDelivery(request: WebhooksDeliveries.RedeliverWebhookDeliveryRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookRedelivery, WebhooksDeliveries.RedeliverWebhookDeliveryError>`
- **Wire**: `POST /v1/webhooks/deliveries/{id}/redeliver`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiResponseWebhookRedelivery`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksDeliveries.RedeliverWebhookDeliveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [409] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksDeliveries.RedeliverWebhookDeliveryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookRedelivery` | `apiResponseWebhookRedeliverySchema` | `src/models/api-response-webhook-redelivery.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

