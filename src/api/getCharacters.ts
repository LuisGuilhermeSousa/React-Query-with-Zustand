import type { CharacterAPIResponse, IGetCharactersFilters } from "../interface";

export async function getCharacters(
  filters?: IGetCharactersFilters
): Promise<CharacterAPIResponse> {
  const baseUrl = "https://rickandmortyapi.com/api/character";

  const url = new URL(baseUrl);

  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString());
  const data = await response.json();

  return data;
}
