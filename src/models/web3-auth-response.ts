import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { web3UserInfoSchema, type Web3UserInfo } from "./web3-user-info.js";

/**
 * Successful SIWE verification response for an existing wallet account. The route also sets auth
 * cookies for browser/session flows.
 */
export type Web3AuthResponse = {
  success: boolean;
  user: Web3UserInfo;
  /** Always false. SIWE verification does not create wallet accounts. @default "False" */
  isNewUser?: "False";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3AuthResponseSchema: Schema<Web3AuthResponse> = s.object<Web3AuthResponse>(
  {
    success: s.boolean(),
    user: web3UserInfoSchema,
    isNewUser: s.defaulted(s.literal("False"), "False"),
    _keysMap: {
      isNewUser: "is_new_user",
    },
  },
  { additionalProperties: s.json() },
);
