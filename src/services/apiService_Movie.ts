import { Movie } from "../models/movie.model";
import { Cast } from "../models/movie.model";


/*

https://ghibliapi.vercel.app/films
https://api.sampleapis.com/movies/action
https://api.sampleapis.com/movies/horror
https://api.sampleapis.com/movies/animation
https://api.sampleapis.com/movies/comedy

*/

export const fetchMovie = async (): Promise<Movie[]> => {
  try {
    const response = await fetch('https://api.tvmaze.com/shows');
    console.log("API Status:", response.status);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("API Data Length:", data.length);

    return data.map((item: any): Movie => ({
      id: item.id,
      movieName: item.name ?? "Unknown",
      movieType: item.type ?? "",
      language: item.language ?? "",
      runtime: item.runtime ?? 0,
      premiered: item.premiered ?? "",
      rating: {
        average: item.rating?.average ?? null
      },
      posterURL: item.image
        ? {
          medium: item.image.medium,
          original: item.image.original
        }
        : null,
      summary: item.summary
        ? item.summary.replace(/<[^>]+>/g, "")
        : "",
      genres: item.genres ?? [],
    }));

  } catch (error) {
    console.error("Fetch Error:", error);
    return [];
  }
};

export const fetchMovieCast = async (showId: number): Promise<Cast[]> => {

  if (!showId) {
    console.warn("Invalid showId:", showId);
    return [];
  }

  const url = `https://api.tvmaze.com/shows/${showId}/cast`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    return data.map((item: any): Cast => ({
      id: item.person?.id ?? 0,
      name: item.person?.name ?? "",

      gender: item.person?.gender ?? "Unknown",
      birthday: item.person?.birthday ?? null,

      image: {
        medium: item.person?.image?.medium,
        original: item.person?.image?.original
      },

      country: {
        name: item.person?.country?.name ?? "Unknown",
        code: item.person?.country?.code ?? "",
        timezone: item.person?.country?.timezone ?? ""
      },

      character: {
        name: item.character?.name
      },

      self: item.self ?? false,
      voice: item.voice ?? false
    }));

  } catch (error) {
    console.error("Cast Fetch Error:", error);
    return [];
  }
};