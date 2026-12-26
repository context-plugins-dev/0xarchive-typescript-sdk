import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Value type the parameter accepts. */
export const TypeWebhookEventTypeParam = {
  Integer: "integer",
  Number: "number",
  String: "string",
  ArrayOfNumber: "array_of_number",
} as const;
export type TypeWebhookEventTypeParam =
  | (typeof TypeWebhookEventTypeParam)[keyof typeof TypeWebhookEventTypeParam]
  | (string & {});

export const typeWebhookEventTypeParamSchema: EnumSchema<TypeWebhookEventTypeParam> =
  s.enumOf<TypeWebhookEventTypeParam>(TypeWebhookEventTypeParam);
