import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

/**
 * A tunable parameter declared by an event type. Values sent under `params` are validated against
 * this declaration, and any declared parameter left unset is stored at its default.
 */
export type WebhookEventTypeParam = {
  /** Value type the parameter accepts. */
  type?: Type;
  /** Unit the value is expressed in, when it has one. */
  unit?: string;
  /** Value used when the parameter is not supplied. */
  default?: Record<string, unknown>;
  /** Lowest accepted value, when the parameter is bounded below. */
  min?: number;
  /** Highest accepted value, when the parameter is bounded above. */
  max?: number;
  /** Accepted values, when the parameter is a fixed choice. */
  enum?: Record<string, unknown>[];
  /** What the parameter changes. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventTypeParamSchema: Schema<WebhookEventTypeParam> = s.object<WebhookEventTypeParam>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    unit: s.optional(s.string()),
    default: s.optional(s.record(s.string(), s.unknown())),
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    enum: s.optional(s.array(s.record(s.string(), s.unknown()))),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
