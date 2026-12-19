import { parkService } from "@/services/ParkService";
import locationService from "@/services/LocationService";
import type { Park } from "@/services/models/park";

export const InitializerService = {
  /** Asks for the user's location and returns their state code, or "" if denied or not found. */
  async resolveStateCode(): Promise<string> {
    try {
      const coords = await locationService.getCoordinates();
      await locationService.callReverseGeocodeApi(coords.latitude, coords.longitude);
      return locationService.getStateCodeFromGeocode() ?? "";
    } catch {
      return "";
    }
  },

  /** Explore: parks for the state, or the default parks when there is no state code. */
  loadParksByState(stateCode: string): Promise<Park[]> {
    return parkService.findParksByState(stateCode);
  },

  /** Park page: the park for the parkCode, calling the API only if it isn't loaded. */
  loadPark(parkCode: string): Promise<Park | undefined> {
    return parkService.findPark(parkCode);
  },
};