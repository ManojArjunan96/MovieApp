import { Float } from "react-native/Libraries/Types/CodegenTypes"

export interface Movie {
  id: number;
  movieName: string;
  movieType: string;
  language: string;
  runtime: number;
  premiered: string;
  rating: Rating;
  posterURL: MoviePoster | null;
  summary: string;
  genres: string[];
}

export interface MoviePoster {
  medium: string;
  original: string;
}

export interface Rating {
  average: number | null;
}

export interface Cast {
  id: number;
  name: string;
  gender?: string;
  birthday?: string;

  country?: {
    name?: string;
    code?: string;
    timezone?: string;
  };

  image?: {
    medium?: string;
    original?: string;
  };

  character?: {
    id?: number;
    name?: string;
    image?: {
      medium?: string;
      original?: string;
    };
  };

  self?: boolean;
  voice?: boolean;

  url?: string;
}