export interface GeocodingResult {
  latitude: number;
  longitude: number;
  displayName: string;
}

export interface IGeocodingProvider {
  geocode(locationName: string): Promise<GeocodingResult[]>;
}
