import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentSchema, type Payment } from "./payment.js";

export type V1Web3Subscribe402Error1 = {
  payment?: Payment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1Web3Subscribe402Error1Schema: Schema<V1Web3Subscribe402Error1> =
  s.object<V1Web3Subscribe402Error1>(
    {
      payment: s.optional(s.lazy(() => paymentSchema)),
    },
    { additionalProperties: s.json() },
  );
