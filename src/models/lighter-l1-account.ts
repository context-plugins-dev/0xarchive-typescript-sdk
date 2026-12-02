import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LighterL1Account = {
  /** Lighter account index as a string. */
  accountIndex: string;
  /** Lighter account type as reported by Lighter. */
  accountType: number;
  /** First time the account was seen. */
  firstSeen: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lighterL1AccountSchema: Schema<LighterL1Account> = s.object<LighterL1Account>(
  {
    accountIndex: s.string(),
    accountType: s.int(),
    firstSeen: s.nullable(s.dateTime()),
    _keysMap: {
      accountIndex: "account_index",
      accountType: "account_type",
      firstSeen: "first_seen",
    },
  },
  { additionalProperties: s.json() },
);
