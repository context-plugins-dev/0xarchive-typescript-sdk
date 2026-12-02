import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3ApiKey = {
  /** Unique key ID */
  id?: string;
  /** Key name */
  name?: string;
  /** First characters of the key for identification */
  keyPrefix?: string;
  /** Whether the key is currently active */
  isActive?: boolean;
  /** Last usage timestamp */
  lastUsedAt?: Date | null;
  /** Creation timestamp */
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3ApiKeySchema: Schema<Web3ApiKey> = s.object<Web3ApiKey>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    keyPrefix: s.optional(s.string()),
    isActive: s.optional(s.boolean()),
    lastUsedAt: s.optionalNullable(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    _keysMap: {
      keyPrefix: "key_prefix",
      isActive: "is_active",
      lastUsedAt: "last_used_at",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
