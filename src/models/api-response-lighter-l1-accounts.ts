import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lighterL1AccountsSchema, type LighterL1Accounts } from "./lighter-l1-accounts.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Lighter accounts owned by an L1 address. */
export type ApiResponseLighterL1Accounts = {
  success: boolean;
  /** Lighter mainnet accounts owned by one L1 address. */
  data: LighterL1Accounts;
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterL1AccountsSchema: Schema<ApiResponseLighterL1Accounts> =
  s.object<ApiResponseLighterL1Accounts>(
    {
      success: s.boolean(),
      data: lighterL1AccountsSchema,
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
