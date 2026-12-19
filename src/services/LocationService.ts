import { State, STATES } from "@/services/constants/states";
import httpService, { HttpService } from "@/services/HttpService";

interface NominatimReverseResponse {
  address?: {
    state?: string;
    "ISO3166-2-lvl4"?: string;
  };
}

export class LocationService {
  private reverseGeocodeResponse?: NominatimReverseResponse;

  constructor(private readonly http: HttpService = httpService) {}

  getCoordinates(): Promise<GeolocationCoordinates> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not found or not supported"));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position.coords),
        (error) => reject(error),
        {
          enableHighAccuracy: false,
        },
      );
    });
  }

  async callReverseGeocodeApi(
    latitude: number,
    longitude: number,
  ): Promise<NominatimReverseResponse> {
    const response = await this.http.get<NominatimReverseResponse>(
      "https://nominatim.openstreetmap.org/reverse",
      {
        baseURL: "",
        params: {
          format: "jsonv2",
          lat: latitude,
          lon: longitude,
          addressdetails: 1,
        },
        headers: {
          Accept: "application/json",
        },
      },
      // Skip NPS base URL and API headers for the Nominatim request.
      true,
    );

    this.reverseGeocodeResponse = response.data;
    return response.data;
  }

  public getStateCodeFromGeocode(): State["key"] | undefined {
    const isoCode = this.reverseGeocodeResponse?.address?.[
      "ISO3166-2-lvl4"
    ]?.split("-").pop();
    const stateCode = isoCode
      ? STATES.find(
          (state) => state.key.toUpperCase() === isoCode.toUpperCase(),
        )?.key
      : undefined;

    if (stateCode) return stateCode;

    const stateName = this.reverseGeocodeResponse?.address?.state;
    return STATES.find(
      (state) => state.value.toLowerCase() === stateName?.toLowerCase(),
    )?.key;
  }
}

export default new LocationService();
