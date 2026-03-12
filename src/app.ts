import { GeocodingService } from "./geocoding.service";
import { NominatimAdapter } from "./nominatim.adapter";

declare const process: {
  argv: string[];
};

async function main() {
  const query = process.argv.slice(2).join(" ");

  if (!query) {
    console.log('Usage: npx ts-node src/app.ts "<location_name>"');
    return;
  }

  const adapter = new NominatimAdapter();
  const service = new GeocodingService(adapter);

  try {
    const results = await service.getCoordinates(query);

    console.log(`Success! Found ${results.length} results:`);

    results.forEach((res, index) => {
      console.log(`${index + 1}. ${res.displayName}`);
      console.log(`Latitude:  ${res.latitude}`);
      console.log(`Longitude: ${res.longitude}`);
    });
  } catch (error: any) {
    console.error(`${error.message}`);
  }
}

main();
