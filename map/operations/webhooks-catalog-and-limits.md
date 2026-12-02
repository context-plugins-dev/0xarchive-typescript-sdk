<!-- Generated file — do not edit; regenerated with the SDK. -->

# WebhooksCatalogAndLimits — operations

Accessor: `client.webhooksCatalogAndLimits` · Source: `src/resources/webhooks-catalog-and-limits.ts` · 2 operations · Request and error types: namespace `WebhooksCatalogAndLimits`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getWebhookLimits

- **Signature**: `getWebhookLimits(request?: WebhooksCatalogAndLimits.GetWebhookLimitsRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookLimits, WebhooksCatalogAndLimits.GetWebhookLimitsError>`
- **Wire**: `GET /v1/webhooks/limits`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWebhookLimits`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksCatalogAndLimits.GetWebhookLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksCatalogAndLimits.GetWebhookLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookLimits` | `apiResponseWebhookLimitsSchema` | `src/models/api-response-webhook-limits.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listWebhookEventTypes

- **Signature**: `listWebhookEventTypes(request?: WebhooksCatalogAndLimits.ListWebhookEventTypesRequest, options?: RequestOptions): ApiPromise<ApiResponseWebhookEventTypeArray, WebhooksCatalogAndLimits.ListWebhookEventTypesError>`
- **Wire**: `GET /v1/webhooks/event-types`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiResponseWebhookEventTypeArray`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `WebhooksCatalogAndLimits.ListWebhookEventTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WebhooksCatalogAndLimits.ListWebhookEventTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `ApiResponseWebhookEventTypeArray` | `apiResponseWebhookEventTypeArraySchema` | `src/models/api-response-webhook-event-type-array.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

