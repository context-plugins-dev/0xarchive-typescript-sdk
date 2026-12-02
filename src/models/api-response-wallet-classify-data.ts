import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { walletClassifyDataSchema, type WalletClassifyData } from "./wallet-classify-data.js";

/** API response containing bulk wallet classification results. */
export type ApiResponseWalletClassifyData = {
  success?: boolean;
  /** Bulk wallet classification response body. */
  data?: WalletClassifyData;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWalletClassifyDataSchema: Schema<ApiResponseWalletClassifyData> =
  s.object<ApiResponseWalletClassifyData>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => walletClassifyDataSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
