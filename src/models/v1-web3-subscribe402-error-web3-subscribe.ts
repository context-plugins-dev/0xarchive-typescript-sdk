import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentSchema, type Payment } from "./payment.js";

export type V1Web3Subscribe402ErrorWeb3Subscribe = {
  payment?: Payment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1Web3Subscribe402ErrorWeb3SubscribeSchema: Schema<V1Web3Subscribe402ErrorWeb3Subscribe> =
  s.object<V1Web3Subscribe402ErrorWeb3Subscribe>(
    {
      payment: s.optional(s.lazy(() => paymentSchema)),
    },
    { additionalProperties: s.json() },
  );
