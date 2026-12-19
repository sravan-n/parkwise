import httpService from "@/services/HttpService";
import { NPS_APIS } from "@/services/constants/nps-api";
import { Park } from "./models/park";

export class ParkService {
  public parksData: Park[] = [];
  public loadedCode = "";
  // The request in progress, shared by callers asking for the same code
  private pendingCode = "";
  private pendingRequest?: Promise<void>;

  /** GET /parks: get all parks, parks by state, or one park, stores them in parksData */
  async callParksApi(type?: "state" | "park", code?: string): Promise<void> {
    const params: Record<string, string> = {};
    let requestedCode = code?.trim() ?? "";

    if (type === "state" && requestedCode) {
      requestedCode = requestedCode.toUpperCase();
      params.stateCode = requestedCode;
    }
    if (type === "park" && requestedCode) {
      requestedCode = requestedCode.toLowerCase();
      params.parkCode = requestedCode;
    }

    if (this.parksData.length > 0 && this.loadedCode === requestedCode) return;
    if (this.pendingRequest && this.pendingCode === requestedCode) return this.pendingRequest;

    const request = httpService
      .get<{ data?: Record<string, unknown>[] }>(NPS_APIS.PARKS, { params })
      .then((response) => {
        this.parksData = (response.data.data ?? []).map((item) => new Park(item));
        this.loadedCode = requestedCode;
      })
      .finally(() => {
        if (this.pendingRequest === request) this.pendingRequest = undefined;
      });
    this.pendingCode = requestedCode;
    this.pendingRequest = request;
    return request;
  }
  
  /** Finds the parks for a state in parksData; calls callParksApi with the stateCode if they aren't there. */
  async findParksByState(stateCode: string): Promise<Park[]> {
    const requestedStateCode = stateCode.trim().toUpperCase();
    if (this.parksData.length > 0 && this.loadedCode === requestedStateCode) {
      return [...this.parksData];
    }
    await this.callParksApi("state", requestedStateCode);
    return [...this.parksData];
  }
  /** Finds a park in parksData by its parkCode; calls callParksApi with the parkCode if it isn't there. */
  async findPark(parkCode: string): Promise<Park | undefined> {
    const requestedParkCode = parkCode.trim().toLowerCase();
    const park = this.parksData.find((p) => p.parkCode === requestedParkCode);
    if (park) return park;
    await this.callParksApi("park", requestedParkCode);
    return this.parksData.find((p) => p.parkCode === requestedParkCode);
  }
  public getParks(): Park[] {
    return this.parksData;
  }
}

export const parkService = new ParkService();
