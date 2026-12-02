import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * API key for authentication. Get yours at https://0xarchive.io/dashboard
   *
   * @remarks
   * Unset, it is read from `XARCHIVE0_API_KEY_AUTH`.
   */
  readonly apiKeyAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  /** Production API */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
