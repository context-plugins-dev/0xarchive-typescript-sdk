import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A freshly rotated signing secret. */
export type WebhookEndpointSecret = {
  /**
   * The new signing secret. The previous one keeps verifying for 24 hours so a receiver can roll
   * over without dropping deliveries.
   */
  secret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEndpointSecretSchema: Schema<WebhookEndpointSecret> = s.object<WebhookEndpointSecret>(
  {
    secret: s.string(),
  },
  { additionalProperties: s.json() },
);
