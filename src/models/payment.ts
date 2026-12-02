import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Payment = {
  /** Amount in micro-USDC (6 decimals) */
  amount?: string;
  /** Treasury address to send USDC to */
  payTo?: string;
  /** Blockchain network */
  network?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentSchema: Schema<Payment> = s.object<Payment>(
  {
    amount: s.optional(s.string()),
    payTo: s.optional(s.string()),
    network: s.optional(s.string()),
    _keysMap: {
      payTo: "pay_to",
    },
  },
  { additionalProperties: s.json() },
);
