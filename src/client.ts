// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIPromise, type APIResponseProps } from './api-promise';
import { DemoApiScalarGalaxyError, APIError, APIConnectionError, APIConnectionTimeoutError, APIUserAbortError, NotFoundError, ConflictError, RateLimitError, BadRequestError, AuthenticationError, InternalServerError, PermissionDeniedError, UnprocessableEntityError } from './error';
import { readEnv } from './internal/utils/env';
import type { Fetch, RequestInfo } from './internal/builtin-types';
import type { HeadersLike } from './internal/headers';
import type { FinalRequestOptions, RequestOptions } from './internal/request-options';
import type { FinalizedRequestInit, MergedRequestInit, PromiseOrValue } from './internal/types';
import { toFile } from './uploads';
import { Planets } from "./resources/planets";
import { CelestialBodies } from "./resources/celestial-bodies";
import { Authentication } from "./resources/authentication";

type LogFn = (message: string, ...rest: readonly unknown[]) => void;

export type Logger = {
  error: LogFn;
  warn: LogFn;
  info: LogFn;
  debug: LogFn;
};

export type LogLevel = 'off' | 'error' | 'warn' | 'info' | 'debug';

export type AuthTokenProvider = () => string | Promise<string>;

const isLogLevel = (value: string | undefined): value is LogLevel => {
  if (value === undefined) return false;
  return ['off', 'error', 'warn', 'info', 'debug'].includes(value);
};

const environments = {
  production: "https://galaxy.scalar.com",
  responds_with_your_request_data: "{protocol}://void.scalar.com/{path}",
};
type Environment = keyof typeof environments;

export interface ClientOptions {
/**
 * JWT Bearer token authentication
 */
  bearerAuth?: string | AuthTokenProvider | undefined;

/**
 * Basic HTTP authentication
 */
  basicAuth_username?: string | AuthTokenProvider | undefined;

/**
 * API key request header
 */
  apiKeyHeader?: string | AuthTokenProvider | undefined;

/**
 * API key query parameter
 */
  apiKeyQuery?: string | AuthTokenProvider | undefined;

/**
 * API key browser cookie
 */
  apiKeyCookie?: string | AuthTokenProvider | undefined;

/**
 * OAuth 2.0 authentication
 */
  oAuth2?: string | AuthTokenProvider | undefined;

/**
 * OpenID Connect Authentication
 */
  openIdConnect?: string | AuthTokenProvider | undefined;

  /**
   * Specifies the environment to use for the API.
   *
   * Each environment maps to a different base URL:
   * - `production` corresponds to `https://galaxy.scalar.com`
   * - `responds_with_your_request_data` corresponds to `{protocol}://void.scalar.com/{path}`
   */
  environment?: Environment | undefined;

  /**
   * Override the default base URL for the API.
   *
   * Defaults to process.env["TEST1234_BASE_URL"].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time, in milliseconds, to wait for a response before aborting a request.
   *
   * Request timeouts are retried by default, so the total time may be longer when retries are enabled.
   */
  timeout?: number | undefined;

  /**
   * The maximum number of times to retry temporary failures such as network errors, 408, 409, 429, and 5xx responses.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Additional `RequestInit` options to pass to `fetch` calls.
   *
   * Per-request `fetchOptions` override these values.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` implementation.
   *
   * If omitted, the generated client uses global `fetch`.
   */
  fetch?: Fetch | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env["TEST1234_LOG"].
   */
  logLevel?: LogLevel | undefined | null;

  /**
   * Set the logger implementation.
   *
   * Defaults to `console`.
   */
  logger?: Logger | undefined | null;
}

export type DemoApiScalarGalaxyOptions = ClientOptions;

