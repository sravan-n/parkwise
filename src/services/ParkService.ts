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

  // Parks fetched one at a time by parkCode (e.g. after a page reload)
  private parkDetails = new Map<string, Park>();
  private parkRequests = new Map<string, Promise<Park | undefined>>();

  /** Finds a park already in memory, without calling the API. */
  public findPark(parkCode: string): Park | undefined {
    return (
      this.parksData.find((park) => park.parkCode === parkCode) ??
      this.parkDetails.get(parkCode)
    );
  }

  /** GET /parks?parkCode=...: returns the park, calling the API only if it isn't in memory. */
  async getParkByCode(parkCode: string): Promise<Park | undefined> {
    const cached = this.findPark(parkCode);
    if (cached) return cached;

    let request = this.parkRequests.get(parkCode);
    if (!request) {
      request = httpService
        .get<{ data?: Record<string, unknown>[] }>(NPS_APIS.PARKS, {
          params: { parkCode },
        })
        .then((response) => {
          const item = (response.data.data ?? []).find(
            (park) => park["parkCode"] === parkCode,
          );
          if (!item) return undefined;
          const park = new Park(item);
          this.parkDetails.set(parkCode, park);
          return park;
        })
        .finally(() => {
          this.parkRequests.delete(parkCode);
        });
      this.parkRequests.set(parkCode, request);
    }
    return request;
  }

  public getParks(): Park[] {
    return this.parksData;
  }
};

export const parkService = new ParkService();
