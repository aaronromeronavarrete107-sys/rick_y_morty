import { LocationsResponse } from "../../domain/location";

const BASE_URL = "https://rickandmortyapi.com/api";

export async function fetchLocations(page: number = 1): Promise<LocationsResponse> {
  const response = await fetch(`${BASE_URL}/location?page=${page}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch locations");
  }
  
  return response.json();
}

export type { LocationsResponse };