/**
 * The Scalar Galaxy is an example OpenAPI document to test OpenAPI tools and libraries. It's a fictional universe with fictional planets and fictional data. Get all the data for [all planets](#tag/planets/get/planets).
 * 
 * ## Resources
 * 
 * * https://github.com/scalar/scalar
 * * https://github.com/OAI/OpenAPI-Specification
 * * https://scalar.com
 * 
 * ## Markdown Support
 * 
 * All descriptions *can* contain ~~tons of text~~ **Markdown**. [If GitHub supports the syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax), chances are we're supporting it, too. You can even create [internal links to reference endpoints](#tag/authentication/post/user/signup).
 * 
 * <details>
 *   <summary>Examples</summary>
 * 
 *   **Blockquotes**
 * 
 *   > I love OpenAPI. <3
 * 
 *   **Tables**
 * 
 *   | Feature          | Availability |
 *   | ---------------- | ------------ |
 *   | Markdown Support | ✓            |
 * 
 *   **Accordion**
 * 
 *   ```html
 *   <details>
 *     <summary>Using Details Tags</summary>
 *     <p>HTML Example</p>
 *   </details>
 *   ```
 * 
 *   **Images**
 * 
 *   Yes, there's support for images, too!
 * 
 *   ![Empty placeholder image showing the width/height](https://images.placeholders.dev/?width=1280&height=720)
 * 
 *   **Alerts**
 * 
 *   > [!tip]
 *   > You can now use markdown alerts in your descriptions.
 * 
 * </details>
 * 
 *
 * @param {string | AuthTokenProvider | undefined} [opts.bearerAuth=process.env["BEARER_AUTH"] ?? undefined]
 * @param {string | AuthTokenProvider | undefined} [opts.basicAuth_username=process.env["BASIC_AUTH_USERNAME"] ?? undefined]
 * @param {string | AuthTokenProvider | undefined} [opts.apiKeyHeader=process.env["API_KEY_HEADER"] ?? undefined]
 * @param {string | AuthTokenProvider | undefined} [opts.apiKeyQuery=process.env["API_KEY_QUERY"] ?? undefined]
 * @param {string | AuthTokenProvider | undefined} [opts.apiKeyCookie=process.env["API_KEY_COOKIE"] ?? undefined]
 * @param {string | AuthTokenProvider | undefined} [opts.oAuth2=process.env["TEST1234_OAUTH2"] ?? undefined]
 * @param {string | AuthTokenProvider | undefined} [opts.openIdConnect=process.env["TEST1234_OPENIDCONNECT"] ?? undefined]
 * @param {Environment} [opts.environment=production] - Specifies the environment URL to use for the API.
 * @param {string | null | undefined} [opts.baseURL=process.env["TEST1234_BASE_URL"] ?? https://galaxy.scalar.com] - Override the default base URL for the API.
 * @param {number} [opts.timeout=60000] - The maximum amount of time, in milliseconds, to wait for a response before aborting a request.
 * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to pass to `fetch` calls.
 * @param {Fetch} [opts.fetch] - Specify a custom `fetch` implementation.
 * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
 * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request.
 * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request.
 * @param {LogLevel | undefined | null} opts.logLevel - Set the log level.
 * @param {Logger | undefined | null} opts.logger - Set the logger implementation.
 */
export class DemoApiScalarGalaxy {
  static DemoApiScalarGalaxy = this;
  static DEFAULT_TIMEOUT = 60000;
  static DemoApiScalarGalaxyError = DemoApiScalarGalaxyError;
  static APIError = APIError;
  static APIConnectionError = APIConnectionError;
  static APIConnectionTimeoutError = APIConnectionTimeoutError;
  static APIUserAbortError = APIUserAbortError;
  static NotFoundError = NotFoundError;
  static ConflictError = ConflictError;
  static RateLimitError = RateLimitError;
  static BadRequestError = BadRequestError;
  static AuthenticationError = AuthenticationError;
  static InternalServerError = InternalServerError;
  static PermissionDeniedError = PermissionDeniedError;
  static UnprocessableEntityError = UnprocessableEntityError;
  static toFile = toFile;
  static Planets = Planets;
  static CelestialBodies = CelestialBodies;
  static Authentication = Authentication;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger | undefined;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;
  private fetchImpl: Fetch;
  private options: ClientOptions;
  protected idempotencyHeader?: string;
  bearerAuth: string | AuthTokenProvider | undefined;
  basicAuth_username: string | AuthTokenProvider | undefined;
  apiKeyHeader: string | AuthTokenProvider | undefined;
  apiKeyQuery: string | AuthTokenProvider | undefined;
  apiKeyCookie: string | AuthTokenProvider | undefined;
  oAuth2: string | AuthTokenProvider | undefined;
  openIdConnect: string | AuthTokenProvider | undefined;

