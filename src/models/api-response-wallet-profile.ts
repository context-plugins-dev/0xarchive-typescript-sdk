import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { walletProfileSchema, type WalletProfile } from "./wallet-profile.js";

export type ApiResponseWalletProfile = {
  success?: boolean;
  data?: WalletProfile;
  /**
   * Deprecated name of `ResponseMeta`, kept so existing references resolve.
   *
   * @deprecated
   */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWalletProfileSchema: Schema<ApiResponseWalletProfile> =
  s.object<ApiResponseWalletProfile>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => walletProfileSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
