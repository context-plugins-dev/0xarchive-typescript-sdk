import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyCookieAuth, apiKeyHeaderAuth, bearerAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly apiKeyAuth: AuthScheme;
  readonly bearerAuth: AuthScheme;
  readonly browserSessionCookieAuth: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    apiKeyAuth: apiKeyHeaderAuth("apiKeyAuth", {
      name: "X-API-Key",
      secret: options.apiKeyAuth ?? environmentVariable("XARCHIVE0_API_KEY_AUTH"),
    }),
    bearerAuth: bearerAuth("bearerAuth", options.bearerAuth ?? environmentVariable("XARCHIVE0_BEARER_AUTH")),
    browserSessionCookieAuth: apiKeyCookieAuth("browserSessionCookieAuth", {
      name: "ox_access_token",
      secret:
        options.browserSessionCookieAuth ?? environmentVariable("XARCHIVE0_BROWSER_SESSION_COOKIE_AUTH"),
    }),
  };
}
