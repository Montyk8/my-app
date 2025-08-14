import { useState } from "react";
import MovieCard from "./MovieCard";
import { MOVIES } from "./movies.data";
import { useDebounce } from "../../hooks/useDebounce";
import { useTheme } from "../../hooks/useTheme";
import "../../App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 600);

  const { theme, toggleTheme } = useTheme();

  const movies = MOVIES.filter((movie) =>
    movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // const movies = useMemo(() => {
  //   return MOVIES.filter(movie =>
  //     movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  //   )
  // }, [debouncedSearch])

  console.log(searchTerm);
  return (
    <>
      <div className="bg-[#f4f4f4] dark:bg-black">
        <header className="bg-black w-[1857px] h-[72px] flex justify-around items-center">
          <img src="KinoPoickLogo.png" alt="KinoPoickLogo" />
          <div className="flex">
            <input
              type="search"
              placeholder="Search..."
              className="border border-white/15 px-2 py-1 rounded outline-0 text-white"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
            />
            <button
              onClick={toggleTheme}
              className={`flex w-26 h-10 items-center justify-center text-center ${
                theme === "dark"
                  ? "bg-black text-white"
                  : "bg-white text-neutral-900"
              } border border-gray-300 rounded`}
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </header>
        <div className="mx-[auto] bg-white dark:bg-black w-[1200px] flex ">
          <div className="my-[30px] flex flex-wrap gap-[20px] justify-center items-center w-[100%] z-10 bg-white dark:bg-black">
            {/* {MOVIES.filter((movie) =>
              movie.name.toLowerCase().includes(debouncedSearch.toLowerCase())
            ).map((movie) => (
              <MovieCard
                key={movie.name}
                image={movie.image}
                rating={movie.rating}
                trailerYoutubeId={movie.trailerYoutubeId}
                seria={movie.seria}
              />
            ))} */}
            {movies.length ? (
              movies.map((movie) => (
                <MovieCard
                  key={movie.name}
                  image={movie.image}
                  rating={movie.rating}
                  trailerYoutubeId={movie.trailerYoutubeId}
                  seria={movie.seria}
                />
              ))
            ) : (
              <p>Movies not found</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
