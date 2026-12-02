import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";
import { walletPositionsSchema, type WalletPositions } from "./wallet-positions.js";

/** Positions of one wallet or account. */
export type ApiResponseWalletPositions = {
  success: boolean;
  /** Positions of one wallet or account at one instant. */
  data: WalletPositions;
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWalletPositionsSchema: Schema<ApiResponseWalletPositions> =
  s.object<ApiResponseWalletPositions>(
    {
      success: s.boolean(),
      data: walletPositionsSchema,
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
