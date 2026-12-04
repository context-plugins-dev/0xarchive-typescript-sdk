<!-- Generated file — do not edit; regenerated with the SDK. -->

# Web3Authentication — operations

Accessor: `client.web3Authentication` · Source: `src/resources/web3-authentication.ts` · 6 operations · Request and error types: namespace `Web3Authentication`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### web3Challenge

- **Signature**: `web3Challenge(request: Web3Authentication.Web3ChallengeRequestParams, options?: RequestOptions): ApiPromise<Web3ChallengeResponse, Web3Authentication.Web3ChallengeError>`
- **Wire**: `POST /v1/auth/web3/challenge`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Web3ChallengeResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Web3Authentication.Web3ChallengeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Web3Authentication.Web3ChallengeRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Web3ChallengeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Web3ChallengeRequest` | `web3ChallengeRequestSchema` | `src/models/web3-challenge-request.ts` |
| `Web3ChallengeResponse` | `web3ChallengeResponseSchema` | `src/models/web3-challenge-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### web3ListKeys

- **Signature**: `web3ListKeys(request: Web3Authentication.Web3ListKeysRequest, options?: RequestOptions): ApiPromise<Web3KeysResponse, Web3Authentication.Web3ListKeysError>`
- **Wire**: `POST /v1/web3/keys`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Web3KeysResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Web3Authentication.Web3ListKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Web3Authentication.Web3ListKeysRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Web3KeysRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Web3KeysRequest` | `web3KeysRequestSchema` | `src/models/web3-keys-request.ts` |
| `Web3KeysResponse` | `web3KeysResponseSchema` | `src/models/web3-keys-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### web3RevokeKey

- **Signature**: `web3RevokeKey(request: Web3Authentication.Web3RevokeKeyRequest, options?: RequestOptions): ApiPromise<Web3RevokeResponse, Web3Authentication.Web3RevokeKeyError>`
- **Wire**: `POST /v1/web3/keys/revoke`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Web3RevokeResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Web3Authentication.Web3RevokeKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Web3Authentication.Web3RevokeKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Web3RevokeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Web3RevokeRequest` | `web3RevokeRequestSchema` | `src/models/web3-revoke-request.ts` |
| `Web3RevokeResponse` | `web3RevokeResponseSchema` | `src/models/web3-revoke-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### web3Signup

- **Signature**: `web3Signup(options?: RequestOptions): ApiPromise<undefined, Web3Authentication.Web3SignupError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /v1/web3/signup`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Web3Authentication.Web3SignupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"web3ErrorResponse"` [410] `Web3ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Web3ErrorResponse` | `web3ErrorResponseSchema` | `src/models/web3-error-response.ts` |

### web3Subscribe

- **Signature**: `web3Subscribe(request: Web3Authentication.Web3SubscribeRequestParams, options?: RequestOptions): ApiPromise<Web3SubscribeResponse, Web3Authentication.Web3SubscribeError>`
- **Wire**: `POST /v1/web3/subscribe`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Web3SubscribeResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Web3Authentication.Web3SubscribeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v1Web3Subscribe402ErrorWeb3Subscribe"` [402] `V1Web3Subscribe402ErrorWeb3Subscribe` · `"web3ErrorResponse"` [403] `Web3ErrorResponse` · `"error"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Web3Authentication.Web3SubscribeRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `paymentSignature` | `header` | `payment-signature` | `string` | no |
| `body` | `body` | — | `Web3SubscribeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Web3SubscribeRequest` | `web3SubscribeRequestSchema` | `src/models/web3-subscribe-request.ts` |
| `Web3SubscribeResponse` | `web3SubscribeResponseSchema` | `src/models/web3-subscribe-response.ts` |
| `V1Web3Subscribe402ErrorWeb3Subscribe` | `v1Web3Subscribe402ErrorWeb3SubscribeSchema` | `src/models/v1-web3-subscribe402-error-web3-subscribe.ts` |
| `Web3ErrorResponse` | `web3ErrorResponseSchema` | `src/models/web3-error-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### web3Verify

- **Signature**: `web3Verify(request: Web3Authentication.Web3VerifyRequestParams, options?: RequestOptions): ApiPromise<Web3AuthResponse, Web3Authentication.Web3VerifyError>`
- **Wire**: `POST /v1/auth/web3/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Web3AuthResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `Web3Authentication.Web3VerifyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"web3ErrorResponse"` [403] `Web3ErrorResponse` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Web3Authentication.Web3VerifyRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Web3VerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Web3VerifyRequest` | `web3VerifyRequestSchema` | `src/models/web3-verify-request.ts` |
| `Web3AuthResponse` | `web3AuthResponseSchema` | `src/models/web3-auth-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `Web3ErrorResponse` | `web3ErrorResponseSchema` | `src/models/web3-error-response.ts` |

