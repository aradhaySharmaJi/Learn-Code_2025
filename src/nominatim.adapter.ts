import axios from "axios";
import { GeocodingResult, IGeocodingProvider } from "./geocoding.interface";

export class NominatimAdapter implements IGeocodingProvider {
  private readonly baseUrl = "https://nominatim.openstreetmap.org/search";

  async geocode(locationName: string): Promise<GeocodingResult[]> {
    try {
      const response = await axios.get(this.baseUrl, {
        params: {
          q: locationName,
          format: "json",
          limit: 5,
        },
        headers: {
          "User-Agent": "CleanCodeAssignment/1.0",
        },
      });

      return response.data.map((item: any) => ({
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.lon),
        displayName: item.display_name,
      }));
    } catch (error) {
      throw new Error(
        `API Provider Error: ${error instanceof Error ? error.message : "Network failure"}`,
      );
    }
  }
}
