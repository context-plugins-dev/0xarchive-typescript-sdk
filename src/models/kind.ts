import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `deposit` and `withdraw`: the Arbitrum bridge. `evm_in` and `evm_out`: USDC from and to HyperEVM,
 * which is also how CCTP moves USDC in and out of HyperCore.
 */
export const Kind = {
  Deposit: "deposit",
  Withdraw: "withdraw",
  EvmIn: "evm_in",
  EvmOut: "evm_out",
} as const;
export type Kind = (typeof Kind)[keyof typeof Kind] | (string & {});

export const kindSchema: EnumSchema<Kind> = s.enumOf<Kind>(Kind);
