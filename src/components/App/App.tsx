import { useEffect, useState } from "react";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";
import toast, { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import css from "./App.module.css";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Pagination from "../Pagination/Pagination";

export default function App() {
   const [query, setQuery] = useState<string>("");
   const [curreentPage, setCurreentPage] = useState<number>(1);
   const [activeMovie, setActiveMovie] = useState<Movie | null>(null);

   const { data, isError, isLoading, isSuccess } = useQuery({
      queryKey: ["tmdbMovies", query, curreentPage],
      queryFn: () => fetchMovies(query, curreentPage),
      enabled: query !== "",
      placeholderData: keepPreviousData,
   });
   useEffect(() => {
      if (isSuccess && !data.results.length) {
         toast.error("No moviesfound for your request.");
      }
   }, [data?.results.length, isSuccess]);
   const openModal = (movie: Movie) => {
      setActiveMovie(movie);
   };
   const closeModal = () => {
      setActiveMovie(null);
   };
   const handleSubmit = (query: string) => {
      setQuery(query);
      setCurreentPage(1);
   };
   const totalPages: number = data?.total_pages ?? 0;
   return (
      <div className={css.app}>
         <SearchBar onSubmit={handleSubmit} />
         {data && (
            <Pagination
               totalPages={totalPages}
               currentPage={curreentPage}
               setPage={setCurreentPage}
            />
         )}
         {isLoading && <Loader />}
         {isError && <ErrorMessage />}
         {data && <MovieGrid movies={data.results} onSelect={openModal} />}
         {activeMovie && (
            <MovieModal movie={activeMovie} onClose={closeModal} />
         )}
         <div>
            <Toaster
               position="top-center"
               reverseOrder={false}
               toastOptions={{
                  success: {
                     style: {
                        background: "#6bcb77",
                        color: "white",
                     },
                  },
                  error: {
                     style: {
                        background: "#ff6b6b",
                        color: "white",
                     },
                  },
               }}
            />
         </div>
      </div>
   );
}
