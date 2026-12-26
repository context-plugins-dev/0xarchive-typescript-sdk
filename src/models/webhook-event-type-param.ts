import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeWebhookEventTypeParamSchema,
  type TypeWebhookEventTypeParam,
} from "./type-webhook-event-type-param.js";

/**
 * A tunable parameter declared by an event type. Values sent under `params` are validated against
 * this declaration, and any declared parameter left unset is stored at its default.
 */
export type WebhookEventTypeParam = {
  /** Value type the parameter accepts. */
  type?: TypeWebhookEventTypeParam;
  /** Unit the value is expressed in, when it has one. */
  unit?: string;
  /** Value used when the parameter is not supplied. */
  default?: unknown;
  /** Lowest accepted value, when the parameter is bounded below. */
  min?: number;
  /** Highest accepted value, when the parameter is bounded above. */
  max?: number;
  /** Accepted values, when the parameter is a fixed choice. */
  enum?: unknown[];
  /** What the parameter changes. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventTypeParamSchema: Schema<WebhookEventTypeParam> = s.object<WebhookEventTypeParam>(
  {
    type: s.optional(s.lazy(() => typeWebhookEventTypeParamSchema)),
    unit: s.optional(s.string()),
    default: s.optional(s.unknown()),
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    enum: s.optional(s.array(s.unknown())),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
