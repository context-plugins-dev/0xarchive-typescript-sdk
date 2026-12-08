import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fundingPaymentSchema, type FundingPayment } from "./funding-payment.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Funding payments ordered by timestamp, then symbol. */
export type ApiResponseFundingPaymentArray = {
  success: boolean;
  data: FundingPayment[];
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseFundingPaymentArraySchema: Schema<ApiResponseFundingPaymentArray> =
  s.object<ApiResponseFundingPaymentArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => fundingPaymentSchema)),
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