  planets: Planets;
  celestialBodies: CelestialBodies;
  authentication: Authentication;

  constructor(options: ClientOptions = {}) {
    const baseURL = options.baseURL === undefined ? readEnv("TEST1234_BASE_URL") : options.baseURL;
    const environment = options.environment ?? "production";
    if (baseURL && options.environment) throw new DemoApiScalarGalaxyError("Ambiguous URL; The `baseURL` option (or TEST1234_BASE_URL env var) and the `environment` option are given. If you want to use the environment you must pass baseURL: null");
    this.baseURL = baseURL ?? environments[environment];
    this.timeout = options.timeout ?? 60000;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetchImpl = options.fetch ?? defaultFetch();
    this.fetchOptions = options.fetchOptions;
    this.logger = options.logger ?? console;
    const envLogLevel = readEnv("TEST1234_LOG");
    this.logLevel = options.logLevel === null ? undefined : (options.logLevel ?? (isLogLevel(envLogLevel) ? envLogLevel : 'warn'));
    this.options = { ...options, baseURL, environment };
    this.bearerAuth = options.bearerAuth ?? readEnv("BEARER_AUTH");
    this.basicAuth_username = options.basicAuth_username ?? readEnv("BASIC_AUTH_USERNAME");
    this.apiKeyHeader = options.apiKeyHeader ?? readEnv("API_KEY_HEADER");
    this.apiKeyQuery = options.apiKeyQuery ?? readEnv("API_KEY_QUERY");
    this.apiKeyCookie = options.apiKeyCookie ?? readEnv("API_KEY_COOKIE");
    this.oAuth2 = options.oAuth2 ?? readEnv("TEST1234_OAUTH2");
    this.openIdConnect = options.openIdConnect ?? readEnv("TEST1234_OPENIDCONNECT");
    this.planets = new Planets(this);
    this.celestialBodies = new CelestialBodies(this);
    this.authentication = new Authentication(this);
  }

  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as new (props: ClientOptions) => this)({
      ...this.options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      fetch: this.fetchImpl,
      fetchOptions: this.fetchOptions,
      bearerAuth: this.bearerAuth,
      basicAuth_username: this.basicAuth_username,
      apiKeyHeader: this.apiKeyHeader,
      apiKeyQuery: this.apiKeyQuery,
      apiKeyCookie: this.apiKeyCookie,
      oAuth2: this.oAuth2,
      openIdConnect: this.openIdConnect,
      ...options,
    });
    return client;
  }

  buildURL(path: string, query: object | null | undefined, defaultBaseURL?: string | undefined): string {
    const url = buildUrl(defaultBaseURL ?? this.baseURL, path);
    const pathQuery = Object.fromEntries(url.searchParams);
    const mergedQuery = { ...pathQuery, ...this.options.defaultQuery, ...(query ?? {}) };
    url.search = stringifyQuery(mergedQuery);
    return url.toString();
  }

  request<T>(options: PromiseOrValue<FinalRequestOptions>, remainingRetries: number | null = null): APIPromise<T> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries));
  }

  protected async prepareOptions(_options: FinalRequestOptions): Promise<void> {}

  protected async prepareRequest(_request: RequestInit, _props: { url: string; options: FinalRequestOptions }): Promise<void> {}

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const timeout = options.timeout ?? this.timeout;
    const url = this.buildURL(options.path, { ...await this.authQueryAsync(), ...(options.query ?? {}) }, options.defaultBaseURL);
    const headers = normalizeHeaders(await this.authHeadersAsync(), this.options.defaultHeaders, options.headers);
    appendAuthCookies(headers, await this.authCookiesAsync());
    headers.set("X-Scalar-Retry-Count", String(retryCount));
    headers.set("X-Scalar-Timeout", String(timeout));
    if (this.idempotencyHeader && options.method !== "get" && !headers.has(this.idempotencyHeader)) {
      const idempotencyKey = inputOptions.idempotencyKey ?? createIdempotencyKey();
      inputOptions.idempotencyKey = idempotencyKey;
      headers.set(this.idempotencyHeader, idempotencyKey);
    }
    const body = serializeBody(options.body);
    const req: FinalizedRequestInit = {
      ...(options.signal ? { signal: options.signal } : {}),
      ...(body !== undefined ? { body } : {}),
      ...this.fetchOptions,
      ...options.fetchOptions,
      method: options.method,
      headers,
    };
    return { req, url, timeout };
  }

  private async makeRequest(optionsInput: PromiseOrValue<FinalRequestOptions>, retriesRemaining: number | null = null): Promise<APIResponseProps> {
    const finalOptions: FinalRequestOptions = await optionsInput;
    const maxRetries = finalOptions.maxRetries ?? this.maxRetries;
    retriesRemaining ??= maxRetries;
    await this.prepareOptions(finalOptions);
    const url = this.buildURL(finalOptions.path, { ...await this.authQueryAsync(), ...(finalOptions.query ?? {}) }, finalOptions.defaultBaseURL);
    const headers = normalizeHeaders(await this.authHeadersAsync(), this.options.defaultHeaders, finalOptions.headers);
    appendAuthCookies(headers, await this.authCookiesAsync());
    this.validateAuth(url, headers, finalOptions);
    const retryCount = maxRetries - retriesRemaining;
    headers.set("X-Scalar-Retry-Count", String(retryCount));
    headers.set("X-Scalar-Timeout", String(finalOptions.timeout ?? this.timeout));
    if (this.idempotencyHeader && finalOptions.method !== "get" && !headers.has(this.idempotencyHeader)) {
      const idempotencyKey = finalOptions.idempotencyKey ?? createIdempotencyKey();
      finalOptions.idempotencyKey = idempotencyKey;
      headers.set(this.idempotencyHeader, idempotencyKey);
    }
    const body = serializeBody(finalOptions.body);
    const controller = new AbortController();
    if (finalOptions.signal) finalOptions.signal.addEventListener("abort", () => controller.abort());
    const init: RequestInit = {
      method: finalOptions.method.toUpperCase(),
      headers,
      signal: controller.signal,
      ...this.fetchOptions,
      ...finalOptions.fetchOptions,
    };
    if (body !== undefined) init.body = body;
    await this.prepareRequest(init, { url, options: finalOptions });
    logDebug(this, "request", String(url), finalOptions, headers);
    if (finalOptions.signal?.aborted) throw new APIUserAbortError();
    let response: Response;
    try {
      response = await this.fetchWithTimeout(url, init, finalOptions.timeout ?? this.timeout, controller);
    } catch (error) {
      const cause = castToError(error);
      if (finalOptions.signal?.aborted) throw new APIUserAbortError();
      if (retriesRemaining > 0) return this.retryRequest(finalOptions, retriesRemaining);
      if (isAbortError(cause)) throw new APIConnectionTimeoutError({ message: cause.message });
      throw new APIConnectionError({ message: cause.message, cause });
    }
    if (!response.ok) {
      if (retriesRemaining > 0 && this.shouldRetry(response)) {
        logDebug(this, `response (error; retrying, ${retriesRemaining} attempts remaining)`, response.status, String(url), response.headers);
        return this.retryRequest(finalOptions, retriesRemaining, response.headers);
      }
      const errText = await response.text().catch((err) => castToError(err).message);
      const errJSON = safeJson(errText) as object | undefined;
      const errMessage = errJSON ? undefined : errText;
      logDebug(this, "response (error; (error; not retryable))", response.status, String(url), response.headers, errJSON ?? errMessage);
      throw APIError.generate(response.status, errJSON, errMessage, response.headers);
    }
    return { response, options: finalOptions, controller };
  }

  async fetchWithTimeout(url: RequestInfo, init: RequestInit | undefined, ms: number, controller: AbortController): Promise<Response> {
    const timeout = setTimeout(() => controller.abort(), ms);
    try {
      return await this.fetchImpl(url, init);
    } finally {
      clearTimeout(timeout);
    }
  }

  private shouldRetry(response: Response): boolean {
    const shouldRetryHeader = response.headers.get('x-should-retry');
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;
    if (response.status === 408 || response.status === 409 || response.status === 429) return true;
    return response.status >= 500;
  }

  private async retryRequest(options: FinalRequestOptions, retriesRemaining: number, responseHeaders?: Headers): Promise<APIResponseProps> {
    await sleep(this.retryDelayMillis(options, retriesRemaining, responseHeaders));
    return this.makeRequest(options, retriesRemaining - 1);
  }

  private retryDelayMillis(options: FinalRequestOptions, retriesRemaining: number, responseHeaders?: Headers): number {
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const millis = Number.parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(millis) && millis >= 0 && millis < 60000) return millis;
    }
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader) {
      const seconds = Number.parseFloat(retryAfterHeader);
      const millis = Number.isNaN(seconds) ? Date.parse(retryAfterHeader) - Date.now() : seconds * 1000;
      if (millis >= 0 && millis < 60000) return millis;
    }
    const maxRetries = options.maxRetries ?? this.maxRetries;
    const retryCount = maxRetries - retriesRemaining;
    const delay = Math.min(0.5 * 2 ** retryCount, 8);
    return delay * (1 - Math.random() * 0.25) * 1000;
  }

  get<T>(path: string, options?: PromiseOrValue<RequestOptions>): APIPromise<T> { return this.methodRequest<T>('get', path, options); }
  post<T>(path: string, options?: PromiseOrValue<RequestOptions>): APIPromise<T> { return this.methodRequest<T>('post', path, options); }
  put<T>(path: string, options?: PromiseOrValue<RequestOptions>): APIPromise<T> { return this.methodRequest<T>('put', path, options); }
  patch<T>(path: string, options?: PromiseOrValue<RequestOptions>): APIPromise<T> { return this.methodRequest<T>('patch', path, options); }
  delete<T>(path: string, options?: PromiseOrValue<RequestOptions>): APIPromise<T> { return this.methodRequest<T>('delete', path, options); }

  private methodRequest<T>(method: FinalRequestOptions["method"], path: string, options?: PromiseOrValue<RequestOptions>): APIPromise<T> {
    const requestOptions = Promise.resolve(options).then((opts) => ({ ...opts, method, path }));
    return this.request<T>(requestOptions);
  }

  private validateAuth(url: string, headers: Headers, options: FinalRequestOptions): void {
    if (headers.has("Authorization")) return;
    if (headerExplicitlyOmitted(options.headers, "Authorization")) return;
    if (headers.has("X-API-Key")) return;
    if (headerExplicitlyOmitted(options.headers, "X-API-Key")) return;
    if (new URL(url).searchParams.has("api_key")) return;
    if (cookieHeaderHas(headers.get("Cookie"), "api_key")) return;
    throw new AuthenticationError(401, {}, "Could not resolve authentication method. Expected Authorization or X-API-Key or query api_key or cookie api_key to be set.", headers);
  }

  authHeaders(): Record<string, string> {
    const headers: Record<string, string> = {};
    const bearerAuth = this.resolveAuthOptionSync("bearerAuth", this.bearerAuth);
    if (bearerAuth) headers['Authorization'] = `Bearer ${bearerAuth}`;
    const apiKeyHeader = this.resolveAuthOptionSync("apiKeyHeader", this.apiKeyHeader);
    if (apiKeyHeader) headers["X-API-Key"] = apiKeyHeader;
    const oAuth2 = this.resolveAuthOptionSync("oAuth2", this.oAuth2);
    if (oAuth2) headers['Authorization'] = `Bearer ${oAuth2}`;
    const openIdConnect = this.resolveAuthOptionSync("openIdConnect", this.openIdConnect);
    if (openIdConnect) headers['Authorization'] = `Bearer ${openIdConnect}`;
    return headers;
  }

  webSocketAuthHeaders(): Record<string, string> {
    const bearerAuth = this.resolveAuthOptionSync("bearerAuth", this.bearerAuth);
    if (bearerAuth) return { Authorization: `Bearer ${bearerAuth}` };
    const apiKeyHeader = this.resolveAuthOptionSync("apiKeyHeader", this.apiKeyHeader);
    if (apiKeyHeader) return { "X-API-Key": apiKeyHeader };
    return {};
  }

  private async authQueryAsync(): Promise<Record<string, string>> {
    const query: Record<string, string> = {};
    const apiKeyQuery = await this.resolveAuthOption("apiKeyQuery", this.apiKeyQuery);
    if (apiKeyQuery) query["api_key"] = apiKeyQuery;
    return query;
  }

  private async authCookiesAsync(): Promise<Record<string, string>> {
    const cookies: Record<string, string> = {};
    const apiKeyCookie = await this.resolveAuthOption("apiKeyCookie", this.apiKeyCookie);
    if (apiKeyCookie) cookies["api_key"] = apiKeyCookie;
    return cookies;
  }

  private async authHeadersAsync(): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};
    const bearerAuth = await this.resolveAuthOption("bearerAuth", this.bearerAuth);
    if (bearerAuth) headers['Authorization'] = `Bearer ${bearerAuth}`;
    const apiKeyHeader = await this.resolveAuthOption("apiKeyHeader", this.apiKeyHeader);
    if (apiKeyHeader) headers["X-API-Key"] = apiKeyHeader;
    const oAuth2 = await this.resolveAuthOption("oAuth2", this.oAuth2);
    if (oAuth2) headers['Authorization'] = `Bearer ${oAuth2}`;
    const openIdConnect = await this.resolveAuthOption("openIdConnect", this.openIdConnect);
    if (openIdConnect) headers['Authorization'] = `Bearer ${openIdConnect}`;
    return headers;
  }

  private async resolveAuthOption(optionName: string, value: string | AuthTokenProvider | null | undefined): Promise<string | undefined> {
    if (value == null) return undefined;
    const token = typeof value === "function" ? await value() : value;
    if (!token) throw new DemoApiScalarGalaxyError(`Expected '${optionName}' to resolve to a non-empty string.`);
    return token;
  }

  private resolveAuthOptionSync(optionName: string, value: string | AuthTokenProvider | null | undefined): string | undefined {
    if (value == null) return undefined;
    const token = typeof value === "function" ? value() : value;
    if (typeof token !== "string" || !token) throw new DemoApiScalarGalaxyError(`Expected '${optionName}' to resolve to a non-empty string.`);
    return token;
  }
}

