import httpService from "@/services/HttpService";
import type { NpsListResponse, NpsPark } from "@/services/models/nps";
import { Park } from "./models/park";

const apiKey = "<API_KEY>";

export class ParkService {
  public parksData: Park[] = [];

  // Hardcoded response
  async getStubbedParks(): Promise<NpsListResponse<NpsPark>> {
    const response = await fetch(`${import.meta.env.BASE_URL}nps-response.json`);
    return response.json();
  }

  /** GET /parks: get parks, stores them in parksData */
  async callParksApi(stateCode?: string): Promise<void> {
    if (this.parksData.length === 0) {
      const response = await httpService.get<{ data?: Record<string, unknown>[] }>(
        "/parks",
        {
          baseURL: "https://developer.nps.gov/api/v1",
          headers: {
            "X-Api-Key": apiKey,
          },
          params: stateCode ? { stateCode } : undefined,
        },
      );
      this.parksData = (response.data.data ?? []).map((item) => new Park(item));
    }

  }

  public getParks(): Park[] {
    return this.parksData;
  }
};

export const parkService = new ParkService();
