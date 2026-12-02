import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** API response for a webhook management call that returns nothing beyond confirmation. */
export type ApiResponseWebhookAck = {
  success: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookAckSchema: Schema<ApiResponseWebhookAck> = s.object<ApiResponseWebhookAck>(
  {
    success: s.boolean(),
  },
  { additionalProperties: s.json() },
);
