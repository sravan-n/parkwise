import httpService from "@/services/HttpService";
import { NPS_APIS } from "@/services/constants/nps-api";
import { Park } from "./models/park";

export class ParkService {
  public parksData: Park[] = [];
  public loadedStateCode = "";

  /** GET /parks: get parks, stores them in parksData */
  async callParksApi(stateCode?: string): Promise<void> {
    const requestedStateCode = stateCode?.trim().toUpperCase() ?? "";

    if (this.parksData.length > 0 && this.loadedStateCode === requestedStateCode) {
      return;
    }

    const response = await httpService.get<{ data?: Record<string, unknown>[] }>(
      NPS_APIS.PARKS,
      {
        params: requestedStateCode ? { stateCode: requestedStateCode } : undefined,
      },
    );
    this.parksData = (response.data.data ?? []).map((item) => new Park(item));
    this.loadedStateCode = requestedStateCode;
  }

  public getParks(): Park[] {
    return this.parksData;
  }
};

export const parkService = new ParkService();
