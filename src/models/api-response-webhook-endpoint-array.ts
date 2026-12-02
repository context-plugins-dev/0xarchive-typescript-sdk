import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

/** API response containing your webhook delivery endpoints. */
export type ApiResponseWebhookEndpointArray = {
  success: boolean;
  data: WebhookEndpoint[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseWebhookEndpointArrayProperties: s.Shape<ApiResponseWebhookEndpointArray> = {
  success: s.boolean(),
  data: s.array(s.lazy(() => webhookEndpointInternalSchema)),
  meta: responseMetaSchema,
};

export const apiResponseWebhookEndpointArrayInternalSchema: Schema<ApiResponseWebhookEndpointArray> =
  s.object<ApiResponseWebhookEndpointArray>(apiResponseWebhookEndpointArrayProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseWebhookEndpointArraySchema: Schema<ApiResponseWebhookEndpointArray> = s.lazySchema(
  () =>
    s.object<ApiResponseWebhookEndpointArray>(
      {
        ...apiResponseWebhookEndpointArrayProperties,
        data: s.array(s.lazy(() => webhookEndpointSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
