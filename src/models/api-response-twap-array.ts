import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { twapRecordSchema, type TwapRecord } from "./twap-record.js";

export type ApiResponseTwapArray = {
  success?: boolean;
  data?: TwapRecord[];
  /**
   * Deprecated name of `ResponseMeta`, kept so existing references resolve.
   *
   * @deprecated
   */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseTwapArraySchema: Schema<ApiResponseTwapArray> = s.object<ApiResponseTwapArray>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.array(s.lazy(() => twapRecordSchema))),
    meta: s.optional(s.lazy(() => apiMetaSchema)),
  },
  { additionalProperties: s.json() },
);
