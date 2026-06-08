// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from "../resource";
import { APIPromise } from "../api-promise";
import type { RequestOptions } from "../internal/request-options";
import { path as __scalarPath } from "../internal/utils/path";
import type { Uploadable } from "../uploads";

const omitParams = (params: object, names: readonly string[]): Record<string, unknown> => {
  const out: Record<string, unknown> = { ...(params as Record<string, unknown>) };
  for (const name of names) delete out[name];
  return out;
};

export class Planets extends APIResource {
  /**
   * It's easy to say you know them all, but do you really? Retrieve all the planets and check whether you missed one.
   */
  listAllData(params: PlanetListAllDataParams | null | undefined = {}, options?: RequestOptions): APIPromise<PlanetListAllDataResponse> {
    const { limit, offset } = params ?? {};
    return this._client.get("/planets", { query: { limit: limit, offset: offset }, ...options });
  }
  /**
   * Time to play god and create a new planet. What do you think? Ah, don't think too much. What could go wrong anyway?
   */
  create(body: Planet | null | undefined = undefined, options?: RequestOptions): APIPromise<Planet> {
    return this._client.post("/planets", { body: body, ...options });
  }
  /**
   * This endpoint was used to delete planets. Unfortunately, that caused a lot of trouble for planets with life. So, this endpoint is now deprecated and should not be used anymore.
   */
  deletePlanet(planetId: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(__scalarPath`/planets/${planetId}`, options);
  }
  /**
   * You'll better learn a little bit more about the planets. It might come in handy once space travel is available for everyone.
   */
  retrieve(planetId: string, options?: RequestOptions): APIPromise<Planet> {
    return this._client.get(__scalarPath`/planets/${planetId}`, options);
  }
  /**
   * Sometimes you make mistakes, that's fine. No worries, you can update all planets.
   */
  updatePlanet(planetId: string, body: Planet | null | undefined = undefined, options?: RequestOptions): APIPromise<Planet> {
    return this._client.put(__scalarPath`/planets/${planetId}`, { body: body, ...options });
  }
  /**
   * Got a crazy good photo of a planet? Share it with the world!
   */
  upload(planetId: string, body: PlanetUploadParams | null | undefined = undefined, options?: RequestOptions): APIPromise<PlanetUploadResponse> {
    return this._client.post(__scalarPath`/planets/${planetId}/image`, { body: body, ...options });
  }
}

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

export interface PlanetListAllDataParams {
/**
 * The number of items to return
 */
  limit?: number;

/**
 * The number of items to skip before starting to collect the result set
 */
  offset?: number;

}

export type PlanetListAllDataResponse = { data?: Array<Planet>; meta?: { limit?: number; offset?: number; total?: number; next?: string | null } };

export interface PlanetCreateParams {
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
  /**
   * URL which gets invoked upon a successful operation
   */
  successCallbackUrl?: string;
  /**
   * URL which gets invoked upon a failed operation
   */
  failureCallbackUrl?: string;
}

export interface PlanetUpdatePlanetParams {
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
  /**
   * URL which gets invoked upon a successful operation
   */
  successCallbackUrl?: string;
  /**
   * URL which gets invoked upon a failed operation
   */
  failureCallbackUrl?: string;
}

export interface PlanetUploadParams {
  /**
   * The image file to upload
   */
  image?: Uploadable;
}

export type PlanetUploadResponse = { message?: string; imageUrl?: string; uploadedAt?: string; fileSize?: number; mimeType?: string };
export declare namespace Planets {
  export { type Planet as Planet, type Satellite as Satellite, type User as User, type PlanetListAllDataParams as PlanetListAllDataParams, type PlanetListAllDataResponse as PlanetListAllDataResponse, type PlanetCreateParams as PlanetCreateParams, type PlanetUpdatePlanetParams as PlanetUpdatePlanetParams, type PlanetUploadParams as PlanetUploadParams, type PlanetUploadResponse as PlanetUploadResponse };
}
export { Planets as PlanetResource };
