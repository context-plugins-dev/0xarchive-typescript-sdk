import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4QuestionSchema, type Hip4Question } from "./hip4-question.js";

/** API response containing one HIP-4 question. */
export type ApiResponseHip4Question = {
  success?: boolean;
  /**
   * HIP-4 question: multi-choice resolver that groups N binary outcomes under one ballot. One named
   * outcome per choice plus a fallback outcome that wins when no named choice resolves.
   */
  data?: Hip4Question;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4QuestionSchema: Schema<ApiResponseHip4Question> =
  s.object<ApiResponseHip4Question>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip4QuestionSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