export declare namespace DemoApiScalarGalaxy {
  export type RequestOptions = import("./internal/request-options").RequestOptions;
  export type Planet = import("./resources/planets").Planet;
  export type Satellite = import("./resources/planets").Satellite;
  export type User = import("./resources/planets").User;
  export type PlanetListAllDataParams = import("./resources/planets").PlanetListAllDataParams;
  export type PlanetListAllDataResponse = import("./resources/planets").PlanetListAllDataResponse;
  export type PlanetCreateParams = import("./resources/planets").PlanetCreateParams;
  export type PlanetUpdatePlanetParams = import("./resources/planets").PlanetUpdatePlanetParams;
  export type PlanetUploadParams = import("./resources/planets").PlanetUploadParams;
  export type PlanetUploadResponse = import("./resources/planets").PlanetUploadResponse;
  export type CelestialBody = import("./resources/celestial-bodies").CelestialBody;
  export type CelestialBodyCreateParams = import("./resources/celestial-bodies").CelestialBodyCreateParams;
  export type Credentials = import("./resources/authentication").Credentials;
  export type Token = import("./resources/authentication").Token;
  export type AuthenticationCreateUserParams = import("./resources/authentication").AuthenticationCreateUserParams;
  export type AuthenticationCreateTokenParams = import("./resources/authentication").AuthenticationCreateTokenParams;
}


