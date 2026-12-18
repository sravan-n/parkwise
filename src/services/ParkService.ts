import httpService from "@/services/HttpService";
import { NPS_APIS } from "@/services/constants/nps-api";
import { Park } from "./models/park";

export class ParkService {
  public parksData: Park[] = [];

  /** GET /parks: get parks, stores them in parksData */
  async callParksApi(stateCode?: string): Promise<void> {
    if (this.parksData.length === 0) {
      const response = await httpService.get<{ data?: Record<string, unknown>[] }>(
        NPS_APIS.PARKS,
        {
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
