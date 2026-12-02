import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Latest deployer-pushed external and mark price for a HIP-3 market. */
export type Hip3OracleExternalPrice = {
  /** HIP-3 symbol. */
  symbol: string;
  /** Externally derived reference price when available. */
  externalPrice?: number | null;
  /** On-chain mark input. */
  markPrice?: number | null;
  /** Source block number. */
  blockNumber: number;
  /** Source timestamp in Unix milliseconds. */
  timestamp: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip3OracleExternalPriceSchema: Schema<Hip3OracleExternalPrice> =
  s.object<Hip3OracleExternalPrice>(
    {
      symbol: s.string(),
      externalPrice: s.optionalNullable(s.float64()),
      markPrice: s.optionalNullable(s.float64()),
      blockNumber: s.int(),
      timestamp: s.int(),
      _keysMap: {
        externalPrice: "external_price",
        markPrice: "mark_price",
        blockNumber: "block_number",
      },
    },
    { additionalProperties: s.json() },
  );