const serializeBody = (body: unknown): BodyInit | undefined => {
  if (body === undefined) return undefined;
  if (typeof body === 'string' || body instanceof Blob || body instanceof FormData || body instanceof URLSearchParams) return body;
  return JSON.stringify(body);
};

const buildUrl = (baseURL: string, path: string): URL => {
  const base = baseURL.endsWith("/") ? baseURL : `${baseURL}/`;
  return new URL(path.replace(/^\/+/, ""), base);
};

const stringifyQuery = (query: object | Record<string, unknown>): string => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) appendQuery(params, key, value);
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
};

const appendQuery = (params: URLSearchParams, key: string, value: unknown): void => {
  if (value === undefined) return;
  if (value === null) { params.append(key, ""); return; }
  if (Array.isArray(value)) { for (const item of value) appendQuery(params, key, item); return; }
  if (typeof value === "object") {
    for (const [nestedKey, nestedValue] of Object.entries(value as Record<string, unknown>)) appendQuery(params, `${key}[${nestedKey}]`, nestedValue);
    return;
  }
  params.append(key, String(value));
};

const normalizeHeaders = (...sources: readonly (HeadersLike | undefined)[]): Headers => {
  const headers = new Headers();
  for (const source of sources) {
    if (!source) continue;
    if (Array.isArray(source) || source instanceof Headers) {
      new Headers(source).forEach((value, key) => headers.set(key, value));
      continue;
    }
    for (const [key, value] of Object.entries(source)) {
      if (value === null) headers.delete(key);
      else if (value !== undefined) headers.set(key, String(value));
    }
  }
  return headers;
};

