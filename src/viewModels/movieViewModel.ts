import { useEffect, useState } from "react";
import { fetchMovie } from "@/services"; 
import { Movie } from "@/models";

const movieViewModel = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMovies = async () => {
    try {
      console.log("Fetching movies...");
      const result = await fetchMovie();
      console.log("Movies received:", result);

      setMovies(result);
    } catch (error) {
      console.log("Movie fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies();
  }, []);

  return {
    movies,
    loading,
  };
};

export default movieViewModel;