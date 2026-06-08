// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from "../resource";
import { APIPromise } from "../api-promise";
import type { RequestOptions } from "../internal/request-options";

const omitParams = (params: object, names: readonly string[]): Record<string, unknown> => {
  const out: Record<string, unknown> = { ...(params as Record<string, unknown>) };
  for (const name of names) delete out[name];
  return out;
};

export class CelestialBodies extends APIResource {
  /**
   * Create a celestial body
   */
  create(body: CelestialBody, options?: RequestOptions): APIPromise<CelestialBody> {
    return this._client.post("/celestial-bodies", { body: body, ...options });
  }
}

/**
 * A celestial body which can be either a planet or a satellite
 */
export type CelestialBody = Planet | Satellite;

/**
 * A planet in the Scalar Galaxy
 */
export interface Planet {
  id: number;
  name: string;
  type: "planet" | "terrestrial" | "gas_giant" | "ice_giant" | "dwarf" | "super_earth";
  description?: string | null;
  /**
   * A score from 0 to 1 indicating potential habitability
   */
  habitabilityIndex?: number;
  physicalProperties?: { mass?: number; radius?: number; gravity?: number; temperature?: { min?: number; max?: number; average?: number } };
  /**
   * Atmospheric composition
   */
  atmosphere?: Array<{ compound?: string; percentage?: number }>;
  discoveredAt?: string;
  image?: string | null;
  satellites?: Array<Satellite>;
  /**
   * A user
   */
  creator?: User;
  tags?: Array<string>;
  lastUpdated?: string;
  /**
   * URL which gets invoked upon a successful operation
   */
  successCallbackUrl?: string;
  /**
   * URL which gets invoked upon a failed operation
   */
  failureCallbackUrl?: string;
}

/**
 * Every satellite in the Scalar Galaxy
 */
export interface Satellite {
  name: string;
  type: "satellite" | "moon" | "asteroid" | "comet";
  id?: number;
  description?: string | null;
  /**
   * Diameter in kilometers
   */
  diameter?: number;
  orbit?: { planetId?: number; orbitalPeriod?: number; distance?: number };
}

/**
 * A user
 */
export interface User {
  id?: number;
  name?: string;
}

export type CelestialBodyCreateParams = CelestialBody;
export declare namespace CelestialBodies {
  export { type CelestialBody as CelestialBody, type Planet as Planet, type Satellite as Satellite, type User as User, type CelestialBodyCreateParams as CelestialBodyCreateParams };
}
export { CelestialBodies as CelestialBodyResource };