const headerExplicitlyOmitted = (source: HeadersLike | undefined, name: string): boolean => {
  if (!source || Array.isArray(source) || source instanceof Headers) return false;
  const target = name.toLowerCase();
  return Object.entries(source).some(([key, value]) => key.toLowerCase() === target && value === null);
};

const appendAuthCookies = (headers: Headers, cookies: Record<string, string>): void => {
  for (const [name, value] of Object.entries(cookies)) {
    if (cookieHeaderHas(headers.get("Cookie"), name)) continue;
    const cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value);
    const existing = headers.get("Cookie");
    headers.set("Cookie", existing ? existing + "; " + cookie : cookie);
  }
};

const cookieHeaderHas = (value: string | null, name: string): boolean => {
  if (!value) return false;
  const target = encodeURIComponent(name) + "=";
  return value.split(";").some((cookie) => cookie.trim().startsWith(target));
};

const safeJson = (value: string): unknown | undefined => {
  try { return JSON.parse(value); } catch { return undefined; }
};

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const createIdempotencyKey = (): string => "scalar-sdk-" + Date.now() + "-" + Math.random().toString(16).slice(2);

const castToError = (error: unknown): Error => (error instanceof Error ? error : new Error(String(error)));

const isAbortError = (error: Error): boolean => error.name === "AbortError";

const defaultFetch = (): Fetch => {
  const fetchImpl = globalThis.fetch;
  if (typeof fetchImpl !== "function") {
    throw new DemoApiScalarGalaxyError('No fetch implementation found; pass `fetch` in client options.');
  }
  return fetchImpl.bind(globalThis) as Fetch;
};

const logDebug = (client: { logger: Logger | undefined; logLevel: LogLevel | undefined }, message: string, ...rest: readonly unknown[]): void => {
  if (client.logLevel === 'debug') client.logger?.debug(message, ...rest);
};
