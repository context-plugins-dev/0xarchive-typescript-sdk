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
  /**
   * Optional bearer access token. OAuth access tokens require the mcp:feedback.write scope.
   *
   * @remarks
   * Unset, it is read from `XARCHIVE0_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
  /**
   * Optional browser session cookie. The API associates the submission with an account only after
   * validating this credential.
   *
   * @remarks
   * Unset, it is read from `XARCHIVE0_BROWSER_SESSION_COOKIE_AUTH`.
   */
  readonly browserSessionCookieAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  /** Production API */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
