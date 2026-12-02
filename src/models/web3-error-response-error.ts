import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3ErrorResponseError = {
  code: number;
  error: string;
  errorCode: string;
  requestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3ErrorResponseErrorSchema: Schema<Web3ErrorResponseError> = s.object<Web3ErrorResponseError>(
  {
    code: s.int(),
    error: s.string(),
    errorCode: s.string(),
    requestId: s.string(),
    _keysMap: {
      errorCode: "error_code",
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
