import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4QuestionSchema, type Hip4Question } from "./hip4-question.js";

/** API response containing HIP-4 questions. */
export type ApiResponseHip4QuestionArray = {
  success?: boolean;
  data?: Hip4Question[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4QuestionArraySchema: Schema<ApiResponseHip4QuestionArray> =
  s.object<ApiResponseHip4QuestionArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip4QuestionSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
