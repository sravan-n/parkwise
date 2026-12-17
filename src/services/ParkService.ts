import { httpClient } from "@/services/http-client";
import type { NpsListResponse, NpsPark } from "@/services/models/nps";

export interface GetParksParams {
  /** Two-letter state codes, comma-separated, e.g. "WY,MT". */
  stateCode?: string;
  /** Free-text search term. */
  q?: string;
  /** Number of results to return. The API default is 50. */
  limit?: number;
  /** Index of the first result, for paging. */
  start?: number;
}

export const ParkService = {
  /**
   * GET /parks: lists parks from the NPS API.
   * Axios rejects the promise for non-2xx responses and network errors.
   */
  // async getParks(params: GetParksParams = {}): Promise<NpsListResponse<NpsPark>> {
  //   const { data } = await httpClient.get<NpsListResponse<NpsPark>>("/parks", {
  //     params,
  //   });
  //   return data;
  // },

  async getParks(params: GetParksParams = {}): Promise<NpsListResponse<NpsPark>> {
    void params;
    const response = await fetch(`${import.meta.env.BASE_URL}nps-response.json`);
    return response.json();
  },

  /**
   * GET /parks?parkCode=...: fetches one park by its NPS park code, e.g. "yell".
   * Returns undefined when no park matches.
   */
  async getParkInfo(parkCode: string): Promise<NpsPark | undefined> {
    const { data } = await httpClient.get<NpsListResponse<NpsPark>>("/parks", {
      params: { parkCode },
    });
    return data.data[0];
  },
};
