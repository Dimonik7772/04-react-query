import axios from "axios";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
   results: Movie[];
   total_pages: number;
}
export const axiosInstance = axios.create({
   baseURL: "https://api.themoviedb.org/3",
   headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      Accept: "application/json",
   },
   params: {
      include_adult: false,
      language: "en-US",
   },
});

export const fetchMovies = async (
   query: string,
   page: number = 1,
): Promise<MoviesHttpResponse> => {
   const response = await axiosInstance.get<MoviesHttpResponse>(
      "/search/movie",
      {
         params: {
            query,
            page,
         },
      },
   );

   return response.data;
};
