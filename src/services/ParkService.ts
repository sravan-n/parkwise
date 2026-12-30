import httpService from "@/services/HttpService";
import { NPS_APIS } from "@/services/constants/nps-api";
import { Park } from "./models/park";
import { ParkName } from "./models/park-name";

export class ParkService {
  public parksData: Park[] = [];
  public loadedCode = "";
  /** Name and code of every park, for search */
  public parkNames: ParkName[] = [];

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

    const response = await httpService.get<{ data?: Record<string, unknown>[] }>(
      NPS_APIS.PARKS,
      { params },
    );
    this.parksData = (response.data.data ?? []).map((item) => new Park(item));
    this.loadedCode = requestedCode;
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

  /** GET /parks?limit=500: stores the name and code of every park in parkNames */
  async callParkNamesApi(): Promise<void> {
    if (this.parkNames.length > 0) return;
    const response = await httpService.get<{ data?: Record<string, unknown>[] }>(
      NPS_APIS.PARKS,
      { params: { limit: 500 } },
    );
    // A parkCode is required to open a park, so parks without one are dropped
    this.parkNames = (response.data.data ?? [])
      .map((item) => new ParkName(item))
      .filter((park) => park.parkCode);
  }

  public getParkNames(): ParkName[] {
    return this.parkNames;
  }
}

export const parkService = new ParkService();
