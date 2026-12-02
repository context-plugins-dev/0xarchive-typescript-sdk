import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookEndpointCreatedInternalSchema,
  webhookEndpointCreatedSchema,
  type WebhookEndpointCreated,
} from "./webhook-endpoint-created.js";

/** API response containing a newly created endpoint and its signing secret. */
export type ApiResponseWebhookEndpointCreated = {
  success?: boolean;
  /**
   * A newly created endpoint, including the signing secret. This is one of the two responses that
   * carry the secret; the other is a rotation. Store it now, because it is not shown again.
   */
  data?: WebhookEndpointCreated;
  /** That the secret is shown once. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseWebhookEndpointCreatedProperties: s.Shape<ApiResponseWebhookEndpointCreated> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => webhookEndpointCreatedInternalSchema)),
  note: s.optional(s.string()),
};

export const apiResponseWebhookEndpointCreatedInternalSchema: Schema<ApiResponseWebhookEndpointCreated> =
  s.object<ApiResponseWebhookEndpointCreated>(apiResponseWebhookEndpointCreatedProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseWebhookEndpointCreatedSchema: Schema<ApiResponseWebhookEndpointCreated> =
  s.lazySchema(() =>
    s.object<ApiResponseWebhookEndpointCreated>(
      {
        ...apiResponseWebhookEndpointCreatedProperties,
        data: s.optional(s.lazy(() => webhookEndpointCreatedSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
