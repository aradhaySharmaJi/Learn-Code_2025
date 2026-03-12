import { GeocodingResult, IGeocodingProvider } from "./geocoding.interface";

export class GeocodingService {
  constructor(private readonly provider: IGeocodingProvider) {}

  async getCoordinates(locationName: string): Promise<GeocodingResult[]> {
    this.validateInput(locationName);

    const results = await this.provider.geocode(locationName);

    if (results.length === 0) {
      throw new Error(`The location "${locationName}" could not be resolved.`);
    }

    return results;
  }

  private validateInput(input: string): void {
    if (!input || input.trim().length === 0) {
      throw new Error("Validation Error: Location name cannot be empty.");
    }
    if (input.trim().length < 3) {
      throw new Error("Validation Error: Please enter at least 3 characters.");
    }
  }
}
