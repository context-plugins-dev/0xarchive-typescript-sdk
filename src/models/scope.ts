import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Who the event is about. `public` is market wide, `user` is your own account and platform
 * activity, and `addresses` reports only on wallets on your watched list.
 */
export const Scope = {
  Public: "public",
  User: "user",
  Addresses: "addresses",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
