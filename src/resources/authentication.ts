// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from "../resource";
import { APIPromise } from "../api-promise";
import type { RequestOptions } from "../internal/request-options";

const omitParams = (params: object, names: readonly string[]): Record<string, unknown> => {
  const out: Record<string, unknown> = { ...(params as Record<string, unknown>) };
  for (const name of names) delete out[name];
  return out;
};

export class Authentication extends APIResource {
  /**
   * Time to create a user account, eh?
   */
  createUser(body: AuthenticationCreateUserParams | null | undefined = undefined, options?: RequestOptions): APIPromise<User> {
    return this._client.post("/user/signup", { body: body, ...options });
  }
  /**
   * Yeah, this is the boring security stuff. Just get your super secret token and move on.
   */
  createToken(body: Credentials | null | undefined = undefined, options?: RequestOptions): APIPromise<Token> {
    return this._client.post("/auth/token", { body: body, ...options });
  }
  /**
   * Find yourself they say. That's what you can do here.
   */
  listMe(options?: RequestOptions): APIPromise<User> {
    return this._client.get("/me", options);
  }
}

/**
 * A user
 */
export interface User {
  id?: number;
  name?: string;
}

/**
 * Credentials to authenticate a user
 */
export interface Credentials {
  email: string;
}

/**
 * A token to authenticate a user
 */
export interface Token {
  token?: string;
}

export interface AuthenticationCreateUserParams {
  email: string;
  password: string;
  name?: string;
}

export interface AuthenticationCreateTokenParams {
  email: string;
  password: string;
}
export declare namespace Authentication {
  export { type User as User, type Credentials as Credentials, type Token as Token, type AuthenticationCreateUserParams as AuthenticationCreateUserParams, type AuthenticationCreateTokenParams as AuthenticationCreateTokenParams };
}
export { Authentication as AuthenticationResource };
