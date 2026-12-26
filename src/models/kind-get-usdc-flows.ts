import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindGetUsdcFlows = {
  Deposit: "deposit",
  Withdraw: "withdraw",
  EvmIn: "evm_in",
  EvmOut: "evm_out",
} as const;
export type KindGetUsdcFlows = (typeof KindGetUsdcFlows)[keyof typeof KindGetUsdcFlows] | (string & {});

export const kindGetUsdcFlowsSchema: EnumSchema<KindGetUsdcFlows> =
  s.enumOf<KindGetUsdcFlows>(KindGetUsdcFlows);
